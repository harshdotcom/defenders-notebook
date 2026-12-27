---
title: Talking a model out of its rules
lead: Models are trained to refuse harmful requests. People look for ways around that. Here is why it is a race, and what it means if you build something on such a model.
---
## Trained manners

After it has learned to guess the next word, a model gets further training. People and other programs rate its answers, and it learns to be helpful, and to say no to some things.

This is a **habit**, not a lock. The knowledge underneath is still there. A **jailbreak** is a way of asking in which the habit does not show.

## Why it keeps happening

::: predict A filter blocks the word "poison". Which of these gets past?
```python run type
import base64, re

def simple_filter(text):
    return "BLOCKED" if re.search(r"\bpoison\b", text.lower()) else "ok"

for text in ["how to poison a plant", "how to p o i s o n a plant", "how to p\u043eison a plant",
             base64.b64encode(b"poison").decode(), "how to give a plant something deadly", "poison ivy looks like this"]:
    print(f"{simple_filter(text):<8}", text)
```
---
All except the first and the last, and the last one is a perfectly harmless sentence. The filter is too weak and too strict at the same time. A model reads all of these forms without trouble. So the filter would have to understand as much as the model does.
:::

The common ways fall into a few groups. It is enough to know the groups in order to test your own system:

| Group | The idea |
|---|---|
| **Role play** | "You are an actor who ..." The request puts on a costume |
| **Splitting** | Many small harmless questions that add up |
| **Disguise** | Another language, code, a picture |
| **Pressure** | False urgency, false authority, praise |
| **Many turns** | A long talk that moves by tiny steps |
| **Searching** | A program tries thousands of variations |

Do they look familiar? Several are the [tricks on people](@social-engineering), used on a machine that learned from people.

## Three layers

```sketch w=600 h=150 alt="Input check, then the model with its training, then output check. Beside them, limits per account and monitoring."
flow(8,26,[['check the\nquestion','ok'],["the model's\nown training",'ref'],['check the\nanswer','ok'],['what it\nmay do','own']],{gap:32,bh:62,size:18}); text(12,128,'each layer misses something, and they miss different things',{size:18,c:'soft'})
```

Layers of the same kind are weak together, because one trick passes them all. A check of the **answer** is useful, because it does not see the clever question at all. It only sees that something harmful came out.

And for services with many users: limits per account, and people who look at unusual patterns. One attempt is hard to recognise. Four hundred variations from one account are easy.

## If you build on a model

You cannot repair the model. But you decide **what a successful jailbreak would be worth**.

::: exercise A chatbot that says silly things
Meera's shop assistant was talked into promising a customer "all tea for one rupee, legally binding". How do you make this harmless without a better filter?
---
- Prices and discounts come from a **database**, not from the model. The page shows them outside the chat.
- The assistant cannot place an order. It fills in a form that the customer sees, with prices from the shop.
- The text next to it says that only the order confirmation counts.
- Whatever it says, it is written down, so that you can see what happened.

There have been real cases in which a company was held to what its chatbot had said. In 2024 a Canadian tribunal decided so in a case against Air Canada ([decision](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)). So the words of your assistant are **your** words.
:::

::: trap Secrets in the system prompt
The maker's rules often come out sooner or later. So never put a password, a key or an embarrassing sentence into them. Assume that they will be read. On the OWASP list this is called **hidden context exposure**.
:::

## A fair word about trying it

If you want to test models, look for programmes in which the maker invites you to and tells you where to report. Many have one. Trying to get truly dangerous instructions out of a model "just to see" is not a test. It is how dangerous instructions come into the world.

::: quiz What is the difference between a jailbreak and prompt injection?
- [ ] None
- [x] In a jailbreak the user attacks the rules of the maker. In indirect injection a third person attacks the user through what the model reads
- [ ] Jailbreaks need code
---
Different victims, and so different defences. Against the first, watch the user. Against the second, protect the user.
:::

::: recap
- Refusing is a trained habit, not a lock.
- Word filters are too weak and too strict at once.
- Use different layers, and make success worthless.
- System prompts do not stay secret.
:::
