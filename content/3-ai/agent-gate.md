---
title: A gate for every action
lead: The model proposes, an ordinary program decides. A few clear rules in front of the tools do more than the best wording in a prompt.
---
## Who decides?

```sketch w=600 h=180 alt="The model proposes an action. The gate checks tool, values, budget, history, and allows, asks a person, or refuses."
box(10,50,100,54,'model',{c:'mut',tc:'ink'}); arrow([114,77],[186,77]); text(116,30,'proposes',{size:16,c:'soft'}); box(190,36,120,82,'the gate\n(plain code)',{c:'ok',fill:'ok',tc:'ink',size:18}); arrow([314,52],[380,26],{c:'ok'}); text(388,32,'allow',{size:19,c:'ok'}); arrow([314,77],[380,77],{c:'own'}); text(388,84,'ask a person',{size:19,c:'own'}); arrow([314,102],[380,130],{c:'mut'}); text(388,138,'refuse',{size:19,c:'mut'}); text(12,168,'the gate never asks the model for its opinion',{size:18,c:'soft'})
```

The gate looks at five things:

1. **Is it a known tool?** Only what is on the list.
2. **Are the values allowed?** Each one is [checked](@command-path), as with any input.
3. **Is there budget left?** Steps, money, mails per hour.
4. **What has this session already seen?** Private data? Text by strangers?
5. **Can it be undone?** If not, a person decides.

## Point 4 is the clever one

We give the session **marks**. If the agent reads a stranger's mail, the mark "has seen strangers" is set. If it reads the customer list, "has seen private data" is set. **Marks are never taken away**, because the model cannot forget either.

```python run type
seen = {"strangers": False, "private": False}
effects = {"read_mail": "strangers", "customer_list": "private"}

def gate(tool):
    if tool == "send_mail" and all(seen.values()):
        return "REFUSE"
    if tool == "send_mail":
        return "ask a person"
    if tool in effects:
        seen[effects[tool]] = True
    return "allow"

for tool in ["read_mail", "send_mail", "customer_list", "send_mail"]:
    print(f"{tool:<15}{gate(tool):<14}{seen}")
```

The same tool, `send_mail`, gets two different answers, depending on what happened before. It is an old idea from systems for secret files, called **information flow control**. For agents it is one of the few methods that does not depend on the model behaving well.

::: predict The person who is asked says "yes" to everything, because 50 questions come per day. What is the gate worth now?
---
For the asking part, almost nothing. This is [tiredness as an attack](@social-engineering). So ask **rarely**: only for steps that matter. Allow harmless ones, refuse impossible ones, and ask about the few in between.
:::

## A good question

Bad: "The assistant wants to use send_mail. OK?"

Good:

> Send a mail **to omar@mail.example** (a new address, never used before).
> Text: "Here is the list ..."
> Why you are asked: the assistant has read a mail by a stranger.
> **[Do not send]** [Send]

Show **what will really happen**, taken from the values and not from the model's description. The model may describe it in friendly words that somebody gave it. Put the safe choice first.

## The agent's own identity

- It gets its **own account**, not yours. So you see in the [log](@logging-detection) who did what.
- It gets keys that live **minutes**, for this one task. ([Tokens](@sessions))
- There is a **stop button** outside the agent. It takes away its keys. A message that asks it kindly to stop is not a stop button.

India's CERT-In also asks auditors to look at an agent's rights, at human approval and at an emergency stop, in its guidelines from November 2026. (More in [Rules](@ai-rules).)

::: exercise Which way?
Allow, ask, or refuse? The agent has read a mail by a stranger. Now it wants to: (a) look up opening hours, (b) create a draft of an answer, (c) send the answer to the same stranger, with only public information, (d) forward the mail to a new address, (e) change the bank details of a supplier.
---
(a) Allow. (b) Allow, a draft can be thrown away. (c) Ask, or allow if the text comes from a fixed set. (d) Ask, and mark the new address clearly. (e) Refuse. That never happens because of a mail. It has its own way, with a [phone call](@social-engineering).
:::

::: quiz Why does the gate not ask the model whether an action is dangerous?
- [ ] The model is too slow
- [x] The model may have been fooled, and then its judgement is fooled as well
- [ ] It would cost money
---
A second model as an extra opinion can help. But the hard limits should be plain code.
:::

::: recap
- The model proposes, plain code decides.
- Marks remember what the session has seen, and never go away.
- Ask people rarely, and show the real values.
- Own account, short keys, a stop button outside.
:::
