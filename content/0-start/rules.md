---
title: The rules that keep you safe
lead: The same test is a job in one place and a crime in another. The difference is permission, given in advance, by the owner.
---
## One rule

::: idea The rule of this course
Test only what you **own**, or what its owner has given you **written permission** to test, and only inside the limits of that permission.
:::

"I was only looking", "it was open anyway" and "I wanted to help" are not permission.

```sketch w=600 h=255 alt="A decision: is it mine? Yes: go on. No: do I have the owner's written permission for this test? Yes: stay inside its limits. No: stop."
box(20,20,150,56,'is it mine?',{c:'soft',tc:'ink'}); arrow([172,48],[226,48],{label:'yes'}); box(230,20,150,56,'go on',{c:'ok',fill:'ok',tc:'ink'}); arrow([95,80],[95,126]); text(104,110,'no',{size:18});
box(10,130,200,66,"owner's written\npermission?",{c:'soft',tc:'ink'}); arrow([212,163],[256,163],{label:'yes'}); box(260,130,160,66,'stay inside\nits limits',{c:'ref',fill:'ref',tc:'ink'}); box(450,130,130,66,'stop',{c:'mut',fill:'mut',tc:'ink'}); arrow([110,198],[446,186],{c:'mut',bend:.12}); text(300,246,'no',{size:18,c:'mut'})
```

## What the law says, in short

This is background, not legal advice. Laws differ, and a court reads the full text.

- **India.** Section 43 of the Information Technology Act, 2000 covers a person who, **without permission of the owner** or the person in charge, accesses a computer, copies data, brings in a virus, damages or disrupts it, or helps somebody else to do so. Section 66 makes it a crime when it is done dishonestly or fraudulently. ([text of section 43](https://cis-india.org/internet-governance/resources/section-43-it-act.txt), [the Act](https://www.cca.gov.in/sites/files/pdf/ACT/ACT2000.pdf))
- **Elsewhere.** Most countries have a law built on the same idea of access without authority, such as the Computer Misuse Act in the United Kingdom and the Computer Fraud and Abuse Act in the United States.

Two things surprise beginners. Copying data can be enough, even if nothing breaks. And the system's country counts as well as yours.

## Where you may practise freely

- **Your own notebook folder.** Every program in this course runs on your computer and talks only to itself.
- **Your own copy** of software made to be broken, such as [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/), running on your machine.
- **Training sites** that invite you, such as the [Web Security Academy](https://portswigger.net/web-security), inside their labs only.
- **Bug bounty programmes**, where a company publishes what may be tested and how. Read the scope before every session. What is not listed is not allowed.

## If you find something by accident

You open a page, and it shows somebody else's invoice. What now?

1. **Stop.** Do not open a second one to "make sure".
2. **Write down** what you did, when, and what you saw. Do not keep the data.
3. **Tell the owner.** Look for a file at `/.well-known/security.txt` or a security contact. In India you can also tell [CERT-In](https://www.cert-in.org.in/).
4. **Give them time** to fix it before you speak about it. Never ask for money as a condition. That turns help into a threat.

::: quiz A friend says: "My cousin's shop has a weak website. Test it, the cousin won't mind." What do you do?
- [ ] Test it gently
- [x] Ask the cousin, who owns it, for written permission that says what, when and how
- [ ] Test it at night, when nobody uses it
---
Permission comes from the owner. If the site runs on somebody else's hosting, that company's rules count too.
:::

::: quiz You notice that changing a number in your own order's address shows another person's order. What is the right next step?
- [ ] Try twenty more numbers, to prove how serious it is
- [x] Stop, note what you did, and report it
- [ ] Post it, so that it gets fixed quickly
---
One accidental view explains the problem completely. Every further one is access you know you do not have.
:::

## How this course handles attacks

You will learn how attacks work, well enough to spot, prevent and test for them on your own code. You will not find working malware, ready attacks on real products, or ways to hide from defenders here. You do not need them in order to defend.

::: recap
- Permission from the owner, in writing, before the test, with limits.
- Accidental find: stop, note, report, wait.
- Practise on your own machine, in labs, and in programmes that invite you.
:::
