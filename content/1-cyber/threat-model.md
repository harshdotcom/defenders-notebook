---
title: Threat modelling
lead: Four questions, one drawing and an honest hour. It finds more problems than most tools, and it works before a line of code exists.
---
## Four questions

1. What are we building?
2. What can go wrong?
3. What are we going to do about it?
4. Did we do a good job?

These come from the [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/). Nothing about them is technical, so invite people who are not technical.

## Question 1: draw it

Draw boxes for the parts, arrows for data that moves, and a dashed line wherever **trust changes**. Such a line is called a **trust boundary**.

```sketch w=600 h=250 alt="A customer's phone sends orders over the internet to the web page. The page writes to a database and calls a payment provider. Dashed lines separate the phone, the shop's server and the provider."
box(4,90,118,60,"customer's\nphone",{c:'ref',fill:'ref',tc:'ink'}); box(210,90,116,60,'order page',{c:'ref',fill:'ref',tc:'ink'}); box(400,24,110,54,'customer\nlist',{c:'own',fill:'own',tc:'ink'}); box(400,164,180,60,'payment provider',{c:'soft',tc:'ink'});
arrow([122,120],[206,120],{c:'heap'}); text(134,108,'order',{size:17,c:'heap'}); arrow([330,108],[396,64],{c:'heap'}); arrow([330,136],[396,186],{c:'heap'}); line(164,14,164,236,{c:'mut',dash:true}); line(364,142,590,142,{c:'mut',dash:true}); text(12,236,'anyone in the world',{size:17,c:'soft'}); text(196,236,"the shop's server",{size:17,c:'soft'})
```

Every arrow that crosses a dashed line is a place to ask: **who says so, and how do we know?** The phone says "one tea, 20 rupees". Who says it costs 20 rupees? If the answer is "the phone", a customer can buy tea for one rupee.

## Question 2: what can go wrong?

Six kinds of trouble cover most things. The first letters spell **STRIDE**.

| Kind | It breaks | Ask at each arrow |
|---|---|---|
| **S**poofing | knowing who it is | Could somebody pretend to be a customer? |
| **T**ampering | integrity | Could they change the price on the way? |
| **R**epudiation | proof of who did it | Could they say "I never ordered that"? |
| **I**nformation disclosure | confidentiality | Could they read other people's orders? |
| **D**enial of service | availability | Could they flood the page? |
| **E**levation of privilege | limits | Could a customer reach the helper's screen? |

::: exercise Walk one arrow
Take the arrow from the phone to the order page. Write one line for each letter. Then compare.
---
- **S:** An order comes in Asha's name, from a stranger. *Send a code to her number for the first order.*
- **T:** The price in the order is changed to 1. *Ignore prices from the phone and look them up on the server.*
- **R:** "I did not order this." *Keep a record of time, number and code.*
- **I:** Order 1001 can be opened by changing the number in the address. *Check on the server that the order belongs to this customer.*
- **D:** Ten thousand fake orders. *Limit orders per number and per minute.*
- **E:** The page `/admin` opens for everyone who knows its address. *Ask for a login there, every time.*
:::

## Question 3: decide

A list of fears is not a plan. Turn each line into a decision with an owner. This tiny program does nothing clever. It only refuses to let you forget one.

```python run type
threats = [
    ("price changed on the phone", "reduce", "look the price up on the server", "Ravi"),
    ("orders of others can be read", "reduce", "check the owner of every order", "Ravi"),
    ("ten thousand fake orders", "accept", "until the shop is bigger", "Meera"),
    ("admin page is open", "", "", ""),
]
for what, decision, how, owner in threats:
    status = f"{decision}: {how} ({owner})" if decision and owner else "NOBODY HAS DECIDED"
    print(f"- {what}\n    {status}")
```

## Question 4: did we do a good job?

Check that the drawing still matches what was built, and that the controls exist. Look again when something changes: a new helper, a new provider, an AI assistant that reads the customer mail. We will do exactly that in [AI threats](@ai-threats).

::: trap The perfect model
Threat models fail when they take three weeks and end in a drawer. One hour, one page, and again next quarter is better.
:::

::: quiz What does a trust boundary mark?
- [ ] The edge of the building
- [x] A place where data passes from something you trust less to something you trust more, or back
- [ ] The part that is encrypted
---
What crosses the line has to be checked on the side that needs to be sure.
:::

::: quiz The order page checks the price in the customer's browser with a script. Is that enough?
- [ ] Yes, the script was written by Ravi
- [x] No, the browser belongs to the customer, who can change anything in it
- [ ] Yes, if the script is hidden
---
Checks in the browser are a courtesy to honest people. The real check is on the server.
:::

::: recap
- What are we building, what can go wrong, what will we do, did it work?
- Draw boxes, arrows and trust boundaries.
- STRIDE is a reminder list. Every line needs a decision and an owner.
:::
