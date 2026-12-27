---
title: Stream ciphers, a pad from a small key
lead: The one-time pad needs a key as long as the message. So let a machine stretch a short key into a long pad that nobody can tell from chance.
---
## Stretch the key

A **stream cipher** is a generator. A short key goes in, an endless stream of bytes comes out. XOR the message with the stream, and you are done.

```sketch w=600 h=175 alt="Key, number and counter go into a generator. Out comes a long stream, which is XORed with the message."
box(10,16,130,40,'key, 32 bytes',{c:'own',fill:'own',tc:'ink',size:18}); box(10,64,130,40,'nonce',{c:'ref',fill:'ref',tc:'ink',size:18}); box(10,112,130,40,'0, 1, 2, ...',{c:'soft',tc:'ink',size:18}); [36,84,132].forEach(y=>arrow([144,y],[196,84])); box(200,54,120,60,'generator',{c:'soft',tc:'ink'}); arrow([324,84],[360,84]); cells(364,68,['9f','02','c7','5a','e1','...'],{cw:38,c:'ok',size:15}); text(364,134,'as long as you need',{size:18,c:'soft'})
```

The **nonce** is a "number used once". It is not secret. It makes sure that the same key gives a different stream for each message.

::: idea The one deadly mistake
Same key and same nonce means the same stream, and that is the [pad used twice](@one-time-pad).
:::

## Inside a real one: ChaCha20

ChaCha20 protects a large part of the world's phone traffic. It was designed by Daniel J. Bernstein and is described in [RFC 8439](https://www.rfc-editor.org/rfc/rfc8439). It uses only three operations: **add**, **XOR** and **rotate**.

This small step mixes four numbers. Everything else is repetition.

```python run type
def rotate(x, n):
    return ((x << n) | (x >> (32 - n))) & 0xffffffff

def quarter(a, b, c, d):
    a = (a + b) & 0xffffffff; d = rotate(d ^ a, 16)
    c = (c + d) & 0xffffffff; b = rotate(b ^ c, 12)
    a = (a + b) & 0xffffffff; d = rotate(d ^ a, 8)
    c = (c + d) & 0xffffffff; b = rotate(b ^ c, 7)
    return a, b, c, d

print([hex(x) for x in quarter(0x11111111, 0x01020304, 0x9b8d6f43, 0x01234567)])
```

The standard gives this very example. Its answer is `ea2a92f4 cb1cf8ce 4581472e 5881c4bb`. We match, so our step is right.

`& 0xffffffff` keeps only 32 bits. `rotate` pushes bits out on the left and brings them back in on the right, so nothing is lost.

## The whole cipher

Put 16 numbers into a 4 by 4 square: four fixed words, eight words of key, one counter, three words of nonce. Mix the columns, then the diagonals, ten times over. At the end add the square you started with.

```python run toy
import struct

def rotate(x, n):
    return ((x << n) | (x >> (32 - n))) & 0xffffffff

def quarter(s, a, b, c, d):
    s[a] = (s[a] + s[b]) & 0xffffffff; s[d] = rotate(s[d] ^ s[a], 16)
    s[c] = (s[c] + s[d]) & 0xffffffff; s[b] = rotate(s[b] ^ s[c], 12)
    s[a] = (s[a] + s[b]) & 0xffffffff; s[d] = rotate(s[d] ^ s[a], 8)
    s[c] = (s[c] + s[d]) & 0xffffffff; s[b] = rotate(s[b] ^ s[c], 7)

def block(key, counter, nonce):
    start = list(struct.unpack("<16I", b"expand 32-byte k" + key + struct.pack("<I", counter) + nonce))
    s = start[:]
    for _ in range(10):
        quarter(s, 0, 4, 8, 12); quarter(s, 1, 5, 9, 13); quarter(s, 2, 6, 10, 14); quarter(s, 3, 7, 11, 15)
        quarter(s, 0, 5, 10, 15); quarter(s, 1, 6, 11, 12); quarter(s, 2, 7, 8, 13); quarter(s, 3, 4, 9, 14)
    return struct.pack("<16I", *[(x + y) & 0xffffffff for x, y in zip(s, start)])

def chacha20(key, nonce, data, counter=1):
    out = b""
    for i in range(0, len(data), 64):
        stream = block(key, counter + i // 64, nonce)
        out += bytes(x ^ y for x, y in zip(data[i:i + 64], stream))
    return out

key, nonce = bytes(range(32)), bytes.fromhex("000000000000004a00000000")
text = b"Ladies and Gentlemen of the class of '99: If I could offer you only one tip for the future, sunscreen would be it."
hidden = chacha20(key, nonce, text)
assert hidden.hex().startswith("6e2e359a2568f98041ba0728dd0d6981")       # from RFC 8439, section 2.4.2
print(chacha20(key, nonce, hidden).decode())
```

You have just written a cipher that real browsers use, in thirty lines. (Do not use this copy for real data: it has no seal, and it is slow.)

## One bit changes everything

::: predict We change one single bit of the key. How many of the 512 output bits change?
```python run
import struct

def rotate(x, n):
    return ((x << n) | (x >> (32 - n))) & 0xffffffff

def quarter(s, a, b, c, d):
    for x, y, z, n in [(a, b, d, 16), (c, d, b, 12), (a, b, d, 8), (c, d, b, 7)]:
        s[x] = (s[x] + s[y]) & 0xffffffff
        s[z] = rotate(s[z] ^ s[x], n)

def block(key, rounds):
    start = list(struct.unpack("<16I", b"expand 32-byte k" + key + bytes(16)))
    s = start[:]
    for r in range(rounds):
        for i in range(4):
            quarter(s, i, 4 + (i + r % 2) % 4, 8 + (i + 2 * (r % 2)) % 4, 12 + (i + 3 * (r % 2)) % 4)
    return b"".join(struct.pack("<I", (x + y) & 0xffffffff) for x, y in zip(s, start))

one, two = bytes(32), b"\x01" + bytes(31)
for rounds in [1, 2, 3, 4, 20]:
    changed = sum(bin(x ^ y).count("1") for x, y in zip(block(one, rounds), block(two, rounds)))
    print(f"rounds {rounds:>2}: {changed} of 512 bits changed")
```
---
About half, and that is the ideal: half is what pure chance would give. After one round you still see a trace of the change. After four it has spread everywhere. The other sixteen rounds are a safety margin against attacks that nobody has found yet.
:::

::: quiz Is the nonce secret?
- [ ] Yes, like the key
- [x] No, but it must never repeat with the same key
- [ ] Yes, for the first message
---
It usually travels openly next to the message. A simple counter is fine, as long as it never jumps back, for example after a restart.
:::

::: recap
- A stream cipher stretches a short key into a long pad.
- Key plus nonce must be unique for each message.
- ChaCha20: add, rotate, XOR, twenty rounds.
- Checking against a published example tells you that your code is right.
:::
