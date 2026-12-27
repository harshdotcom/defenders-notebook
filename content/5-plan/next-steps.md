---
title: Where to go from here
lead: You have finished the course. Here is where you can practise legally, how you stay up to date in fifteen minutes a week, and which way might suit you.
---
## Practise, legally

These places **want** you to attack them. They are built for it.

| Place | Good for |
|---|---|
| [PortSwigger Web Security Academy](https://portswigger.net/web-security) | Web attacks and repairs, free, with exercises for each lesson of part 1 |
| [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/) | A broken shop that you run on your own computer |
| [CryptoHack](https://cryptohack.org/) | Cryptography, by solving puzzles. A perfect sequel to part 2 |
| [CyLab Security Academy](https://picoctf.org/), formerly picoCTF | Puzzles for beginners, free, all year round |
| [TryHackMe](https://tryhackme.com/) | Guided rooms in the browser |

Later there are **bug bounty** programmes: companies allow you to look for holes in named systems and pay for findings. Read the rules of each programme **before** the first click. Whatever is not named there is not allowed.

## Fifteen minutes a week

1. Your **national CERT:** [CERT-In](https://www.cert-in.org.in/), [NCSC](https://www.ncsc.gov.uk/), [CISA](https://www.cisa.gov/news-events/cybersecurity-advisories). (5 min)
2. The [list of attacked holes](https://www.cisa.gov/known-exploited-vulnerabilities-catalog): is something of yours on it? (3 min)
3. **One** good report, read slowly. Not ten headlines. (7 min)

And once a year, one of the large yearly reports, with the [five questions](@reading-claims) in your hand.

::: predict Why only one report and not all the news?
---
News makes you nervous, reports make you clever. After a hundred headlines you know that "something is happening". After one good report you know **how**, and you can check whether it would work at your place.
:::

## Which way suits you?

```sketch w=600 h=220 alt="A signpost with five directions: build, search, watch, prove, protect machines."
line(300,40,300,206,{sw:5}); [['build safe software','ref',320,28],['prove it: cryptography','own',320,84],['robots and machines','ok',320,140]].forEach(([t,c,x,y])=>box(x,y,230,40,t,{c,fill:c,tc:'ink',size:19})); [['search for holes','mut',70,56],['watch and respond','heap',70,112]].forEach(([t,c,x,y])=>box(x,y,210,40,t,{c,fill:c,tc:'ink',size:19}))
```

- **Build:** you like to make things. Learn a language that prevents mistakes, such as Rust, and lead by example in your team.
- **Search:** you like puzzles. Web Security Academy, then CTFs, then bug bounties with rules.
- **Watch and respond:** you stay calm when others shout. Logs, incidents, work in a team.
- **Prove:** you liked part 2 the most. Read [A Graduate Course in Applied Cryptography](https://toc.cryptobook.us/) by Boneh and Shoup, free on the internet.
- **Robots and machines:** you want software that touches the world. Take the [robot lesson](@robots) with you: a plain guard, several senses, a safe state. Few people know both fields, and they are needed.

## Ten sentences to keep

1. Ask what is worth protecting before you protect.
2. Everything from outside is a question, not an order.
3. Rights are walls. Requests are not.
4. A backup that was not restored is a hope.
5. Check the address, not the look. Better: let a passkey do it.
6. Never invent your own cryptography, and always understand what you use.
7. Assume that the model will be fooled.
8. Known holes, reused passwords and hurry do more harm than genius.
9. Choose steps that are right in every future.
10. Ask for permission. Then ask again.

::: exercise A letter to yourself
Write five lines to yourself, one year from now: what have I changed, what do I want to be able to do, what am I worried about today? Put it where you will find it.
---
In a year, compare it with reality. Were you worried about the right things? That is [forecasting](@forecasting), and it is also a nice way to see how far you have come.
:::

::: quiz You find a hole in a website that has no bug bounty programme, by accident and without trying anything. What do you do?
- [ ] Try how far you can get, to be sure
- [ ] Put it on the internet, so that they react
- [x] Stop, write down what you saw, and report it to the owner or the national CERT
---
Look for a file `security.txt` or a contact address. Say what you saw, and that you went no further. ([The rules](@rules))
:::

::: recap
- Practise where it is allowed. There are plenty of places.
- Fifteen minutes a week, read slowly.
- Choose a direction and build something.
- Thank you for learning to protect others.
:::
