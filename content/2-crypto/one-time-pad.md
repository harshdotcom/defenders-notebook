---
title: The perfect cipher and its price
lead: There is one cipher that nobody will ever break, not with any computer. Using it twice destroys it completely.
---
## A tool called XOR

From here on we work with bits. **XOR** compares two bits: the same gives 0, different gives 1. In Python it is `^`.

| a | b | a ^ b |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

It has a wonderful property: do it twice, and you are back.

::: hand Try it
Message `0110`, key `1100`. XOR them bit by bit. Then XOR the result with the key again.
---
0110 ^ 1100 = **1010**. And 1010 ^ 1100 = **0110**, the message. The same step encrypts and decrypts.
:::

## The one-time pad

Take a key that is as long as the message, made of pure chance, and XOR them.

```python run type vary toy
import secrets

def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

message = b"tea at five"
pad = secrets.token_bytes(len(message))
hidden = xor(message, pad)
print("hidden:", hidden.hex())
print("back:  ", xor(hidden, pad))
```

Why is this perfect? Because **every** message of the same length is equally possible. For any text you like, there is a pad that leads to it.

```python run
def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

hidden = bytes.fromhex("9b1c55e2077f3a90d4c811")
for guess in [b"tea at five", b"run at once", b"sell it all"]:
    pad = xor(hidden, guess)
    print(guess, "is right if the pad is", pad.hex())
```

An attacker with unlimited time finds all three, and a billion others, and no reason to prefer one. Claude Shannon proved this in the 1940s. Nothing is left but the length.

## The price

The pad must be

1. truly random,
2. as long as everything you will ever send,
3. known to both sides, and to nobody else,
4. **never used twice**.

If you can send a pad of that length safely, you could have sent the message instead. So it is perfect and hardly ever practical.

## What happens when you use it twice

```sketch w=600 h=165 alt="Two messages hidden with the same pad. XOR the two hidden texts, and the pad cancels out. What remains is message one XOR message two."
box(10,14,250,40,'message 1  ^  pad',{c:'heap',fill:'heap',tc:'ink'}); box(10,72,250,40,'message 2  ^  pad',{c:'heap',fill:'heap',tc:'ink'}); arrow([266,34],[330,56]); arrow([266,92],[330,70]); box(334,40,250,46,'message 1  ^  message 2',{c:'mut',fill:'mut',tc:'ink'}); text(12,150,'the pad cancels itself: pad ^ pad = 0',{size:19,c:'soft'})
```

::: predict Two messages, one pad. The attacker guesses a word. What appears?
```python run type
def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

pad = bytes.fromhex("5e1190bb40d2c7186a3fe08d2219c4a7715be3")
one = xor(b"the key is under it", pad)
two = xor(b"meet me at the shop", pad)

both = xor(one, two)                     # no pad in here any more
for place in range(0, 13):
    seen = xor(both[place:], b" is under ")
    if all(chr(c).isalpha() or c == 32 for c in seen):
        print(f"if ' is under ' stands at {place}, the other text says {seen}")
```
---
At place 7 a piece of the other message appears in clear English. Now guess its next word, and you get more of the first one. So the two messages give each other away, like a crossword puzzle.
:::

This is not theory. In the 1940s, Soviet services used some pads twice, and American code breakers read parts of the traffic for years afterwards. The project was called VENONA. [[documented]] ([NSA](https://www.nsa.gov/portals/75/documents/about/cryptologic-heritage/historical-figures-publications/publications/coldwar/venona_story.pdf))

## Hidden is not protected

::: exercise Change a message you cannot read
Mallory knows that the hidden message starts with `pay 100` but does not know the pad. Can Mallory turn it into `pay 900`?
```python run
import secrets
def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))
pad = secrets.token_bytes(7)
hidden = xor(b"pay 100", pad)
```
---
Yes. XOR the hidden text with the **difference** of the two texts.
```python run
import secrets
def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

pad = secrets.token_bytes(7)
hidden = xor(b"pay 100", pad)

changed = xor(hidden, xor(b"pay 100", b"pay 900"))     # Mallory, without the pad
print(xor(changed, pad))                                # what Ravi reads
```
Perfect secrecy, and no protection against changes at all. That is why real systems always add a seal. ([Authenticated encryption](@aead))
:::

::: quiz Why does even an unlimited computer not break a one-time pad?
- [ ] There are too many pads to try
- [x] It can try them all, but every possible message appears, and nothing says which one is right
- [ ] The pad is encrypted
---
With other ciphers, only one key gives sense. Here all of them do.
:::

::: recap
- XOR twice brings you back.
- A random pad, as long as the message and used once, is unbreakable.
- Used twice, the pad cancels out.
- Secrecy alone does not stop changes.
:::
