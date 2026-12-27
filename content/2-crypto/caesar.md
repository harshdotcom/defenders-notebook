---
title: The shifted alphabet
lead: The oldest cipher in the book, broken in 26 tries. It is small enough to show you how every attack on every cipher begins.
---
## Move each letter

Write the alphabet. Move each letter three places. A becomes D, B becomes E, and at the end you start again from the beginning. Julius Caesar is said to have used it.

::: hand Encrypt with a pencil
Encrypt CHAI with a shift of 3. Then decrypt WHD, also with 3.
---
C → F, H → K, A → D, I → L: **FKDL**. Backwards: W → T, H → E, D → A: **TEA**.
:::

Give each letter a number, A = 0 to Z = 25. Then encrypting is **adding**. "Start again from the beginning" is the remainder after dividing by 26, which Python writes as `% 26`.

```python run type toy
def shift(text, key):
    out = ""
    for letter in text:
        if letter.isalpha():
            out += chr((ord(letter) - ord("A") + key) % 26 + ord("A"))
        else:
            out += letter
    return out

secret = shift("MEET ME AT THE TEA SHOP", 3)
print(secret)
print(shift(secret, -3))
```

Here the **algorithm** is "shift the alphabet", and the **key** is the number 3.

## Break it, first way: try everything

There are only 26 keys.

::: predict Which line is the answer, and how do you know?
```python run
def shift(text, key):
    return "".join(chr((ord(c) - 65 + key) % 26 + 65) if c.isalpha() else c for c in text)

for key in range(10):
    print(key, shift("ZNK YGLK IUJK OY LUAX", -key))
```
---
Key 6: "THE SAFE CODE IS FOUR". You knew it at once, because it is the only line that makes sense. Trying all keys is called **brute force**. It always works in principle. The only defence is to have so many keys that nobody can finish. How many is that? See [the lesson on key size](@key-size).
:::

## Break it, second way: count

The second attack is more clever, and it does not care how many keys there are. In English text, E is the most common letter. If the most common letter in the ciphertext is H, then E probably became H, and the shift is 3.

```python run type
from collections import Counter

secret = "WKH VHFUHW UHFLSH IRU WKH EHVW WHD LV VLPSOH IUHVK ZDWHU DQG SDWLHQFH"
counts = Counter(c for c in secret if c.isalpha())
print(counts.most_common(4))

top = counts.most_common(1)[0][0]
key = (ord(top) - ord("E")) % 26
print("probable key:", key)
print("".join(chr((ord(c) - 65 - key) % 26 + 65) if c.isalpha() else c for c in secret))
```

```sketch w=600 h=210 alt="Bars for how often letters appear in English: E highest, then T, A, O. The same shape appears in the ciphertext, moved three letters."
const f=[8,1.5,3,4,12.5,2,2,6,7,.3,.8,4,2.5]; text(14,24,'plain',{size:18,c:'soft'}); f.forEach((v,i)=>{shape('rectangle',[74+i*18,90-v*5,14,v*5],{c:i===4?'own':'soft',fill:i===4?'own':'soft'}); text(81+i*18,108,'ABCDEFGHIJKLM'[i],{size:13,anchor:'middle',c:'soft'})}); text(14,130,'secret',{size:18,c:'soft'}); f.forEach((v,i)=>{shape('rectangle',[74+(i+3)*18,192-v*5,14,v*5],{c:i===4?'mut':'soft',fill:i===4?'mut':'soft'}); text(81+(i+3)*18,206,'DEFGHIJKLMNOP'[i],{size:13,anchor:'middle',c:'soft'})}); text(400,80,'the same hills,\nmoved to the right',{size:19})
```

::: idea The seed of all code breaking
The cipher hid the letters, but not their **pattern**. A good cipher must leave no pattern at all. Its output must look like pure chance.
:::

Hold on to that sentence. For every cipher in this part we will ask: which pattern is left?

::: exercise Two shifts
Somebody encrypts with 5 and then again with 11, "to be twice as safe". How many keys does an attacker have to try now?
---
Still 26. Shifting by 5 and by 11 is the same as shifting by 16.
```python run
def shift(text, key):
    return "".join(chr((ord(c) - 65 + key) % 26 + 65) for c in text)
print(shift(shift("TEA", 5), 11), shift("TEA", 16))
```
Doing a weak thing twice is not automatically stronger. That surprises people again and again.
:::

::: quiz Why does counting letters break the shifted alphabet?
- [ ] There are only 26 keys
- [x] Each letter always becomes the same other letter, so common letters stay common
- [ ] E is a vowel
---
So a cipher that gives E a different replacement each time should be harder. That is the next lesson.
:::

::: recap
- Letters are numbers, and encrypting is adding.
- Brute force: try every key. Statistics: use the pattern that is left.
- Two weak steps can add up to one weak step.
:::
