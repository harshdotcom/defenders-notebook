---
title: Faces and voices are no longer proof
lead: A voice can be copied from a few seconds of sound. A video call can show a person who is not there. What still counts as proof?
---
## What has changed

For thousands of years, a known voice was a good proof. Today, a program can imitate one from a short recording, and videos and live pictures are following.

::: case A video call with nobody in it, early 2024
An employee of the engineering company Arup in Hong Kong got an odd message about a secret payment and was suspicious. Then came a video call. The finance director was there, and other colleagues. All were imitated. The employee made 15 transfers, together about **25 million dollars**. [[documented]] ([CFO Dive](https://www.cfodive.com/news/scammers-siphon-25m-engineering-firm-arup-via-ai-deepfake-cfo/716501/))
:::

::: predict At which moment did the suspicion disappear, and why?
---
At the moment of **seeing**. The employee did exactly what we all learned: do not trust the mail, look at the people. The check was real. Only the proof it relied on had stopped being one.
:::

## Can you detect it?

Sometimes: odd hands, lips that do not fit, no breathing, strange light. But every such sign disappears with the next generation of programs. Detectors have the same problem. They are tested on **old** fakes.

And even a good detector meets the [law of rare events](@logging-detection). Suppose it is right in 95 of 100 cases, and 1 of 1000 calls is fake:

```python run type
calls, fake_share, hit, false_alarm = 100_000, 0.001, 0.95, 0.05
fakes = calls * fake_share
found = fakes * hit
wrong = (calls - fakes) * false_alarm
print(f"alarms: {found + wrong:,.0f}, of them real fakes: {found:.0f} ({found / (found + wrong):.1%})")
```

Of 100 alarms, 98 would be wrong. So use detectors as a hint, never as the judge.

## What still works

Do not ask "does it look real?" Ask "**does this way of checking still work if everything I see is fake?**"

1. **Call back** on a number that you already had. Not the one in the message. The attacker controls the call, but not your phone book.
2. **Two people, two ways.** A payment above a fixed amount needs a second person, who checks independently.
3. **A shared word.** For families: a word that never stands in a message and that you ask for in an emergency.
4. **Rules that apply to everyone.** "Even the boss calls back." Then no one has to be brave enough to doubt the boss.
5. **Proof by key.** A [signature](@signatures) or a [passkey](@second-factor) cannot be imitated by a voice.

```sketch w=600 h=160 alt="A call comes in. You hang up and call back on your own number. The fake cannot follow."
person(50,96,'you',{c:'own'}); arrow([200,40],[90,40],{c:'mut'}); text(210,46,'"it is me, pay quickly"',{size:19,c:'mut'}); arrow([90,84],[440,84],{c:'ok'}); text(84,130,'hang up, dial the number YOU already had',{size:18,c:'ok'}); person(510,96,'the real one',{c:'ref'})
```

## Showing where a picture comes from

The other way round: instead of finding fakes, you prove what is **real**. With the C2PA standard, a camera or program signs the picture and writes down each change. It is useful, but remember what it says. A signature says where the file comes from, and not that what it shows is true. And a picture without a signature is not automatically false. Most will have none for a long time.

In the EU, the AI Act demands that artificial pictures, sounds and videos of this kind are marked. ([Rules](@ai-rules))

::: exercise An agreement at home
Write three sentences for your family about what to do when somebody calls in distress and needs money at once.
---
For example: "If one of us calls and needs money, we hang up and call back on the number we have saved. If nobody answers, we ask a second person from the family. We have a word that only we know, and nobody is angry when we are asked for it." Do it today. In 2025, [investment fraud and pressure by false officials](@fraud) cost people in India alone more than two billion dollars.
:::

::: quiz Which check stays strong, however good the imitations become?
- [ ] Look closely at the lips
- [ ] Ask the caller for their birthday
- [x] Call back on a number you already knew
---
It does not depend on how well the fake is made. A birthday is often on the internet.
:::

::: recap
- A voice and a face are no proof any more.
- Detectors help a little and age quickly.
- Check in a way that the attacker does not control.
- Make a rule, so that nobody needs courage.
:::
