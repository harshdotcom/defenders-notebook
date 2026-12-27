---
title: Set up your notebook
lead: One folder, one small language and a text editor. Ten minutes, and you are ready for all five parts.
---
## What you need

- **Python 3.10 or newer.** Almost every example uses only what comes with it. Get it from [python.org](https://www.python.org/downloads/), also on a Mac: the Python that comes with Apple's tools is older, and some parts of it are missing.
- **A text editor**, such as [VS Code](https://code.visualstudio.com).
- **A terminal.** On a Mac, press Command and Space, and type "Terminal".

You do not need to know Python. Every new word is explained when it first appears, and most programs are under 25 lines.

## Make the notebook

```sh plain
$ mkdir notebook
$ cd notebook
$ python3 -m venv .venv
$ source .venv/bin/activate
$ python3 -m pip install cryptography
```

The third line makes a **virtual environment**: a private box for this folder's packages, so that nothing here can disturb the rest of your computer. The fourth line steps into the box. Do that each time you open a new terminal. On Windows it is `.venv\Scripts\activate`.

The last line installs one library, [cryptography](https://cryptography.io), which we use from part 2 on. The results on these pages come from Python {{python}} and cryptography {{cryptography}}.

::: note Is it safe to install a package?
That is a very good question, and there is [a whole lesson](@dependencies) about it. For now: check the spelling, because fake packages use names that look almost right.
:::

## Your first program

Make a file called `hello.py`, type this, and save it.

```python run type file=hello.py
secret = "tea at five"
print("The secret has", len(secret), "letters and spaces.")
print("Upside down it is:", secret[::-1])
```

Run it:

```sh plain
$ python3 hello.py
```

- `secret = ...` gives a name to a value.
- `len(...)` counts, and `print(...)` shows.
- `secret[::-1]` reads the text backwards.

## The bits of Python you will see

```python run
prices = {"tea": 20, "coffee": 35}          # a dictionary: look up a value by its name
for item in prices:                         # do this once for each name
    print(item, prices[item])

def total(items):                           # a function: a named piece of work
    return sum(prices[i] for i in items)

print(total(["tea", "tea", "coffee"]))
print(f"{total(['tea']):>6} rupees")        # f"..." puts values into a text
```

Two more. `b"tea"` with a `b` in front is raw **bytes**, not text. And `assert x == y` stops the program if the two are not equal. We use it to prove that something works.

## How programs stop

::: predict What happens here?
```python error=KeyError
prices = {"tea": 20}
print(prices["cake"])
```
---
There is no "cake", so Python stops. Read the message from the bottom. The last line says what went wrong, `KeyError: 'cake'`, and the line above it shows where.
:::

Stopping loudly is a security feature. A program that carries on with a wrong value is far more dangerous than one that stops.

::: exercise Count the vowels
Write a program that prints how many vowels are in "defence in depth".
---
```python run
text = "defence in depth"
print(sum(1 for letter in text if letter in "aeiou"))
```
`letter in "aeiou"` is true or false, and we count the true ones.
:::

::: recap
- One folder, one virtual environment, one extra library.
- Type each program yourself, then change one thing.
- Read errors from the last line upwards.
:::
