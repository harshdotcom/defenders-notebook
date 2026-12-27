---
title: What security really is
lead: Not magic, not hoodies, not a product you buy. Security is about keeping a promise while somebody is trying to break it.
---
## A promise and an opponent

Most engineering fights nature. A bridge must hold against wind, and the wind does not read your drawings to find the weakest bolt.

Security is different. Somebody **chooses** what happens next, and they look for the one thing you forgot. A program that works a million times by chance can still fail every time on purpose.

```sketch w=600 h=190 alt="On the left, a bridge and wind: accidents happen at random. On the right, a wall with one gap and an attacker who walks straight to the gap."
text(12,22,'safety: against chance',{size:18,c:'soft'}); line(20,120,240,120,{c:'ref',sw:3}); line(60,120,60,160,{c:'ref'}); line(200,120,200,160,{c:'ref'}); [60,85,102].forEach((y,i)=>arrow([30+i*55,y],[75+i*55,y+8],{c:'dim'}));
text(320,22,'security: against choice',{size:18,c:'soft'}); box(400,50,26,40,'',{c:'ok',fill:'ok'}); box(400,132,26,40,'',{c:'ok',fill:'ok'}); person(340,150,'attacker',{c:'mut'}); arrow([360,116],[470,112],{c:'mut'}); text(440,92,'the one gap',{size:18,c:'mut'})
```

So the first question of this course is never "is it secure?" That question has no answer. The useful one has three parts:

1. **What promise** are we keeping? ("Only Asha can read her messages.")
2. **Against whom?** (A thief with her phone? Her employer? A government?)
3. **At what cost** to them and to us?

## Three promises

Nearly every promise is one of three. You will see them all through the course.

| Promise | Plain words | Broken when |
|---|---|---|
| **Confidentiality** | Only the right people can read it | A customer list is copied |
| **Integrity** | Only the right people can change it, and changes are noticed | A bank balance is edited |
| **Availability** | It is there when it is needed | A hospital system is locked |

People shorten this to **CIA**. It has nothing to do with the agency.

::: quiz A thief encrypts a company's files and also publishes a copy. Which promises were broken?
- [ ] Only availability
- [ ] Only confidentiality
- [x] Availability and confidentiality, and integrity too, since the files were changed
---
One event often breaks more than one promise. That is why it helps to ask about each of them in turn.
:::

## Why learn it now

Three facts, each with a date and a source, because this course does not ask you to trust a claim without one.

- In 2025, people reported **1,008,597** complaints to the FBI's internet crime centre in the United States, with losses close to $21 billion. Most of the money went to fraud, not to clever code. [[documented]] ([The Record](https://therecord.media/cyber-fraud-surges-to-17-billion-fbi-ic3) and [SecurityWeek](https://www.securityweek.com/fbi-cybercrime-losses-neared-21-billion-in-2025/amp/), April 2026)
- In India, reported losses to cyber fraud in 2025 were at least **₹22,495 crore**, with 28.15 lakh cases. [[reported]] ([ThePrint](https://theprint.in/india/cybercrime-saw-24-spike-in-2025-indians-lost-rs-22495-crore-mainly-in-investment-scams/2859930), February 2026, using Home Ministry data)
- On 30 November 2026 the American agency CISA warned that attackers use AI agents to run parts of break-ins at a speed and scale people could not reach. The weaknesses they use are the old ones. [[documented]] ([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks))

That last sentence is good news for a learner. The attackers got faster, but the lessons did not go out of date. Learn the foundations once, and you can follow whatever comes next.

## What you will be able to do

- Look at any system and say what could go wrong, and what to fix first.
- Read an incident in the news and see which step could have stopped it.
- Work the mathematics behind a locked padlock with pencil and paper.
- Build an AI agent that stays harmless even when somebody feeds it lies.
- Write a plan for yourself, your code or a small company that will still make sense in three years.

::: recap
- Security is a promise kept against somebody who chooses.
- Ask: what promise, against whom, at what cost?
- Confidentiality, integrity and availability cover almost every promise.
:::
