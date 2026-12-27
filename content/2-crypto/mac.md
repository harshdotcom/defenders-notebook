---
title: Seals, proof that nothing was changed
lead: A hash shows that data changed. A hash with a key shows that somebody without the key changed it. That small difference is a whole lesson.
---
## A hash alone is not enough

Asha sends a message and its hash. Mallory changes the message, and simply computes a new hash. Both fit together again. Everybody can compute a hash, and that includes Mallory.

So mix in a **key** that only Asha and Ravi know. The result is a **message authentication code**, a MAC. We call it a seal.

::: predict First idea: hash(key + message). Where is the problem?
---
SHA-256 works through its input piece by piece, and its result is simply its inner state at the end. Whoever sees the result can **continue** from there, and add something to the end of the message, without knowing the key. This is called a **length extension attack**, and real services have fallen for it.
:::

## HMAC: two layers

**HMAC** wraps the hash twice. The outer hash hides the inner state, so nobody can continue it.

```sketch w=600 h=180 alt="HMAC: the key and an inner mask with the message go into the first hash. The key and an outer mask with that result go into the second hash."
box(10,20,120,40,'key, mask 1',{c:'own',fill:'own',tc:'ink',size:17}); box(134,20,130,40,'message',{c:'heap',fill:'heap',tc:'ink',size:17}); arrow([268,40],[316,40],{label:'hash'}); box(320,20,120,40,'inner',{c:'soft',tc:'ink'}); box(190,104,126,40,'key, mask 2',{c:'own',fill:'own',tc:'ink',size:17}); box(320,104,120,40,'inner',{c:'soft',tc:'ink'}); arrow([380,64],[380,100]); arrow([444,124],[492,124],{label:'hash'}); box(496,104,92,40,'seal',{c:'ok',fill:'ok',tc:'ink'})
```

It is so simple that you can write it yourself and compare with the library:

```python run type
import hashlib, hmac

def my_hmac(key, message):
    if len(key) > 64:
        key = hashlib.sha256(key).digest()
    key = key.ljust(64, b"\0")                                  # fill up to one block
    inner = hashlib.sha256(bytes(k ^ 0x36 for k in key) + message).digest()
    return hashlib.sha256(bytes(k ^ 0x5c for k in key) + inner).hexdigest()

mine = my_hmac(b"Jefe", b"what do ya want for nothing?")
print(mine)
print(mine == hmac.new(b"Jefe", b"what do ya want for nothing?", "sha256").hexdigest())
```

"Jefe" and his question are a test example from the standard, [RFC 4231](https://www.rfc-editor.org/rfc/rfc4231).

## Compare without gossip

How do you check a seal? Not with `==`. An ordinary comparison stops at the first wrong byte. So it takes a tiny bit longer when the first byte is right. Whoever measures very precisely can guess the seal **byte by byte**.

::: predict How many tries does it take to guess 4 bytes, with and without this leak?
```python run
print("without the leak:", 256**4)
print("with the leak:   ", 256 * 4)
```
---
Four thousand million against about a thousand. The time was a second channel that nobody thought of. Such leaks through time, power or sound are called **side channels**.
:::

```python run type
import hmac

def steps_naive(a, b):                  # counts instead of measuring time
    steps = 0
    for x, y in zip(a, b):
        steps += 1
        if x != y:
            break
    return steps

seal = b"\x9f\x1c\x55\xe2"
for guess in [b"\x00\x00\x00\x00", b"\x9f\x00\x00\x00", b"\x9f\x1c\x00\x00"]:
    print(guess.hex(), "naive steps:", steps_naive(guess, seal), " safe:", hmac.compare_digest(guess, seal))
```

`hmac.compare_digest` always looks at everything and says only yes or no.

## Yesterday's message

::: exercise The order comes twice
Mallory cannot change the sealed message "send 5 kilos of tea". But Mallory can send the same message, with the same seal, again tomorrow. Protect the shop.
---
Put something fresh into the message **before** sealing, such as a counter.
```python run
import hmac
key = b"shared by Asha and Ravi"
last_seen = 0

def seal(number, text):
    body = f"{number}:{text}".encode()
    return body, hmac.digest(key, body, "sha256")

def receive(body, tag):
    global last_seen
    if not hmac.compare_digest(tag, hmac.digest(key, body, "sha256")):
        return "broken seal"
    number, text = body.decode().split(":", 1)
    if int(number) <= last_seen:
        return "seen before, ignored"
    last_seen = int(number)
    return "accepted: " + text

letter = seal(1, "send 5 kilos of tea")
print(receive(*letter))
print(receive(*letter))
print(receive(*seal(2, "thank you")))
```
Check the seal **first**. Until then, the number is only something a stranger wrote.
:::

::: note A seal is not a signature
Both sides have the same key. So Ravi could have made the seal himself, and he cannot prove to a third person that it was Asha. For that you need [signatures](@signatures).
:::

::: quiz Why does HMAC hash twice?
- [ ] Twice is always safer
- [x] The outer hash hides the inner state, so nobody can extend the message
- [ ] To make it slower
---
You saw with the [shifted alphabet](@caesar) that twice is not always better. Here it closes one particular hole.
:::

::: recap
- A hash can be recomputed by anyone. A seal needs the key.
- HMAC: a hash inside a hash, with the key in both.
- Compare in constant time.
- Add a counter or a time against repeats.
:::
