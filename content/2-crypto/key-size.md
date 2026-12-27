---
title: How big is big enough?
lead: Adding one bit doubles the work. After about a hundred doublings, the question is no longer how fast computers are, but how much energy there is.
---
## Doubling, again and again

There is an old story about a chessboard: one grain of rice on the first square, two on the second, four on the third. On the last square there are more grains than the world has ever harvested. Keys work the same way. Trying them all is called **brute force**, and each extra bit doubles the work.

```python run type
speed = 10**12                                     # a million million keys per second
year = 3600 * 24 * 365
for bits in [40, 56, 64, 80, 128, 256]:
    seconds = 2**bits / 2 / speed                  # on average, half of them
    if seconds < 120:
        print(f"{bits:>4} bits: {seconds:.1f} seconds")
    elif seconds < 2 * year:
        print(f"{bits:>4} bits: {seconds / 86400:.1f} days")
    else:
        print(f"{bits:>4} bits: {seconds / year:.1e} years")
```

The universe is about 1.4e10 years old. With 128 bits, this machine would need hundreds of millions of times longer. And a machine that is a thousand times faster saves only ten bits.

```sketch w=600 h=200 alt="A scale of bits. 40: a second. 56: broken in public in 1998. 80: too few today. 128: enough. 256: enough even with a quantum computer."
line(20,90,580,90,{sw:2.6}); [[40,'seconds','mut'],[56,'broken\nin 1998','mut'],[80,'no longer\nenough','mut'],[112,'being\nretired','own'],[128,'enough','ok'],[256,'a wide\nmargin','ok']].forEach(([b,t,c],i)=>{const x=50+i*98; dot(x,90,c,16); text(x,72,String(b),{size:22,anchor:'middle'}); text(x,120,t,{size:17,anchor:'middle',c})}); text(20,186,'bits of strength',{size:18,c:'soft'})
```

::: hand Quick estimates in your head
2 to the power 10 is about a thousand. So 20 is a million, 30 a thousand million. What is 2 to the power 43, roughly? How many bits do you need for one key per person on Earth?
---
43 = 40 + 3: a million million times 8, so about **8 million million**. For 8 thousand million people: 2 to the power 33. This small trick lets you judge almost every claim about "strong encryption" within seconds.
:::

## Bits are not all equal

"256 bits" means different things for different tools, because clever attacks exist that are faster than trying everything.

| Tool | Size | Strength against normal computers |
|---|---|---|
| AES | 128 bits | 128 |
| SHA-256, finding two equal | 256 bits | 128 ([birthdays](@hashes)) |
| Elliptic curves | 256 bits | about 128 |
| RSA | 3072 bits | about 128 |
| RSA | 2048 bits | about 112 |

For AES, the best known attacks are practically trying all keys. RSA can be attacked by [factoring](@rsa-pitfalls), which is far quicker, so its numbers have to be much longer. The values come from the American standards office ([NIST SP 800-57](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final)).

A large quantum computer would change this table. It would hurt the last three rows badly, and the first one hardly at all. [Later](@quantum).

::: trap The key is not the weakest point
Nobody attacks 128 bits. They steal the key from the disk, guess the password it was made from, or ask politely by mail. If a product advertises "military-grade 256-bit encryption", ask where the key is kept.
:::

::: exercise Is 64 bits enough for a lock?
A bicycle lock has 4 wheels with 10 numbers. A thief tries one per second. How long? How many wheels would make it 10 years?
---
```python run
print(10**4 / 3600, "hours at most")
wheels = 1
while 10**wheels / 2 < 10 * 365 * 24 * 3600:
    wheels += 1
print(wheels, "wheels")
```
Nine wheels, on paper. In reality, the thief brings a cutter. The same is true for keys: from some point on, more bits do not help, because the attack goes elsewhere.
:::

::: quiz Computers become a thousand times faster. How many bits do you have to add to be as safe as before?
- [x] 10
- [ ] 1000
- [ ] Twice as many as before
---
2 to the power 10 is 1024. The defender pays for ten bits, and the attacker pays a thousandfold. Few things in life are so unfair in favour of the defender.
:::

::: recap
- Each bit doubles the attacker's work.
- 128 bits of strength are enough against trying.
- Compare strength, not length.
- Keys are stolen, not guessed.
:::
