---
title: How to use this course
lead: Five parts, small steps, and always the same rhythm: see it, guess it, type it, break your own copy, explain it.
---
## The path

```sketch w=600 h=270 alt="Five steps rising from left to right: cyber security, cryptography, AI security, how attackers advance, plan the future."
const s=[['1 Cyber\nsecurity','own',170],['2 Crypto-\ngraphy','ref',135],['3 AI\nsecurity','mut',100],['4 Stronger\nattackers','heap',65],['5 Plan the\nfuture','ok',30]];
s.forEach(([t,c,y],i)=>{box(8+i*118,y,108,66,t,{c,fill:c,tc:'ink',size:18})}); text(10,262,'each part uses only what came before it',{size:18,c:'soft'})
```

- **Part 1, Cyber security.** Computers, networks, accounts, web programs, and running a defence.
- **Part 2, Cryptography.** From a shifted alphabet to keys that resist quantum computers.
- **Part 3, AI security.** How models are fooled, poisoned and robbed, and how to build agents with limits.
- **Part 4, How attackers keep getting stronger.** Real events with dates and sources.
- **Part 5, Plan the future.** Your own plans, written down and ready to use.

If you only have a week, read the first group of each part. If mathematics is new to you, do not skip part 2. It starts with counting on a clock.

## How a lesson works

- **Predict.** Stop and guess before you open the answer. A wrong guess is the best way to remember.
- **By hand.** Pencil and paper. Most of cryptography is easier to understand with the numbers 5 and 23 than with a library.
- **Type it here.** Many programs have this button. It lets you type over the faded code, and it shows the first wrong character.
- **Exercise.** A small task with a hidden solution. Try for ten minutes before you look.
- **Real case.** Something that happened, with a link to who says so.
- **Questions.** They come back later on the [review page](@review), at growing gaps.

::: idea The habit that matters most
Type the code, run it, then **change one thing and guess what will happen**. Ten minutes every day beats three hours on Sunday.
:::

## Read the labels

Some programs here are wrong on purpose, so the page says so in red:

- **unsafe on purpose**: a program with a hole, so that you can see the hole and close it.
- **toy, never for real data**: cryptography with small numbers. It teaches the idea and protects nothing.
- **not run here**: a fragment, or a command that needs something of your own. Everything else was really run, and the page shows its real output.

In part 4 and wherever a claim is about the world, a label tells you how sure anyone can be:

| Label | It means |
|---|---|
| [[documented]] | Published by those who handled it: an agency, a court, the victim, a standards body, or a study you can repeat |
| [[reported]] | One company or newspaper says so. Often right, but nobody else has checked it in public |
| [[assessed]] | A judgement by experts, who say how sure they are |
| [[forecast]] | About the future. It may be wrong |

## What the colours mean

```sketch w=600 h=140 alt="Yellow is a secret or something worth protecting, blue is honest people and trusted parts, red is the attacker, purple is a message or data on the move, green is a defence."
[['secret','own','worth\nprotecting'],['trusted','ref','honest people\nand parts'],['attacker','mut','anything they\ncontrol'],['message','heap','data on\nthe move'],['defence','ok','what stops\nthe attack']].forEach(([t,c,d],i)=>{box(6+i*119,14,108,46,t,{c,fill:c,tc:'ink'}); text(6+i*119,88,d,{size:16.5,c:'soft'})})
```

## When you are stuck

1. Read the last line of the error first.
2. Say aloud what each name in the program holds.
3. Draw the two sides: what does the defender know, and what does the attacker know?
4. Look the word up in the [glossary](@glossary), or the attack in the [attack decoder](@attacks).

::: recap
- See it, guess it, type it, break your own copy, explain it.
- Red labels mark code that is wrong or weak on purpose.
- Labels on claims say whether something is documented, reported, assessed or a forecast.
:::
