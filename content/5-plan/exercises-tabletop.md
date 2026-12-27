---
title: Practise the bad day
lead: A plan that nobody has tried is a guess. Take an hour, some biscuits and one of these stories, and find out what is missing while it does not hurt.
---
## How it works

Three to eight people sit at a table. One of them leads and reads the story, step by step. The others say what they would **really** do now: whom do I call, on which number, who may decide? Nobody touches a computer.

**Rules:** no blame, no tricks, no "I would just know that". If something is missing, write it down and go on.

```sketch w=600 h=150 alt="Four phases: 5 minutes rules, 35 minutes story, 15 minutes what was missing, 5 minutes who does what by when."
bars(10,14,[['rules',5,'5 min','soft'],['the story',35,'35 min','mut'],['what was missing?',15,'15 min','own'],['who, what, when?',5,'5 min','ok']],{lw:200,bw:310,max:40,rh:32})
```

## Story 1: Monday, 8:10

Read one line at a time. Discuss before you go on.

1. Asha cannot open any file. They all end in `.locked`. A text demands money.
2. The till still works. Should it stay on?
3. A customer calls: she has received a strange mail from your address.
4. The technician does not answer the phone. It is a holiday.
5. The backup disk is plugged into the locked computer.
6. A message: "We have your customer list. 48 hours."

::: exercise What should come out?
Play it through first. Then compare.
---
1. Pull the network cable, do not switch off, take photos of the screen. **Who decides?**
2. If the till is on the same network: disconnect it, take cash and paper. Is there paper?
3. The mail account is probably affected too. Lock it from **another** device, end all sessions.
4. A second number on the list. An insurer often has a hotline.
5. The worst moment. Is there a second, disconnected copy? If not, that is the most important finding of today.
6. Do not answer in a hurry. Police, advice, duties to report ([within hours](@incident-response)), and an honest letter to the customers.
:::

## Story 2: the voice

1. Ravi's phone rings. It is Meera's voice, in a hurry: a supplier will not deliver, 180,000 must go out now to a new account.
2. She says: "I am in a meeting, do not call back, just send a message when it is done."
3. A mail with the invoice arrives. The logo is right.
4. Five minutes later, "Meera" calls again, now angry.

What does Ravi need so that he can say **no**? (An [agreement](@deepfakes) that Meera made herself, in writing, and that she keeps to as well.)

## Story 3: the agent

1. The assistant that answers mails has sent 340 mails during the night.
2. In one of them there is another customer's address.
3. Nobody knows which account it uses.
4. The person who set it up is on holiday.
5. The seller's hotline says: "Our system works as designed."

What was missing? Usually: a stop button with a name on it, a limit per hour, its own account, and a [log](@agent-gate).

::: predict Which finding appears in almost every first exercise, whatever the story?
---
**Nobody knows who may decide, and the phone numbers are in the computer that is locked.** Both can be repaired in ten minutes, with a pen.
:::

## Make your own surprise

```python run type
import random

who = ["Ravi is on a plane", "Asha is new here", "Meera is ill", "everyone is here"]
what = ["the mail account sends spam", "a supplier says it was broken into", "a stick lies on the counter",
        "a customer finds their data on the internet", "the cameras show another shop"]
twist = ["the phone network is down", "a journalist calls", "it is ten minutes before closing",
         "the notes are on the locked computer"]

random.seed(2027)
for n in range(1, 4):
    print(f"{n}. {random.choice(who)}. {random.choice(what).capitalize()}. Then: {random.choice(twist)}.")
```

Draw a card each month and talk about it for ten minutes over tea. That is worth more than one large exercise in five years.

## Afterwards

Write at most **five** points, each with a name and a date. Look at them again in the next exercise. If the same point appears three times, it is not a small matter any more, and the boss must decide.

::: quiz What is the most important result of an exercise?
- [ ] That everybody did well
- [x] A short list of what was missing, with names and dates
- [ ] A certificate
---
An exercise in which nothing goes wrong was too easy.
:::

::: recap
- One hour, a story, no computer, no blame.
- Say what you would really do.
- Five points with a name and a date.
- Small and often beats large and rare.
:::
