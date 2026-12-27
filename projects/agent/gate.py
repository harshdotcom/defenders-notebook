"""A gate between a language model and the real world.

The model only ever PROPOSES an action. The gate decides.
It does not trust the model, and it never asks the model whether something is allowed.
"""
from dataclasses import dataclass, field


@dataclass
class Tool:
    name: str
    params: dict                     # name -> check, a function that returns True or False
    effect: str = "read"             # "read", "change" or "send"
    reveals_private: bool = False    # does its answer contain private data?
    reads_strangers: bool = False    # does its answer contain text by strangers?


@dataclass
class Session:
    user: str
    budget: int = 10
    saw_private: bool = False
    saw_stranger: bool = False
    log: list = field(default_factory=list)


class Gate:
    def __init__(self, tools, ask_person):
        self.tools = {t.name: t for t in tools}
        self.ask_person = ask_person              # a function: shows the action, returns True or False

    # region: decide
    def decide(self, session, name, args):
        """returns 'allow', 'ask' or 'deny', and a reason"""
        tool = self.tools.get(name)
        if tool is None:
            return "deny", "unknown tool"
        if session.budget <= 0:
            return "deny", "budget used up"
        if set(args) != set(tool.params):
            return "deny", "wrong parameters"
        for key, check in tool.params.items():
            if not check(args[key]):
                return "deny", f"bad value for {key}"
        if tool.effect == "send" and session.saw_private and session.saw_stranger:
            return "deny", "private data + text by strangers + a way out"
        if tool.effect == "send":
            return "ask", "it leaves the house"
        if tool.effect == "change" and session.saw_stranger:
            return "ask", "a stranger's text may be behind this"
        return "allow", "ok"
    # endregion

    def run(self, session, name, args, functions):
        verdict, why = self.decide(session, name, args)
        if verdict == "ask":
            verdict = "allow" if self.ask_person(session, name, args, why) else "deny"
            why += " (a person said %s)" % ("yes" if verdict == "allow" else "no")
        session.log.append((session.user, name, dict(args), verdict, why))
        if verdict != "allow":
            return None
        session.budget -= 1
        tool = self.tools[name]
        # what has been seen cannot be unseen, so these marks never go back to False
        session.saw_private |= tool.reveals_private
        session.saw_stranger |= tool.reads_strangers
        return functions[name](session.user, **args)
