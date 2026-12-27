---
title: The plan for people who write code
lead: You build things that others must trust. Here is a plan in three levels. Level one takes a day and prevents most of what goes wrong.
---
## Level 1: one day

| Do | Why | Lesson |
|---|---|---|
| Passkey for your code hosting, mail and package account | Your account **is** your supply chain | [Logins](@logins) |
| Search the history for keys, change what you find | A deleted key is still in the history | [Secrets](@secrets-config) |
| Lock file, a waiting time for new versions | Most attacks are found within days | [Cases](@supply-chain-cases) |
| Automatic check for known holes | Cheap and daily | [Dependencies](@dependencies) |
| Protected main branch, a second pair of eyes | One mistake, two chances | [Pipelines](@dependencies) |

## Level 2: a month, next to other work

- For each input, ask the three questions: [who sends it](@command-path), [is it glued into something](@sql-injection), [may this person do that](@access-control)?
- Write tests for what must **not** happen. ([Testing](@testing))
- One [threat model](@threat-model) for each larger change. One page.
- Logs that answer: who, what, when. No secrets in them. ([Logs](@logging-detection))
- Build machines with few, short-lived keys.
- A file `SECURITY.md`: where can somebody report a hole to you, and what do you promise?

## Level 3: a habit

```sketch w=600 h=150 alt="The daily way of a change: idea, threat question, code and tests, review, build, watch."
flow(8,40,[['idea','soft'],['go\nwrong?','own'],['code +\ntests','ref'],['review','ok'],['build','ok'],['watch','heap']],{gap:22,bh:58,size:17}); text(12,132,'two minutes at the second box save days at the last one',{size:18,c:'soft'})
```

## With AI beside you

Much code today is written with assistants. That changes your plan in four places:

1. **You are the reviewer.** Read what you did not write, and above all what you did not expect.
2. **Your assistant has your rights.** So give it a [box](@sandboxing), and no live keys.
3. **It reads the repository.** A stranger's file or issue may contain [orders](@prompt-injection).
4. **It suggests packages.** Look up every new name before you install it.

```python run type
changes = [
    {"what": "text on the start page", "touches": set(), "by ai": True},
    {"what": "login with passkeys", "touches": {"login"}, "by ai": True},
    {"what": "new package for dates", "touches": {"dependency"}, "by ai": True},
    {"what": "password reset by mail", "touches": {"login", "mail"}, "by ai": False},
    {"what": "build script", "touches": {"pipeline"}, "by ai": False},
]
sensitive = {"login", "payment", "crypto", "pipeline", "dependency", "access"}

for c in changes:
    hits = sorted(c["touches"] & sensitive)
    print(f"{c['what']:<26}", f"two people read it: {', '.join(hits)}" if hits else "one quick look")
```

Notice what the rule does **not** ask: who wrote it. Dangerous is the place in the code, not the author.

::: exercise Take your own project
Choose one of your repositories and do level 1. Write down the time for each step, and what you found.
---
Typical findings: an old test key in the history (yes, even in "small" projects), two packages with known holes, no protection for the main branch. If you found nothing, look once more in the **oldest** project. Nobody has looked there for years.
:::

::: quiz An assistant changed 400 lines, and all tests are green. What do you check first?
- [ ] The style
- [x] Places where rights, login, keys or new packages changed, and whether tests were changed or deleted
- [ ] Nothing, the tests are green
---
A test that was deleted is always green.
:::

::: recap
- Your account is part of others' supply chain.
- Level 1 in one day: passkey, keys, lock file, checks, second eyes.
- Tests for what must not happen.
- Review by place, not by author.
:::
