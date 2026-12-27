---
title: Crime with a price list
lead: Nobody has to be a genius to break in any more. One person sells the key, another rents the tool, a third does the talking. It is an industry, and you can study it like one.
---
## Who does what

```sketch w=600 h=210 alt="A chain: finds a way in, sells access, rents the tools, breaks in and steals, talks and collects, hides the money."
const r=[['finds or steals\naccess','mut'],['sells it','own'],['rents out\nthe tools','heap']]; r.forEach(([t,c],i)=>{box(10+i*200,20,160,56,t,{c,fill:c,tc:'ink',size:18}); if(i<2)arrow([174+i*200,48],[206+i*200,48])}); arrow([490,80],[490,118]); const q=[['hides the\nmoney','soft'],['demands\nmoney','own'],['breaks in,\ncopies, locks','mut']]; q.forEach(([t,c],i)=>{box(10+i*200,122,160,56,t,{c,fill:c==='soft'?undefined:c,tc:'ink',size:18}); if(i<2)arrow([206+i*200,150],[174+i*200,150])}); text(12,202,'six jobs, often six strangers',{size:18,c:'soft'})
```

- **Access brokers** sell finished ways in: "Company in Italy, 200 employees, remote access, admin".
- **Programs that steal passwords** ("infostealers") collect everything a browser knows, on private computers too, and the collections are sold in bulk.
- **Ransomware as a service:** the makers rent out their program and take a share, often 10 to 30 percent.
- **Money mules and mixers** hide the payments.

For the defender this means: **the person who steals the password is not the one who comes**. Days or months can lie in between, and that is your chance. A stolen password that you change today is worthless tomorrow.

## The calculation

An attacker calculates like any business:

```python run type
def profit(victims, pay_share, payment, cost_each, fixed):
    return victims * (pay_share * payment - cost_each) - fixed

print("today:           ", round(profit(100, 0.28, 60_000, 4_000, 50_000)))
print("fewer pay:       ", round(profit(100, 0.05, 60_000, 4_000, 50_000)))
print("attack is harder:", round(profit(100, 0.28, 60_000, 18_000, 50_000)))
print("attack is cheap: ", round(profit(100, 0.05, 60_000, 200, 50_000)))
```

(The share of 28 percent is from the study below. The other numbers are invented.)

::: predict Look at the last line. What does it mean if AI makes attacks very cheap?
---
Then attacks pay off even if almost nobody pays. Small, badly protected victims become worthwhile, because no expensive person has to spend time on them. This is why "we are too small to be interesting" is a worse argument every year.
:::

You cannot change the attacker's greed. But you can change **two numbers**: the share that pays, by having [backups](@ransomware-backups), and the cost per victim, by not being the easy one.

## Where it stands

::: case Ransomware in numbers, 2025
Payments of about **820 million dollars** were traced for 2025, less than at the peak. The number of victims named by the criminals rose by about half. Only about **28 percent** of the victims paid. ([The Record](https://therecord.media/ransomware-payments-chainalysis-cybercrime), based on Chainalysis) [[reported]]
:::

More attacks, fewer payers. The defenders' work has an effect, and the criminals react: they steal data and threaten to publish it, they attack many small victims, and they destroy backups first.

::: case Four young people, 2025
After the attacks on the British shops Marks & Spencer and Co-op, police arrested four suspects in July 2025. Two were 19, one 20 and one **17**. The damage was estimated at 270 to 440 million pounds. The company said that a group with rented ransomware was involved. ([The Hacker News](https://thehackernews.com/2025/07/four-arrested-in-440m-cyber-attack-on.html)) [[reported]] An arrest is a suspicion, not a conviction.
:::

::: exercise Raise the price
You have 1,000 dollars for Meera's shop. Which three things change the attacker's calculation the most?
---
For example: (1) [passkeys](@second-factor) for mail, bank and administration: stolen passwords become worthless. Nearly free. (2) A backup that is [not connected](@ransomware-backups), restored once as a test: nobody has to pay. About 200 dollars. (3) An hour of help to close all remote access from the internet and to set updates to automatic. The rest stays for the emergency. Expensive boxes with blinking lights are not on the list.
:::

::: quiz A helper's private computer had a password thief on it two weeks ago. Nothing has happened since. What now?
- [ ] Nothing, it is over
- [x] Change the passwords and end all sessions, because the access may still be waiting to be sold
- [ ] Wait another two weeks
---
Ending the sessions matters. Stolen [cookies](@sessions) work without any password.
:::

::: recap
- Attack is an industry with divided work.
- Between theft and use there is time. Use it.
- Make paying unnecessary and attacking expensive.
- Cheap attacks make small victims worthwhile.
:::
