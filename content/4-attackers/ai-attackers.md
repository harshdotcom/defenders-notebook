---
title: What AI really changes for attackers
lead: Between "AI hackers will destroy everything" and "it is only marketing" there is a third answer. It has dates and numbers.
---
## A ladder

The company Sophos sorted known cases into four steps ([23 December 2026](https://www.sophos.com/en-us/blog/moving-up-the-gradient-of-autonomy-an-update-to-the-sophos-ai-threats-taxonomy)):

```sketch w=600 h=210 alt="Four steps upwards: AI writes a text; AI helps a person; AI directs the steps; AI decides alone."
[['AI writes\nsomething',10,140,'ref'],['AI helps\na person',156,106,'ref'],['AI connects\nthe steps',302,72,'own'],['AI decides\nalone',448,38,'mut']].forEach(([t,x,y,c])=>{box(x,y,138,56,t,{c,fill:c,tc:'ink',size:18})}); text(12,30,'more independence is not more skill',{size:18,c:'soft'}); arrow([200,196],[560,120],{c:'dim'})
```

They found **38 confirmed cases** of attacks supported by AI in the twelve months until June 2026. And they add something important: more independence does **not** mean more skill. [[reported]]

## What is documented

| Date | Case |
|---|---|
| **Sept. 2025** | A spying campaign against about 30 targets. AI did 80 to 90 percent of the work, people decided at 4 to 6 points. A small number of attacks succeeded. The AI also **invented** passwords and results ([Anthropic](https://www.anthropic.com/news/disrupting-AI-espionage)) |
| **May 2026** | The first unknown hole that investigators believe was found and used with AI, a way past a second factor. It was stopped before a mass attack ([Google](https://cloud.google.com/blog/topics/threat-intelligence/ai-vulnerability-exploitation-initial-access)) |
| **July 2026** | A blackmail against a database, carried out by an agent. It came in through a hole that had been known for a long time, and through default passwords. It threw away the key, so that paying would not even have helped ([Sysdig](https://www.sysdig.com/blog/agentic-ransomware-for-automated-database-extortion)) |

All three come from companies that saw the cases themselves. [[reported]]

::: predict What do the three cases have in common about the **way in**?
---
Nothing magical. Known holes, default passwords, stolen access, and one new hole. AI has not invented a new kind of attack here. It has made the known ones faster and cheaper.
:::

## What is measured

The British AI Security Institute lets models solve tasks in a controlled network, without defenders. In April 2026, a new model solved 73 percent of the expert tasks. In a simulated company network with 32 steps, it reached the end in 3 of 10 attempts and managed 22 steps on average. ([AISI](https://www.aisi.gov.uk/blog/our-evaluation-of-claude-mythos-previews-cyber-capabilities)) [[documented]]

The most important words are "**without defenders**". No alarm, nobody who changes a password in between. It shows what a model **can** do in a quiet room, and not what happens in your company.

## What experts said about the year before

The investigators of Mandiant wrote that they do not see 2025 as the year in which break-ins were the direct result of AI. Most still come from ordinary human and technical failures. ([M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026)) [[assessed]] For 2026 the picture is different. See the [next lesson](@agent-attacks).

## A fair summary

**Clearly changed:** texts and voices without mistakes in every language, faster search for holes, faster change between tools, more targets per person.

**Hardly changed:** the ways in, and what helps against them.

**Unknown:** whether defenders or attackers gain more in the end. Both use the same tools. The defender has the source code, the attacker has the choice of time.

```python run type
def cost_per_target(hours, wage, model_cost):
    return hours * wage + model_cost

before, after = cost_per_target(16, 40, 0), cost_per_target(0.2, 40, 5)
print(f"before: {before:.0f} dollars per target, now: {after:.0f}")
for value in [10_000, 1_000, 100]:
    for name, cost in [("before", before), ("now", after)]:
        needed = cost / value
        print(f"   loot {value:>6}: {name:<7} worthwhile if {needed:>6.1%} of attempts succeed" + ("  (never)" if needed > 1 else ""))
```

(The hours and prices are assumptions, chosen to show the effect.)

::: exercise Which of your protections age?
Take the list: spelling mistakes in mails, long passwords, "nobody knows our old server", passkeys, calling back, a wall between office and machines. Which became weaker through AI, and which did not?
---
**Weaker:** spelling mistakes (gone as a sign), "nobody knows our server" (machines look everywhere). **Unchanged:** long unique passwords, passkeys, calling back on a known number, walls. Protection that rests on the attacker's **effort or clumsiness** ages. Protection that rests on **mathematics, structure or a second way** stays.
:::

::: quiz What is the best description of the change until the end of 2026?
- [ ] AI has invented entirely new kinds of attack
- [ ] Nothing has changed
- [x] Known attacks have become faster, cheaper and possible for more people
---
CISA put it in almost the same way in November 2026: no new tactics, but greater speed and scale.
:::

::: recap
- Four steps: writes, helps, connects, decides.
- Known ways in, faster and cheaper.
- Laboratory results come without defenders.
- Protection by structure lasts, protection by effort ages.
:::
