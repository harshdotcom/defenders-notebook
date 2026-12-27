---
title: From one block to a whole message
lead: AES protects 16 bytes. How you string the blocks together decides whether the message is hidden, or stands there in outline.
---
## The obvious way is wrong

Cut the message into blocks and encrypt each one with the same key. This is called **ECB**, electronic codebook. What can go wrong?

::: predict Here is a picture made of letters, encrypted block by block. What will you see?
```python run type pkg unsafe
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

picture = ["..............", "..##......##..", "..##......##..", "..............",
           "..#........#..", "...##....##...", ".....####.....", ".............."]
key = bytes(range(16))
ecb = Cipher(algorithms.AES(key), modes.ECB()).encryptor()

names = {}
for row in picture:
    out = ""
    for dot in row:
        block = ecb.update(dot.encode() * 16)           # each dot is one block of 16 bytes
        out += names.setdefault(block, "ox"[len(names) % 2])
    print(out)
```
---
A smile. Each block is perfectly encrypted, and yet equal blocks stay equal. The picture is not hidden, only repainted.
:::

It is the [shifted alphabet](@caesar) again, with a bigger alphabet. Which pattern is left? Repetition.

::: idea Never use ECB for data
If you see `ECB` in a program, somebody has a problem.
:::

## Make every block different: counter mode

Remember the stream cipher. A block cipher can be turned into one: encrypt 0, 1, 2, 3 and so on, together with a nonce, and use the results as a pad. This is **CTR**, counter mode.

```sketch w=600 h=190 alt="Counter mode: nonce plus 0, 1, 2 each go through AES. The results are XORed with the message blocks."
[0,1,2].forEach(i=>{const x=20+i*196; box(x,8,120,34,'nonce, '+i,{c:'ref',fill:'ref',tc:'ink',size:17}); arrow([x+60,44],[x+60,62]); box(x+20,64,80,36,'AES',{c:'own',fill:'own',tc:'ink'}); arrow([x+60,102],[x+60,120]); text(x+72,118,'xor',{size:16,c:'soft'}); box(x,122,120,34,'block '+(i+1),{c:'heap',fill:'heap',tc:'ink',size:17})}); text(20,182,'the same picture never looks the same twice',{size:18,c:'soft'})
```

```python run pkg toy
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

def ctr(key, nonce, data):
    aes = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    out = b""
    for i in range(0, len(data), 16):
        pad = aes.update(nonce + (i // 16).to_bytes(4, "big"))
        out += bytes(x ^ y for x, y in zip(data[i:i + 16], pad))
    return out

key, nonce = bytes(range(16)), bytes(12)
hidden = ctr(key, nonce, b"tea" * 11)
print(hidden.hex())
print(ctr(key, nonce, hidden))
library = Cipher(algorithms.AES(key), modes.CTR(nonce + bytes(4))).encryptor()
assert library.update(b"tea" * 11) == hidden
```

Our version and the library agree. Notice that the message does not need to fill the last block. The pad is simply cut off.

## An older way: chaining

**CBC** mixes each block with the encrypted block before it. Two equal blocks then look different, because what came before them is different. The first block is mixed with a random start value, the **IV**.

It hides patterns well, and for many years it was the usual choice. Its trouble is the last block, which has to be filled up, and what a server says when the filling is wrong.

::: trap An answer that says too much
If a server answers "the padding was wrong" in one case and "the message was wrong" in another, an attacker can change a byte, ask, change it again, and read the whole message this way without the key. It is called a **padding oracle**. The cure is not a better error message. The cure is a **seal** that is checked before anything else. That is [authenticated encryption](@aead).
:::

## What all modes have in common

| | Pattern visible? | Needs | Changes noticed? |
|---|---|---|---|
| ECB | **yes** | nothing | no |
| CBC | no | a random IV | **no** |
| CTR | no | a nonce that never repeats | **no** |
| GCM | no | a nonce that never repeats | yes |

Look at the last column. The first three hide, but they do not protect against changes. GCM is counter mode with a built-in seal.

::: exercise The same nonce twice
Use `ctr` from above on `attack at dawn` and `retire at once` with the same key and nonce, and XOR the two results. What do you get?
---
```python run
def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))
print(xor(b"attack at dawn", b"retire at once"))
```
Exactly this: the XOR of the two messages, with no trace of AES. Where both have the same letter in the same place, there is a zero byte. All the strength of the cipher is gone, because of one repeated number.
:::

::: quiz AES has never been broken. Why was the smile visible?
- [ ] The key was too short
- [x] The same block always gives the same result under the same key
- [ ] The picture was too small
---
A strong part used in a weak way. This sentence describes most real failures of cryptography.
:::

::: recap
- ECB leaves patterns. Never use it for data.
- CTR turns a block cipher into a stream cipher. The nonce must never repeat.
- Hiding is not sealing. Choose a mode that does both.
:::
