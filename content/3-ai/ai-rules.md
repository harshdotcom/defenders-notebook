---
title: Rules for AI, without the fog
lead: Laws and standards for AI are appearing everywhere. Most ask for the same few things, and if you did the lessons of this part, you have already done most of them.
---
> This is an overview to help you ask good questions. It is not legal advice, and dates change. Everything here was read on 27 December 2026.

## The common core

Take away the difficult words, and nearly all of them ask:

1. **Do you know which AI systems you use?** (A list)
2. **What harm can each one do, and to whom?** (Levels of risk)
3. **Where does the data come from?**
4. **Did you test it, including attacks?**
5. **Can a person step in and stop it?**
6. **Is it written down what happened?**
7. **Do people know that they are dealing with AI?**

## Who asks

| | What it is | Must you? |
|---|---|---|
| [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) | A frame with four verbs: govern, map, measure, manage | Voluntary, widely used |
| ISO/IEC 42001 | A standard for running AI in an organisation, with a certificate | Voluntary, often asked for by customers |
| EU AI Act | A law with four levels of risk | Yes, if you offer or use such systems in the EU |
| CERT-In guidelines, India, November 2026 | What auditors should check in AI systems | For audits. Four levels of risk ([summary](https://www.drishtiias.com/daily-updates/daily-news-analysis/cert-in-artificial-intelligence-security-auditing-guidelines)) |
| DPDP Act, India | Protection of personal data, also in AI | Yes. The main duties apply from May 2027 |

**The NIST frame is being renewed.** In December 2026, NIST published a draft of version 2.0. The four verbs stay, and agents get more room. In the draft it is called the "Super Intelligence Risk Management Framework", after an American executive order changed the word that authorities there must use. Comments are open until 8 February 2027. ([NIST](https://www.nist.gov/news-events/news/2026/12/nist-drafts-updated-super-intelligence-risk-management-framework-seeks))

## The EU AI Act in four steps

```sketch w=600 h=200 alt="A pyramid with four levels: forbidden, high risk with duties, must be marked, and free."
shape('polygon',[[[300,10],[346,52],[254,52]]],{c:'mut',fill:'mut'}); shape('polygon',[[[250,56],[350,56],[396,98],[204,98]]],{c:'own',fill:'own'}); shape('polygon',[[[200,102],[400,102],[446,144],[154,144]]],{c:'ref',fill:'ref'}); shape('polygon',[[[150,148],[450,148],[494,188],[106,188]]],{c:'ok',fill:'ok'}); text(362,40,'forbidden',{size:18,c:'mut'}); text(410,84,'high risk: many duties',{size:18,c:'own'}); text(300,130,'must be marked',{size:18,anchor:'middle'}); text(300,176,'everything else',{size:18,anchor:'middle'})
```

- **Forbidden:** for example, rating people by their behaviour in life in general.
- **High risk:** for example, AI that helps to decide on jobs, loans or medical care. Duties: risk management, good data, records, human oversight, security.
- **Transparency:** people must know that they are talking to a machine, and artificial pictures must be marked.
- **Everything else:** no special duties.

**The dates have moved.** An amendment in July 2026 postponed the duties for high risk: for most listed uses to **2 December 2027**, and for AI inside products to **2 August 2028**. ([Orrick](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes))

::: predict Is Meera's assistant, which answers questions about opening hours, high risk?
---
No. But the customer must be able to see that it is a machine. If she used the same model to sort **job applications**, it would very probably be high risk. What counts is the **use**, not the model.
:::

## A page per system

You can meet most of these demands with one page for each AI system. A program can check that nothing is missing:

```python run type
card = {
    "name": "Shop assistant",
    "use": "answers customers' questions about hours and menu",
    "not for": "prices, complaints, anything about health",
    "owner": "Ravi",
    "model and version": "written down on 1 December",
    "sees": ["opening hours", "menu"],
    "may do": ["write a draft"],
    "tested": "40 normal questions, 200 attacks, 3 hits, repaired",
    "stop button": "Ravi and Meera, on the wall next to the till",
    "people know it is AI": True,
}
needed = ["name", "use", "not for", "owner", "model and version", "sees", "may do", "tested", "stop button",
          "people know it is AI", "review again on"]

for field in needed:
    print(f"{'ok     ' if card.get(field) else 'MISSING'} {field}")
```

"Review again on" is the one most people forget. A system that was tested once and never again is an unknown system.

::: exercise Write one page
Choose an AI feature that you use at work or at home. Fill in the page. Which line was the hardest?
---
For most people it is "sees". They notice that they do not know which data the feature can reach. That is a finding, and it is worth an afternoon.
:::

::: quiz Two companies use the same model. One recommends songs, the other decides on loans. Do they have the same duties under the EU AI Act?
- [ ] Yes, it is the same model
- [x] No, the use decides about the level of risk
- [ ] Only the maker of the model has duties
---
Makers of models have their own duties, and users of the systems have theirs.
:::

::: recap
- The rules share seven questions.
- The use decides the risk.
- One page per system, with an owner and a date to look again.
- Dates change. Check them at the source.
:::
