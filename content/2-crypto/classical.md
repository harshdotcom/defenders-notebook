---
title: More keys, and why they were not enough
lead: Mixed alphabets have more keys than there are drops in the sea. They were still broken with paper and patience, because a big number of keys is not the same as safety.
---
## A mixed alphabet

Replace each letter with another one, in any order you like. How many such alphabets are there? 26 choices for A, 25 for B, and so on.

```python run
import math
print(f"{math.factorial(26):,}")
print(f"about 2 to the power {math.log2(math.factorial(26)):.0f}")
```

Nobody can try them all. And nobody needs to. E is still the most common letter, whatever its new name. T, A, O follow. Short words give away more: a single letter is A or I, and three letters after which another word follows are often THE.

::: hand Solve a small one
Each letter stands for another one.
`AV AVF AVLP AV OJAADJ KSDD`

It is very short. What can you say even without solving it?
---
The first word is a word of two letters, and it comes again later. The same two letters, `AV`, also begin the second and the third word. There are double letters, `AA` and `DD`. English has only a few very common words of two letters: TO, OF, IN, IT. Try TO, and you are well on your way. (It says: TO TOP TOWN TO SETTLE BILL.) A cipher that keeps word lengths and repeats leaks a lot, even before you count anything.
:::

::: idea Many keys are necessary, not sufficient
A cipher with few keys is weak. A cipher with many keys **may** be weak too.
:::

## Changing the shift with every letter

In the 16th century came a better idea. Use a **word** as the key. The first letter is shifted by the first key letter, the second by the second, and so on, again and again. This is known as the **Vigenère cipher**, and for a long time it was called unbreakable.

```python run type toy
def vigenere(text, key, sign=1):
    out = ""
    for i, letter in enumerate(text):
        k = ord(key[i % len(key)]) - 65
        out += chr((ord(letter) - 65 + sign * k) % 26 + 65)
    return out

secret = vigenere("TEATEATEA", "CHAI")
print(secret)
print(vigenere(secret, "CHAI", -1))
```

Look: `TEA` was encrypted three times and came out three different ways. Counting single letters does not work any more.

## The pattern that was left

The key repeats. If the key has 4 letters, then letters 1, 5, 9, 13 ... were all shifted by the **same** amount. That is four simple shifted alphabets, woven together.

::: trace Pulling the threads apart
```python run
secret = "VLAB GHTM C"
key_length = 4
columns = [secret.replace(" ", "")[i::key_length] for i in range(key_length)]
print(columns)
```
@ 1 | One long line that looks random.
```sketch w=600 h=120 alt="Nine letters in a row in four alternating colours."
[...'VLABGHTMC'].forEach((l,i)=>cells(20+i*44,40,[l],{cw:38,c:['own','ref','mut','heap'][i%4]}))
```
@ 3 | Take every fourth letter. Each group was shifted by one and the same number.
```sketch w=600 h=150 alt="The letters sorted into four groups by colour."
[['V','G','C'],['L','H'],['A','T'],['B','M']].forEach((g,i)=>{cells(20+i*146,30,g,{cw:38,c:['own','ref','mut','heap'][i]}); text(20+i*146,96,'shift '+(i+1),{size:18,c:['own','ref','mut','heap'][i]})})
```
@ 4 | For each group, count the letters as in the last lesson. The unbreakable cipher has become four easy ones.
```sketch w=600 h=110 alt="Four groups each give one letter of the key: C, H, A, I."
[...'CHAI'].forEach((l,i)=>{cells(20+i*146,30,[l],{cw:46,h:44,c:['own','ref','mut','heap'][i],size:24})}); text(20,102,'one letter of the key from each group',{size:18,c:'soft'})
```
:::

But how do you know that the length is 4? Slide the text along itself and count how often the same letters stand above each other. When you slide by the key length, there are clearly more matches, because equal letters were shifted equally.

```python run type
def vigenere(text, key):
    return "".join(chr((ord(c) - 65 + ord(key[i % len(key)]) - 65) % 26 + 65) for i, c in enumerate(text))

text = ("WHENYOUMAKETEAFORAGUESTBEGINWITHFRESHCOLDWATERANDAWARMPOTTHELEAVESNEEDROOMTOMOVEANDT"
        "IMETOOPENDONOTHURRYTHEMASKHOWSTRONGTHEYLIKEITANDREMEMBERTHEANSWERFORNEXTTIMEGOODTEAI"
        "SNOTASECRETITISATTENTIONTHESAMEISTRUEOFMOSTTHINGSTHATPEOPLECALLSECRETSTHEREISUSUALLY"
        "SOMEBODYWHOLOOKEDCLOSELYFORALONGTIMEANDTHENTOLDUSWHATTHEYSAW")
secret = vigenere(text, "JASMIN")

for step in range(1, 13):
    same = sum(a == b for a, b in zip(secret, secret[step:]))
    print(f"{step:>3} {'#' * same}")
```

The bars at 6 and 12 stand out, and JASMIN has 6 letters. Twice the key length works as well, of course.

::: exercise Which key would survive?
The attack needs several letters that were encrypted with the same key letter. How long must a key be so that this never happens? And what else must be true of it?
---
As long as the message itself, and never used again. And its letters must be random. If the key is a sentence from a book, it has patterns of its own. If you put these three demands together, you get the only cipher that is provably unbreakable. It is next.
:::

::: quiz What broke the Vigenère cipher?
- [ ] Faster computers
- [x] The key repeats, so parts of the message share the same shift
- [ ] It had too few keys
---
It was broken with paper in the 19th century. Repetition is a pattern, and patterns are what attackers live on.
:::

::: recap
- Number of keys: necessary, not sufficient.
- Repeating a key makes a pattern.
- Take a hard problem apart into several easy ones: this is how most ciphers fall.
:::
