---
title: Splitting a secret
lead: One key in one drawer can be stolen or burnt. Split it so that any three of five people can rebuild it, and two of them learn nothing at all.
---
## The problem with one key

The key to all backups lies in Meera's safe. If the safe burns, everything is lost. If she makes four copies, there are four places to steal it from. More copies mean less loss and more theft. Is there a way out?

## Two points make a line

Adi Shamir found the answer in 1979, with school mathematics. It is called **secret sharing**.

Through **one** point you can draw as many lines as you like. Through **two** points there is exactly one.

So hide the secret as the place where a line crosses the left edge. Give each person one point on the line.

```sketch w=600 h=240 alt="A line crosses the vertical axis at the secret. Three people have one point each. Any two of them fix the line. One point alone allows many lines."
line(60,14,60,210); line(60,210,300,210); line(60,150,290,40,{c:'own',sw:2.6}); dot(60,150,'own',16); text(4,132,'secret',{size:17,c:'own'}); [[120,121,'Asha'],[190,88,'Ravi'],[260,54,'Dev']].forEach(([x,y,t])=>{dot(x,y,'ref',13); text(x+8,y+24,t,{size:17,c:'ref'})}); line(380,14,380,210); line(380,210,580,210); dot(470,110,'ref',13); [[380,40,580,196],[380,110,580,110],[380,176,580,30]].forEach(a=>line(...a,{c:'dim',dash:true})); text(384,234,'one point: anything goes',{size:16,c:'soft'}); text(64,234,'two points: one line',{size:17,c:'soft'})
```

::: hand Rebuild it with a pencil
The line is y = secret + slope × x. Asha has the point (1, 9). Ravi has (3, 15). What is the secret?
---
From x = 1 to 3, y grows by 6, so the slope is 3. At x = 0: 9 - 3 = **6**. The secret is 6.
:::

For "any three of five", take a curve of the next kind, a parabola. Three points fix it. For any k, use a polynomial with k coefficients.

And so that a single point really gives **nothing** away, do it on a [clock with a prime](@clock-arithmetic).

```python run type toy vary
import secrets

P = 2**127 - 1                                       # a prime

def split(secret, need, people):
    c = [secret] + [secrets.randbelow(P) for _ in range(need - 1)]
    return [(x, sum(a * pow(x, i, P) for i, a in enumerate(c)) % P) for x in range(1, people + 1)]

def rebuild(points):
    total = 0
    for i, (xi, yi) in enumerate(points):
        top = bottom = 1
        for j, (xj, _) in enumerate(points):
            if i != j:
                top = top * -xj % P
                bottom = bottom * (xi - xj) % P
        total += yi * top * pow(bottom, -1, P)
    return total % P

shares = split(4417, need=3, people=5)
print("share 1:", shares[0])
print("any three:", rebuild([shares[0], shares[2], shares[4]]), rebuild(shares[1:4]))
print("only two: ", rebuild(shares[:2]))
```

`rebuild` finds the value at x = 0 of the only curve through the points. It is called Lagrange interpolation.

::: predict Two of the three needed people meet. How much do they know?
---
Nothing at all. For **every** possible secret, there is exactly one curve through their two points. So every secret is still equally likely. This is as strong as the [one-time pad](@one-time-pad): it does not depend on how fast computers are.
:::

## Where it is used

- Root keys of large systems, with a ceremony in which several people have to be present.
- Recovery of a password manager by trusted friends.
- **Threshold signatures:** several machines sign together without the key ever being complete in one place.

::: exercise Design it for the shop
Meera, Ravi, Asha, her sister and a lawyer get shares of the backup key. How many should be needed? Think about both kinds of trouble.
---
With **2** of 5, two helpers who quarrel with her could open everything. With **5** of 5, one lost share is the end. **3** of 5 survives the loss of two shares and needs three people to agree. Practical details decide as well: write down who has which share, check once a year that they still have it, and split again when somebody leaves. Splitting anew makes the old shares worthless only if the **key** changes too.
:::

::: trap While it is together
At the moment of rebuilding, the whole secret is in one computer. That is the moment an attacker waits for. Do it on a clean machine, for a short time. Threshold signatures avoid this moment entirely.
:::

::: quiz Why not simply cut a 32-letter key into four pieces of 8 letters?
- [ ] That is the same thing
- [x] Each piece gives away 8 letters, and losing one piece loses everything
- [ ] The pieces are too long
---
With Shamir's method, a share alone tells nothing, and some may be lost.
:::

::: recap
- Two points fix a line, k points fix a curve.
- Fewer than k shares tell nothing at all.
- Choose k against both theft and loss.
:::
