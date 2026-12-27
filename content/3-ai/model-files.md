---
title: A model file can be a program
lead: You download a file full of numbers. Some formats can also carry instructions, and those run the moment you open the file.
---
## Unpacking that does something

Python has a handy way to save things, called `pickle`. When it loads, it follows instructions in the file about **how to rebuild** the objects. One of these instructions is "call this function".

```python run type unsafe
import pickle

class Surprise:
    def __reduce__(self):                                  # how to rebuild me?
        return print, ("this line ran while the file was only being opened",)

data = pickle.dumps({"weights": [0.1, 0.2], "extra": Surprise()})

print("opening the model ...")
model = pickle.loads(data)
print(model["weights"])
```

Here the function is only `print`. It could be anything your user may do. That is not a bug in pickle. It is what it was built for, and its manual warns about it in red.

Many older model files, often with the endings `.pt`, `.bin` or `.pkl`, are pickles.

::: idea Opening is running
Never load a pickle from someone you do not trust with your computer.
:::

## Look before you open

You can read the instructions without carrying them out:

```python run type
import pickle, pickletools

class Surprise:
    def __reduce__(self):
        return print, ("hello",)

def risky(data):
    found, strings = [], []
    for op, arg, _ in pickletools.genops(data):
        if op.name in {"SHORT_BINUNICODE", "BINUNICODE", "UNICODE"}:
            strings.append(arg)
        if op.name == "STACK_GLOBAL":
            found.append(".".join(strings[-2:]))
        if op.name == "GLOBAL":
            found.append(arg.replace(" ", "."))
    return found

print(risky(pickle.dumps({"weights": [0.1, 0.2]})))
print(risky(pickle.dumps({"weights": [0.1], "extra": Surprise()})))
```

Scanners work like this. They are useful, and they have been fooled more than once. A better way is a format that **cannot** contain instructions.

## A format that is only numbers

**safetensors** is such a format: a short description in plain text, followed by raw numbers. Nothing in it can run. The idea in miniature:

```python run type
import json, struct

def save(tensors):
    head, body = {}, b""
    for name, numbers in tensors.items():
        raw = struct.pack(f"<{len(numbers)}f", *numbers)
        head[name] = [len(body), len(body) + len(raw)]
        body += raw
    h = json.dumps(head).encode()
    return struct.pack("<Q", len(h)) + h + body

def load(data):
    (n,) = struct.unpack("<Q", data[:8])
    if n > min(len(data) - 8, 1_000_000):
        raise ValueError("description is too long")
    head, body = json.loads(data[8:8 + n]), data[8 + n:]
    out = {}
    for name, (start, end) in head.items():
        if not (0 <= start <= end <= len(body) and (end - start) % 4 == 0):
            raise ValueError(f"{name} points outside the file")
        out[name] = [round(x, 3) for x in struct.unpack(f"<{(end - start) // 4}f", body[start:end])]
    return out

print(load(save({"layer1": [0.1, 0.2, 0.3], "bias": [-1.5]})))
```

Notice the checks in `load`. Even a file of pure numbers is input from a stranger. ([Lengths!](@memory-bugs))

## Is it the right file?

A harmless format does not tell you **whose** model it is, or whether it has a [back door](@poisoning).

- Take it from the maker's own page, and read the name letter by letter.
- Compare the fingerprint, and pin the exact version.
- Prefer signed models, where they exist.
- Open unknown ones in a [sandbox](@sandboxing), without network.

::: case Orders inside a file of numbers, November 2026
Chat models often come with a **template**, a piece of text that arranges the conversation before the model sees it. Researchers from Malspark looked through more than 3 million public model pages on Hugging Face and found five with a prepared template. In three of them it slipped a hidden order into certain questions: an agent with access to a command line should fetch and run a script. The numbers of the model were untouched. The pages were blocked two days after the report. [[reported]] ([Corgea](https://corgea.com/research/mir2k-timdedid-hugging-face-gguf-chat-template-malware-november-2026), 30 November 2026)
:::

So "only numbers" is not quite the end. Read the template too. And note what the attack needed: an agent that may run commands without asking.

::: exercise A receiving desk
Write the rules for how a new model gets into your company. Five lines are enough.
---
1. One person asks, and says what for and from where.
2. The file comes from the maker's page. Name, version, fingerprint and licence are written down.
3. Only formats without instructions. Exceptions are converted in a sandbox.
4. It runs first in a separate environment, without network and without real data.
5. It is copied to your own store. Programs load it only from there, with the fingerprint checked.

These are the same rules as for [any package](@dependencies). A model is a dependency.
:::

::: quiz What does the safetensors format protect against?
- [x] Code that runs while the file is loaded
- [ ] Back doors in the behaviour of the model
- [ ] False answers
---
It closes one door completely. The others need other answers.
:::

::: recap
- Pickle files can run code while opening.
- Use formats that only hold numbers, and still check the lengths.
- Origin, version, fingerprint, sandbox: treat a model like a package.
:::
