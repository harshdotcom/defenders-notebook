---
title: Adding points on a curve
lead: A strange kind of addition, made with a ruler, gives keys that are twelve times shorter than RSA and just as strong.
---
## Add with a ruler

Take the curve y² = x³ + ax + b. It looks like a smooth hill lying on its side. Now define what it means to **add** two points:

1. Draw a straight line through P and Q.
2. It meets the curve in a third point.
3. Mirror that point across the middle. The result is P + Q.

```sketch w=600 h=250 alt="An elliptic curve. A line through P and Q meets the curve in a third point, and its mirror image is P plus Q."
line(20,130,400,130,{c:'dim'}); shape('path',['M60 130 C60 60 130 70 170 92 C210 112 240 70 330 14'],{c:'ref',sw:2.6,r:.4}); shape('path',['M60 130 C60 200 130 190 170 168 C210 148 240 190 330 246'],{c:'ref',sw:2.6,r:.4}); line(40,118,340,30,{c:'own',sw:1.8,r:.3}); dot(62,111,'own',12); text(36,102,'P',{size:20,c:'own'}); dot(150,85,'own',12); text(146,72,'Q',{size:20,c:'own'}); dot(298,42,'soft',12); line(298,46,298,214,{dash:true,c:'dim'}); dot(298,218,'ok',14); text(314,206,'P + Q',{size:20,c:'ok'}); text(414,70,'line through P, Q,\nthird point,\nthen mirror it',{size:18,c:'soft'})
```

To add P to itself, use the line that just touches the curve at P. There is also a "zero" point, called the point at infinity.

It is an odd definition, but it behaves like addition: the order does not matter, and brackets do not matter.

## The same on a clock

Computers do not use smooth curves. They use the same formula [on a clock](@clock-arithmetic) with a prime number. The curve becomes a cloud of dots, and the rule for adding stays the same formula.

```python run type toy
p, a, b = 17, 2, 2                          # y^2 = x^3 + 2x + 2 on the clock with 17

def add(P, Q):
    if P is None: return Q                  # None is the zero point
    if Q is None: return P
    (x1, y1), (x2, y2) = P, Q
    if x1 == x2 and (y1 + y2) % p == 0:
        return None
    if P == Q:
        slope = (3 * x1 * x1 + a) * pow(2 * y1, -1, p) % p
    else:
        slope = (y2 - y1) * pow(x2 - x1, -1, p) % p
    x3 = (slope * slope - x1 - x2) % p
    return x3, (slope * (x1 - x3) - y1) % p

G = (5, 1)
P, points = G, []
while P:
    points.append(P)
    P = add(P, G)
print(len(points) + 1, "points with the zero point")
print(points)
```

G, 2G, 3G and so on jump over all 19 points without visible order. Do you recognise it? It is the [same one-way street](@clock-arithmetic) as with powers.

::: hand Double a point
Compute 2G for G = (5, 1) by hand. Slope = (3 × 25 + 2) / (2 × 1) on the clock with 17.
---
77 → 77 - 68 = 9. Divided by 2: the inverse of 2 is 9, because 18 → 1. So the slope is 9 × 9 = 81 → 81 - 68 = **13**. x = 13² - 5 - 5 = 159 → 159 - 153 = **6**. y = 13 × (5 - 6) - 1 = -14 → **3**. So 2G = (6, 3). It is the second point in the list.
:::

## Keys

- **Private key:** a number k.
- **Public key:** the point k × G, that is, G added to itself k times.

Forward is quick, by doubling. Backward means finding k from the point. For a well-chosen curve, nobody knows anything better than trying about the square root of all points. With 256 bits, that is 2 to the power 128 steps.

```python run type toy
p, a = 17, 2

def add(P, Q):
    if P is None: return Q
    if Q is None: return P
    (x1, y1), (x2, y2) = P, Q
    if x1 == x2 and (y1 + y2) % p == 0: return None
    s = ((3 * x1 * x1 + a) * pow(2 * y1, -1, p) if P == Q else (y2 - y1) * pow(x2 - x1, -1, p)) % p
    x3 = (s * s - x1 - x2) % p
    return x3, (s * (x1 - x3) - y1) % p

def times(k, P):
    out = None
    while k:                                 # double and add, like square and multiply
        if k % 2: out = add(out, P)
        P, k = add(P, P), k // 2
    return out

G = (5, 1)
asha, ravi = 7, 12                           # private numbers
print("public:", times(asha, G), times(ravi, G))
print("shared:", times(asha, times(ravi, G)), times(ravi, times(asha, G)))
```

This is [Diffie-Hellman](@diffie-hellman), with points in place of powers.

## Why bother?

| Strength | RSA key | Curve key |
|---|---|---|
| 128 bits | 3072 bits | 256 bits |
| 192 bits | 7680 bits | 384 bits |
| 256 bits | 15360 bits | 512 bits |

For ordinary clocks there are clever shortcuts that make long numbers necessary. For good curves none are known. Short keys mean less data, less time and less battery.

::: trap Take a well-known curve
A few curves are weak in surprising ways, and simple programs leak the key through their timing. Curve25519 was designed so that it is easy to use correctly. Choose X25519 for agreeing on keys and Ed25519 for signatures, unless a rule tells you otherwise.
:::

::: exercise Break the toy
You see the public point (0, 6) on our toy curve. What is the private number?
---
```python run
points = [(5, 1), (6, 3), (10, 6), (3, 1), (9, 16), (16, 13), (0, 6), (13, 7), (7, 6), (7, 11)]
print(points.index((0, 6)) + 1)
```
It is 7, Asha's number. With 19 points you read it from a list. A real curve has more points than there are atoms in all the oceans, by a very wide margin.
:::

One warning for later: a large quantum computer would break all of this, curves even a little earlier than RSA. We come to it [soon](@quantum).

::: quiz What is the private key on an elliptic curve?
- [ ] A secret curve
- [x] A number that says how often G was added to itself
- [ ] A secret point
---
Curve, G and the public point are known to everyone. Only the count is secret.
:::

::: recap
- Adding points: line, third point, mirror.
- k is private, k × G is public.
- Short keys, because no shortcut is known.
- X25519 to agree on keys, Ed25519 to sign.
:::
