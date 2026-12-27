---
title: Tricks on people
lead: The most reliable attack does not touch the computer. It gives a busy person a good reason to do the wrong thing.
---
Attacks on people and not on machines are called **social engineering**.

## Why clever people fall for it

It has little to do with being clever. The trick is to choose your **moment** and your **feeling**. Almost every such message presses one of these buttons:

| Button | It sounds like |
|---|---|
| **Hurry** | "Within 30 minutes, or the account is closed" |
| **Authority** | "This is the bank / the police / your director" |
| **Fear** | "A parcel in your name contains drugs" |
| **Greed** | "Guaranteed 12 percent a week" |
| **Help** | "I am new here, could you quickly..." |
| **Secrecy** | "Do not speak to anyone about this" |

::: idea The one test
If a message makes you feel that you must act **now**, that feeling is the warning. Slow down on purpose.
:::

## The shapes it takes

- **Phishing:** mail with a link or a file. **Spear phishing** is written for you alone.
- **Smishing and vishing:** the same by text message or by telephone.
- **Business e-mail compromise:** a real-looking mail from a supplier: "our bank account has changed". In 2025 it cost people who reported it to the FBI more than 3 billion dollars. [[documented]] ([The Record](https://therecord.media/cyber-fraud-surges-to-17-billion-fbi-ic3))
- **"Digital arrest":** a caller in a uniform keeps a frightened person on a video call for hours, until they transfer their savings to "prove their innocence". No police force in India arrests anyone by video call or asks for money that way.
- **"Fix it yourself":** a page or a caller shows an error and gives you a command to paste.

::: case The axios package, March 2026
Attackers wanted to put malware into axios, a building block that a huge number of programs use. They did not attack its code. They pretended to be a company, invited the person who looks after it into a chat workspace with invented colleagues, and arranged a video call. The call showed a fake error and offered an "update". It gave them control of the computer, and with it the right to publish. The bad versions were online for about three hours. [[reported]] ([BleepingComputer](https://www.bleepingcomputer.com/news/security/axios-npm-hack-used-fake-teams-error-fix-to-hijack-maintainer-account/))
:::

That was weeks of patient acting, aimed at one careful professional. "I would never fall for it" is not a defence.

## Read a message like a defender

::: exercise Find the five signs
> From: Accounts <accounts@teashop-payments.test>
> Subject: URGENT invoice 88
>
> Dear Ravi, Meera asked me to tell you that our bank details have changed. Please pay invoice 88 today by 4 pm to the new account, otherwise tomorrow's delivery is cancelled. She is in meetings, so please do not call her.
---
1. The address is not the supplier's usual one. Read it [from the right](@dns).
2. Hurry: "today by 4 pm".
3. Authority: "Meera asked me".
4. A **change of bank details**. This alone is reason enough to stop, always.
5. It closes the way to check: "do not call her".

Notice what is missing: no spelling mistakes. Machines write perfect letters now, so bad spelling is no longer a useful sign, and good spelling proves nothing.
:::

## Build a habit that does not depend on noticing

You will miss some. So make a rule that works even when the message is perfect.

```sketch w=600 h=150 alt="A request arrives by one channel. You check it by another channel that you choose yourself. Only then you act."
flow(10,30,[['a request\narrives','heap'],['stop','own'],['call back\nyourself','ref'],['act, or\nreport it','ok']],{gap:36,bh:66,size:18}); text(12,132,'never use the number, link or address that the message gives you',{size:18,c:'mut'})
```

- **Call back** on a number you already had.
- **Two people** for every payment to a new account.
- **A code word** in the family for "I need money, it is really me".
- **Links to log in:** use your own bookmark.
- **Thank everyone who reports**, also after a false alarm, and above all those who already clicked. If people are afraid, you will hear about it a week later.

## If it has happened

Speed is everything. In India, call the helpline **1930** or use the national portal [cybercrime.gov.in](https://cybercrime.gov.in/), and tell your bank at the same moment. Money can sometimes still be stopped while it is moving. Write down numbers, names and times.

::: quiz A caller knows your full name, your address and your last payment. What does that prove?
- [ ] They are from the bank
- [x] Nothing. Such data is in many leaks
- [ ] They are from the police
---
Knowing things about you is not proof of who they are. Hang up, and call the bank on the number printed on your card.
:::

::: recap
- The attack is on your feelings: hurry, authority, fear, secrecy.
- Perfect language proves nothing.
- Check over a second channel that you choose.
- In India: 1930, at once.
:::
