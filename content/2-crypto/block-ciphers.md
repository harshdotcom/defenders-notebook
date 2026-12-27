---
title: Block ciphers, mixing in rounds
lead: Take a block of bits, stir it with the key, and repeat. A weak stir done many times becomes a strong one.
---
## Confusion and diffusion

A **block cipher** turns a block of fixed size, for example 16 bytes, into another block of the same size. The key decides how. Whoever has the key can go back.

In 1949, Claude Shannon named the two things a good cipher needs:

- **Confusion:** the relation between key and output is as tangled as possible. Tool: replace small pieces by a table.
- **Diffusion:** each input bit reaches every output bit. Tool: mix and swap places.

Neither is enough alone. Do both, add the key, and do it again. One such turn is a **round**.

## A trick that can always be undone

How do you build something complicated that can still be reversed? Horst Feistel had a beautiful idea around 1970. Split the block into two halves. Change one half with **any** function of the other half. Swap. Repeat.

```sketch w=600 h=210 alt="Left and right halves. The right half and a key go into a function F. The result is XORed onto the left half. Then the halves swap."
box(30,14,130,42,'left',{c:'ref',fill:'ref',tc:'ink'}); box(330,14,130,42,'right',{c:'heap',fill:'heap',tc:'ink'}); box(206,82,84,46,'F',{c:'own',fill:'own',tc:'ink',size:24}); arrow([392,60],[294,102]); arrow([202,106],[116,106],{label:'xor'}); line(95,60,95,96); dot(95,106,'ink',14); text(196,74,'+ round key',{size:17,c:'own'}); arrow([95,118],[380,170],{bend:.05}); arrow([400,60],[115,170],{bend:-.32,c:'heap'}); text(24,198,'new left',{size:18,c:'soft'}); text(360,198,'new right',{size:18,c:'soft'})
```

To go back, do the same steps in the opposite order. Because XOR undoes itself, `F` itself never has to be reversible. It can be as messy as you like.

```python run type toy
def f(half, key):                                   # any messy function will do
    x = (half * 31 + key) & 0xff
    return ((x << 3) | (x >> 5)) & 0xff ^ (x * x >> 4 & 0xff)

def encrypt(block, keys):
    left, right = block >> 8, block & 0xff
    for k in keys:
        left, right = right, left ^ f(right, k)
    return right << 8 | left                        # swap once more at the end

def decrypt(block, keys):
    return encrypt(block, keys[::-1])               # the same machine, keys backwards

keys = [0x3a, 0x91, 0x5c, 0xe7, 0x08, 0xbd]
hidden = encrypt(0x7465, keys)
print(hex(hidden), hex(decrypt(hidden, keys)))
assert all(decrypt(encrypt(b, keys), keys) == b for b in range(65536))
```

The last line tries all 65,536 blocks. Every one comes back.

::: hand One round on paper
Use 4-bit halves, and let F(half, key) = half + key, without the overflow (mod 16). Left = 0101, right = 0011, key = 0110. What are the new halves?
---
F = 3 + 6 = 9 = 1001. New right = 0101 ^ 1001 = **1100**. New left = old right = **0011**. To go back: F(0011, 0110) is again 1001, and 1100 ^ 1001 = 0101. There is the old left.
:::

Feistel's idea was the heart of **DES**, the American standard from 1977. Its weakness was not the idea but the key: 56 bits. In 1998 a machine built for under 250,000 dollars found a key in less than three days. ([EFF](https://www.eff.org/press/releases/eff-des-cracker-machine-brings-honesty-crypto-debate))

## AES, today's workhorse

In 2001, after an open competition with candidates from all over the world, **AES** became the standard. It works on 16 bytes, seen as a square of 4 by 4. Each round does four things:

1. **Replace** each byte using a fixed table. (Confusion.)
2. **Shift** the rows sideways. (Diffusion.)
3. **Mix** each column. (Diffusion.)
4. **XOR** with a round key.

Ten rounds for a 128-bit key, fourteen for 256 bits. Most processors have special instructions for it, and so it is extremely fast.

```python run type pkg
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

key = bytes.fromhex("000102030405060708090a0b0c0d0e0f")
block = bytes.fromhex("00112233445566778899aabbccddeeff")
machine = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
print(machine.update(block).hex())
```

This is the example from the standard, [FIPS 197](https://csrc.nist.gov/pubs/fips/197/final), and its answer is `69c4e0d86a7b0430d8cdb78070b4c55a`.

Now one bit:

```python run pkg
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

machine = Cipher(algorithms.AES(bytes(16)), modes.ECB()).encryptor()
a = machine.update(bytes(16))
b = machine.update(bytes(15) + b"\x01")
print(a.hex())
print(b.hex())
print(sum(bin(x ^ y).count("1") for x, y in zip(a, b)), "of 128 bits differ")
```

After more than twenty years of public attacks, nobody knows a practical way to break AES itself. What does break is how people **use** it. That is the next lesson.

::: quiz Why does a Feistel cipher work even if F cannot be reversed?
- [ ] F is never used
- [x] For decryption you compute F again in the same direction, and XOR removes it
- [ ] The key reverses it
---
The half that goes into F is still there, unchanged, on the other side. So you can compute the same value again.
:::

::: recap
- Replace, mix, add the key, repeat.
- Feistel: change one half with a function of the other, then swap.
- AES: 16-byte blocks, 10 to 14 rounds, chosen in the open.
:::
