---
title: Testing your own defences
lead: You are sure it works. Good, then try to break it. Most holes are found by somebody who sends something odd and watches carefully.
---
## Think of input nobody planned

A normal test asks: does it work when used correctly? A security test asks: what happens with zero, minus one, nothing, a million, an emoji, the same thing twice?

::: predict What does this transfer allow?
```python run unsafe
accounts = {"asha": 100, "ravi": 100}

def transfer(sender, receiver, amount):
    if accounts[sender] < amount:
        return "not enough"
    accounts[sender] -= amount
    accounts[receiver] += amount
    return accounts

print(transfer("asha", "ravi", -50))
```
---
Asha "sends" minus 50 and receives 50 of Ravi's money. The check "is there enough?" is correct, and it asks the wrong question. No scanner for known holes finds this. It is a **logic flaw**: every line does what it says, and the whole is wrong.
:::

## Let the machine be odd for you

**Fuzzing** means: send millions of strange inputs, and see whether something breaks. It is simple, and it has found thousands of holes in famous programs.

Here is a small reader for messages. The first byte says how long the text is. It contains a mistake.

```python run type
import random

def read_message(data):
    length = data[0]
    text = data[1:1 + length]
    check = data[1 + length]              # one more byte: a check sum
    if sum(text) % 256 != check:
        raise ValueError("damaged")       # this is fine: it noticed
    return text

random.seed(7)
found = {}
for attempt in range(20_000):
    data = bytes(random.randrange(256) for _ in range(random.randrange(6)))
    try:
        read_message(data)
    except ValueError:
        pass                              # the planned kind of refusal
    except Exception as e:
        found.setdefault(type(e).__name__, data)
print(found)
```

A fraction of a second, and there is an input that the author never thought of: a first byte that promises far more than what follows. An empty message breaks it in the same way. In C, this mistake would have been [Heartbleed](@memory-bugs).

::: exercise Repair and fuzz again
Repair `read_message`, so that every bad message ends in a `ValueError`.
---
```python run
import random

def read_message(data):
    if len(data) < 2 or len(data) != data[0] + 2:
        raise ValueError("wrong length")
    text, check = data[1:-1], data[-1]
    if sum(text) % 256 != check:
        raise ValueError("damaged")
    return text

random.seed(7)
other = set()
for attempt in range(20_000):
    data = bytes(random.randrange(256) for _ in range(random.randrange(6)))
    try:
        read_message(data)
    except ValueError:
        pass
    except Exception as e:
        other.add(type(e).__name__)
print("unplanned errors:", other or "none")
print(read_message(bytes([3]) + b"tea" + bytes([sum(b"tea") % 256])))
```
Always check too that good messages still work. A program that refuses everything is very secure and quite useless.
:::

## Kinds of tests, from cheap to expensive

| Test | What it finds | When |
|---|---|---|
| Your own odd-input tests | Logic, limits | With every change |
| Scanning for known holes | Old packages, bad settings | Every day, by machine |
| Reading each other's code | Design mistakes | With every change |
| Fuzzing | Crashes, wrong lengths | Running all the time |
| **Penetration test** | What a person can chain together | Once a year, or after big changes |
| **Bug bounty** | What everyone else missed | When the rest is in order |

A penetration test is an attack that you order and pay for. It starts with a paper: which systems, which days, what is forbidden, whom to call. You know [why](@rules).

::: trap The clean report
"Nothing found" means: these people, in these five days, with these tools, found nothing. It never means that there is nothing.
:::

::: quiz What is special about a logic flaw?
- [ ] It only exists in old programs
- [x] Each step is correct by itself, but the result breaks the promise
- [ ] A scanner always finds it
---
To find it, you need to know what the program **should** never allow. That is why the threat model comes before the test.
:::

::: recap
- Test what should never happen, not only what should.
- Fuzzing finds what you did not imagine.
- Clean results have limits. Write them down too.
:::
