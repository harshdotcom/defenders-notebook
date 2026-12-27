---
title: Your own plan
lead: Two evenings. After that you are better protected than most people, including many who talk about security for a living.
---
## Evening one: the three main keys

If somebody has your **mail**, they can reset almost everything else. If somebody has your **phone**, they have your codes. If somebody has your **password manager**, they have the rest.

```sketch w=600 h=180 alt="Mail in the middle: bank, photos, shop and work hang from it. Reset links go through the mail."
box(230,60,140,54,'your mail',{c:'own',fill:'own',tc:'ink'}); [['bank',20,14],['photos',20,120],['work',490,14],['shops',490,120]].forEach(([t,x,y])=>{box(x,y,90,42,t,{c:'ref',tc:'ink',size:18}); arrow([x<200?228:372,y<60?76:100],[x<200?114:486,y+21],{c:'own'})}); text(300,160,'"forgot my password" goes through here',{size:18,c:'soft',anchor:'middle'})
```

1. **Password manager.** Install one, with a long main password made of [five random words](@passwords). Write it on paper, and put the paper with your documents. (30 min)
2. **Mail:** a new password from the manager, then a [passkey](@second-factor). Look at recovery: is that still your phone number? Is there a forwarding rule you did not make? (20 min)
3. **Phone:** a six-digit code or longer, automatic updates, "find my phone" switched on. Ask your phone company for a PIN against unwanted SIM changes. (15 min)
4. **Bank:** its own password, a message for each payment, a low daily limit. (15 min)
5. **Print the recovery codes** and put them with the paper from step 1. (10 min)

## Evening two: the rest

6. **Backup:** photos and documents on a disk that then lies in a **drawer**. And restore one file, now. (40 min)
7. **Clean up:** delete apps you do not use, remove [connected apps](@logins). (20 min)
8. **Router:** a new admin password, updates on, visitors in the guest network. (15 min)
9. **Privacy:** who sees your posts, your place, your birthday? (15 min)
10. **Family:** agree on a [word and a call-back rule](@deepfakes). (10 min)

```python run type
plan = [("password manager", 30, 1), ("mail", 20, 1), ("phone", 15, 1), ("bank", 15, 1), ("recovery codes", 10, 1),
        ("backup and one restore", 40, 2), ("clean up apps", 20, 2), ("router", 15, 2), ("privacy", 15, 2), ("family rule", 10, 2)]
for evening in (1, 2):
    print(f"evening {evening}: {sum(m for _, m, e in plan if e == evening)} minutes, {sum(e == evening for *_, e in plan)} steps")
```

::: predict Which of the ten steps protects you even if you fall for a false login page?
---
The **passkey** on your mail (step 2). It does not work on the wrong address at all. And, for the damage afterwards: the low limit and the message from the bank (step 4). Every other step helps at other moments.
:::

## Keeping it alive

- **Each month, 5 minutes:** updates everywhere? Something strange at the bank?
- **Each half year, 30 minutes:** a new backup, restore one file, throw out connections.
- **Always:** I never decide on the phone. I call back.

## If you are more at risk

Journalists, activists, politicians, people with much money or an angry ex-partner need more: the strict protection modes of phone and mail (Lockdown Mode, Advanced Protection), separate devices, and people who advise them. If someone close to you has had your devices in their hands, look for advice **on another device**, before you change anything. A sudden change may be noticed.

::: exercise Sit down with somebody
Do evening one with a person who finds computers difficult. What did you have to explain? What would you leave out?
---
Usually you learn that "password manager" is the hardest step. A notebook at home, with one long password per account, is **much** better than one password everywhere. The thief on the internet cannot read a notebook. Perfect is not the goal. Better is.
:::

::: quiz Which account do you protect first?
- [ ] The bank
- [x] The mail
- [ ] The shop where your card is stored
---
Whoever has the mail can ask all the others for a new password.
:::

::: recap
- Mail, phone, password manager, bank: these first.
- A backup in the drawer, tested.
- A rule for calls, together with the family.
- A little each month, a bit more twice a year.
:::
