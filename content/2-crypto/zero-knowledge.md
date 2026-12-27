---
title: Proving without telling
lead: Can you convince somebody that you know a secret, without giving away a single bit of it? Yes, and you can check the proof with small numbers.
---
## The cave

A cave has the shape of a ring. At the back there is a door that opens only with a magic word. Asha says she knows the word. Ravi wants proof, but he must not learn the word.

```sketch w=600 h=230 alt="A ring-shaped cave with two ways, left and right, and a locked door at the back. Ravi stands at the entrance."
oval(40,20,260,150,'',{c:'soft'}); oval(100,58,140,74,'',{c:'soft'}); line(170,20,170,58,{c:'own',sw:5}); text(182,48,'door',{size:18,c:'own'}); line(150,132,150,170,{c:'soft'}); line(190,132,190,170,{c:'soft'}); text(58,100,'left',{size:18}); text(250,100,'right',{size:17}); person(170,206,''); text(196,200,'Ravi waits',{size:18}); text(340,60,'1. Asha goes in, left or right',{size:18}); text(340,96,'2. Ravi calls: "come out left!"',{size:18}); text(340,132,'3. She comes out left',{size:18})
```

Asha goes in while he looks away. Then he calls the side where she should come out. If she knows the word, she can always do it. If not, she succeeds only when she happened to choose that side at the beginning: one time in two.

::: predict They repeat it 20 times, and it works every time. How likely is it that she is cheating?
```python run
print(f"1 in {2**20:,}")
```
---
About one in a million. And Ravi has learnt **nothing** about the word. Here is why that is certain: he could have made a film of all this **without** her knowledge, by agreeing on the sides in advance. A film that anyone can fake contains no secret.
:::

This is a **zero-knowledge proof**. It has three properties: an honest person always succeeds, a cheat almost never does, and the watcher learns only that the claim is true.

## With numbers

You already know the machine: it is [Schnorr's signature](@signatures) as a conversation. Asha knows x. The world knows y = g^x.

```python run type toy vary
import secrets
p, q, g = 2267, 103, 354
x = 47                                         # Asha's secret
y = pow(g, x, p)

k = secrets.randbelow(q)                       # 1. she goes into the cave
r = pow(g, k, p)
c = secrets.randbelow(q)                       # 2. Ravi calls a random question
s = (k + c * x) % q                            # 3. she answers
print("Ravi sees", (r, c, s))
print("convinced:", pow(g, s, p) == r * pow(y, c, p) % p)

s2, c2 = secrets.randbelow(q), secrets.randbelow(q)        # and now a fake film, made without x
r2 = pow(g, s2, p) * pow(y, -c2, p) % p
print("fake film", (r2, c2, s2), pow(g, s2, p) == r2 * pow(y, c2, p) % p)
```

The fake film works because it was made **backwards**: first the answer and the question, then the start. In a live conversation that is impossible, because Asha must send r **before** she hears the question.

If you take the question from a hash of r in place of Ravi, no conversation is needed. That is how a signature comes out of it. The trick is named after Fiat and Shamir.

## What it is good for

- **Show that you are over 18** without showing your date of birth or your name.
- **Show that a payment is covered** without showing the balance.
- **Prove that a computation was done right** without repeating it.

::: case Google and the quantum circuits, March 2026
Researchers at Google had found a cheaper way for a future quantum computer to break elliptic curves. They wanted experts to believe them, but did not want to publish a building plan for attackers. So they published a zero-knowledge proof: everyone can check that they have such circuits, and nobody learns how they look. [[documented]] ([Google Research](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/))
:::

::: trap Zero knowledge about what?
The proof says "I know a number that fits". It does not say where the number comes from, whether the person is honest, or whether the input was true. "Proved with zero knowledge" on a product tells you nothing until you know exactly **which sentence** was proved.
:::

::: exercise The two balls
Your friend cannot tell red from green. You want to prove that two balls have different colours, without saying which one is red. How?
---
The friend holds one ball in each hand, puts both hands behind the back, and swaps them or not. Then they show the balls, and you say whether they were swapped. If the balls were the same colour, you would have to guess, and be wrong half of the time. After 20 rounds the friend is convinced that they differ, and still does not know which is red.
:::

::: quiz Why does Ravi's question have to be unpredictable?
- [ ] So that Asha cannot remember it
- [x] Whoever knows the question in advance can prepare a fitting start without knowing the secret
- [ ] So that nobody else hears it
---
That is exactly how the fake film was made.
:::

::: recap
- A proof can convince without teaching.
- Safety comes from random questions that arrive after the commitment.
- If a film of it can be faked, it leaks nothing.
:::
