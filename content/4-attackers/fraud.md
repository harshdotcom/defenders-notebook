---
title: The largest crime is a conversation
lead: Most of the money is not lost through holes in software. It is lost in chats and calls, over weeks, to people who sound kind or official.
---
## The numbers

::: case Two countries, 2025
**USA:** more than a million complaints and close to 21 billion dollars of losses, of which 17.6 billion by fraud. The largest part was false **investments**, 8.6 billion. People over 60 lost 7.7 billion. AI was mentioned in about 22,000 complaints. ([The Record](https://therecord.media/cyber-fraud-surges-to-17-billion-fbi-ic3), from the FBI)

**India:** about 22,495 crore rupees, some 2.5 billion dollars, in 28 lakh cases. About **76 percent** were false investments and 9 percent "digital arrest". ([The Print](https://theprint.in/india/cybercrime-saw-24-spike-in-2025-indians-lost-rs-22495-crore-mainly-in-investment-scams/2859930)) [[documented]] as reported cases. The true number is higher, because many people are ashamed.
:::

Compare that with the 820 million dollars of [ransoms](@crime-economy). Fraud is many times larger, and it gets far fewer headlines.

## How a false investment works

1. A wrong number, a friendly chat, a group with "experts".
2. A small amount. It grows on a nice-looking page.
3. **You can take a little out.** This is the moment when trust is built.
4. A large amount, then a loan, then money from relatives.
5. "To withdraw it, you must first pay a tax."

```python run type
paid_in, shown = 0, 0.0
for week, add in enumerate([5_000, 0, 20_000, 0, 100_000, 300_000], 1):
    paid_in += add
    shown = (shown + add) * 1.12                     # the page simply shows a growing number
    print(f"week {week}: paid in {paid_in:>8,}   the page shows {shown:>10,.0f}")
print("withdrawn in week 2 as 'proof': 1,000.  Real value of the account: 0")
```

::: predict 12 percent per week. What would an honest 5,000 become in one year at this rate?
---
5,000 × 1.12^52 is about **1.8 million**. Nobody in the world can do that. One calculation with the calculator, before the second payment, is a good defence. Ask: "What does that make in a year?"
:::

## "Digital arrest"

A call: "This is the police. A parcel in your name contains drugs. Stay on the video call. Tell nobody." There is a uniform, a stamp, a false court. For hours, sometimes days, the person may not hang up, and in the end transfers "for checking".

**There is no arrest by video call.** India's authorities say so again and again. No police, no court and no bank asks for money in order to prove your innocence. Hang up. That is allowed, always.

## What the tricks have in common

```sketch w=600 h=150 alt="Four signs: hurry, secrecy, a new way to pay, and step by step."
[['hurry','mut'],['"tell nobody"','mut'],['an unusual\nway to pay','own'],['always one\nmore step','heap']].forEach(([t,c],i)=>box(10+i*147,30,136,62,t,{c,fill:c,tc:'ink',size:18})); text(12,128,'two of them together: stop, and call someone you trust',{size:19,c:'ok'})
```

**"Tell nobody"** is the strongest sign. A real investment and a real authority can stand it if you ask your sister. So the best protection is a person, and not a program: **"Before any payment above X, we call each other."**

## If it has happened

1. **Do not pay again,** not even to "get it back". The helper who promises that for a fee belongs to the next fraud.
2. **Call the bank at once.** In the first hours, money can sometimes be stopped.
3. **Report it.** In India: telephone **1930** and [cybercrime.gov.in](https://cybercrime.gov.in). In other countries: the police.
4. **Keep everything:** chats, numbers, receipts.
5. **No blame.** These are professionals who do it all day long. Shame is their best helper, because it makes people wait and be silent.

::: exercise Ten minutes for someone else
Whom in your family would such a call hit hardest? Call them today. Not with a lecture, but with a story: "Imagine what I read ..." Agree on a sentence that both of you may say at any time.
---
A good one is: "I never decide on the phone. I will call back." It is polite, it is short, and it fits every one of these cases.
:::

::: quiz A page shows your profit, and you could already take out a small amount. What does that prove?
- [ ] The company is real
- [x] Nothing, because the small payment is part of the trick
- [ ] At least the profit is real
---
The small success is the most expensive part of the fraud, for the victim.
:::

::: recap
- Fraud costs far more than ransomware.
- Hurry, secrecy, an unusual payment, one more step.
- Nobody is arrested by video.
- One phone call to a trusted person beats every program.
:::
