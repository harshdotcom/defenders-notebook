---
title: When memory runs over
lead: For fifty years, the most dangerous mistake in software has been writing one byte too many. You can watch it happen safely in a toy memory.
---
## A row of boxes

Memory is a long row of numbered boxes, one byte each. A program puts different things next to each other. If it writes too much into one, it changes its neighbour.

Python checks this for you. The languages C and C++ do not. So we build a small memory of our own and look at what would happen there.

```python run type unsafe
memory = bytearray(16)
NAME, IS_ADMIN = 0, 8          # the name has 8 boxes, the flag comes right after

def write_name(text):
    for i, letter in enumerate(text.encode()):
        memory[NAME + i] = letter          # nobody checks how long the text is

write_name("Asha")
print("name:", bytes(memory[0:8]), " admin:", memory[IS_ADMIN])
write_name("AAAAAAAA\x01")
print("name:", bytes(memory[0:8]), " admin:", memory[IS_ADMIN])
```

Nobody ever wrote to `IS_ADMIN`. The ninth byte of a name simply landed there.

```sketch w=600 h=170 alt="Eight boxes for a name are filled with A. A ninth value, 1, spills into the box for the admin flag."
text(12,24,'name, 8 boxes',{size:18,c:'soft'}); text(368,24,'admin?',{size:18,c:'soft'}); cells(12,40,['A','A','A','A','A','A','A','A'],{cw:42,c:'heap'}); cells(360,40,['1'],{cw:56,c:'mut'}); arrow([330,120],[380,82],{c:'mut',bend:.2}); text(12,140,'the ninth byte has nowhere to go, so it goes next door',{size:19,c:'mut'})
```

This is a **buffer overflow**. The next box could also hold the address where the program continues. Then a stranger's text decides what the program does next.

## Its family

| Bug | What goes wrong | Picture |
|---|---|---|
| Overflow | Writes past the end | Pouring too much into a cup |
| Over-read | Reads past the end | Reading on into somebody else's letter |
| Use after free | Uses memory that was given back | Walking into your old flat with the old key |
| Integer overflow | A number gets too big and starts again at zero | An old car's distance counter |

::: predict A size check that fails. How?
```python run unsafe
def to_16_bits(n):
    return n % 65536          # what a 16-bit number can hold

count, size = 4097, 16
needed = to_16_bits(count * size)
print("really needed:", count * size)
print("computed:     ", needed)
print("fits in 1000? ", needed <= 1000)
```
---
The product is too large for the small number type and wraps around to 16. The check then says "fits", and the copy that follows runs far over the end.
:::

::: case Heartbleed, 2014
A widely used version of the encryption library OpenSSL answered a "are you still there?" message. The sender said how long the message was, and the program believed it. By claiming a long message and sending a short one, anyone could read up to 64 kilobytes of the server's memory at a time, which could include passwords and private keys. It was an over-read, and the fix was a length check. [[documented]] ([heartbleed.com](https://heartbleed.com/), by the people who found it)
:::

::: exercise Heartbleed in a toy memory
Add the missing check to `echo`, so that it answers only with what was really sent.
```python run unsafe
memory = bytearray(b"hello" + b"PRIVATE KEY 4417")

def echo(claimed_length):
    return bytes(memory[0:claimed_length])

print(echo(5))
print(echo(21))
```
---
```python run
memory = bytearray(b"hello" + b"PRIVATE KEY 4417")
real_length = 5

def echo(claimed_length):
    if claimed_length > real_length:
        raise ValueError("claimed more than was sent")
    return bytes(memory[0:claimed_length])

print(echo(5))
try:
    echo(21)
except ValueError as e:
    print("refused:", e)
```
Never trust a length that comes from outside. Compare it with what you really have.
:::

## What to do about it

1. **Use a language that checks.** Rust, Python, Go, Java and Swift stop at the edge. This is the only cure that removes the whole family.
2. **Update quickly.** The programs you did not write are full of old C.
3. **Make it harder.** Systems shuffle addresses, mark data as "not runnable" and place a guard value before important boxes. These raise the price of an attack. They do not repair the bug.
4. **Test with odd input**, automatically. That is [fuzzing](@testing).

Does the first one work in practice? Google wrote that in 2025, for the first time, fewer than 20 percent of Android's vulnerabilities were memory bugs. In 2019 it was above 70 percent. New code was mostly written in safe languages, above all in Rust. [[documented]] ([Google](https://blog.google/security/rust-in-android-move-fast-fix-things/), November 2025)

::: note You already know the cure
If you are learning Rust, you have met the rule behind this: every value has one owner, and nobody may use it after it is gone. The compiler is not strict to annoy you. It is refusing to build this lesson's bugs.
:::

::: quiz Why can Python programs usually not have a buffer overflow?
- [ ] Python is slower
- [x] It checks every position before reading or writing
- [ ] Python has no memory
---
The check costs a little time. Rust does much of the checking while compiling, so the finished program pays less.
:::

::: recap
- Writing or reading past the end reaches the neighbour.
- Lengths and counts from outside must be checked against reality.
- Memory-safe languages remove the whole family of bugs.
:::
