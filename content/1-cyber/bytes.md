---
title: Bits, bytes and lookalikes
lead: To a computer, everything is numbers. Many attacks begin where two programs read the same numbers in two different ways.
---
## Everything is numbers

A **bit** is a 0 or a 1. Eight bits are a **byte**, a number from 0 to 255. A letter is a number that everyone agreed on.

```python run type
word = "tea"
for letter in word:
    n = ord(letter)
    print(letter, n, format(n, "08b"), format(n, "02x"))
```

The third column is **binary**. The last one is **hexadecimal**: base 16, with the digits 0 to 9 and a to f. One hex digit is exactly four bits, so two of them are one byte. That is the only reason why security people love it: `74` is shorter than `01110100`.

::: hand Read some hex
What is `0x2f` as a normal number? And how do you write 200 in hex?
---
`2f` is 2 sixteens and 15 ones: 2 × 16 + 15 = **47**. And 200 = 12 × 16 + 8, so it is **c8**, because c stands for 12.
```python run
print(0x2f, hex(200))
```
:::

## Encoding is not encryption

::: predict Is this message secret?
```python run
import base64
hidden = base64.b64encode(b"the safe code is 4417")
print(hidden)
print(base64.b64decode(hidden))
```
---
Not at all. **Base64** is only another way of writing bytes, using 64 harmless characters. There is no key, so anyone can turn it back. If you find "secret" data that ends in `=`, try this first.
:::

```sketch w=600 h=175 alt="Encoding needs no key and anyone can undo it. Encryption needs a key. Hashing cannot be undone."
[['encoding','no key,\nanyone can undo it','heap'],['encryption','only the key\ncan undo it','own'],['hashing','nobody\ncan undo it','ok']].forEach(([a,b,c],i)=>{box(10+i*198,20,182,50,a,{c,fill:c,tc:'ink',size:22}); text(101+i*198,104,b,{size:19,anchor:'middle',c:'soft'})}); text(12,164,'three different jobs that are often mixed up',{size:18,c:'dim'})
```

## Two letters that look the same

Unicode gives a number to every letter of nearly every script. Some letters look alike.

```python run type
real = "paypal"
fake = "p\u0430ypal"          # the second letter is Cyrillic
print(real, fake, real == fake)
print([hex(ord(c)) for c in fake])
```

On the screen you see no difference. For the computer they are different names, and so a stranger can own the second one. Browsers warn about many such web addresses today, but not every program does.

## Two programs, two meanings

::: predict The guard checks the name. Is it safe?
```python run unsafe
import unicodedata

def guard(name):
    return "admin" not in name.lower()

def save(name):
    return unicodedata.normalize("NFKC", name)     # tidy up unusual letters

wish = "\uff41dmin"                                 # a wide letter a
print("guard lets it pass:", guard(wish))
print("saved as:", save(wish))
```
---
The guard looked at one text, and the program stored another. Whenever the check and the use see **different forms** of the data, there is a gap between them.
:::

::: idea First tidy, then check, then use
Bring the input into one agreed form. Check **that** form. Use exactly what you checked.
:::

The same mistake has many costumes: a file name that is decoded twice, a web address read differently by a filter and by a browser, a number that is "1" for one program and "1.0" for another.

::: exercise Fix the guard
Change the program so that the wide letter does not help.
---
```python run
import unicodedata

def tidy(name):
    return unicodedata.normalize("NFKC", name).lower().strip()

def register(wish):
    name = tidy(wish)
    if name == "admin" or not name.isascii() or not name.isalnum():
        return "refused"
    return f"welcome, {name}"

for wish in ["\uff41dmin", "  Admin", "asha", "p\u0430ypal"]:
    print(register(wish))
```
It tidies once, checks an allowed list (plain letters and digits), and uses the tidy name. Refusing all other scripts is fine for a login name. For a person's real name it would be rude and wrong, so keep the two apart.
:::

::: quiz Which of these protects a password in a file?
- [ ] Base64
- [ ] Hexadecimal
- [x] Neither. Both are just other ways to write it
---
How to store passwords properly comes in [Passwords](@passwords).
:::

::: recap
- A byte is a number from 0 to 255, or two hex digits.
- Encoding has no key and hides nothing.
- Letters can look the same and be different.
- Tidy, check, use, in that order and on the same data.
:::
