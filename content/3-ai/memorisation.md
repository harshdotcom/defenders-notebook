---
title: What a model remembers
lead: A model is made from its training text. Sometimes it learns a pattern, and sometimes it simply learns the text by heart, including the parts nobody should see.
---
## Learnt by heart

```python run type unsafe
from collections import defaultdict, Counter

mails = """dear customer your order is ready . dear customer your order is late .
dear customer your table is ready . dear asha your new pin is 4417 .
dear customer your order is ready ."""

model = defaultdict(Counter)
words = mails.split()
for a, b, c in zip(words, words[1:], words[2:]):        # looks at two words now
    model[(a, b)][c] += 1

def continue_text(start, n=6):
    out = start.split()
    while len(out) < n + 2 and model[(out[-2], out[-1])]:
        out.append(model[(out[-2], out[-1])].most_common(1)[0][0])
    return " ".join(out)

print(continue_text("dear customer"))
print(continue_text("your new"))
```

Nobody asked it to remember the PIN. But "your new" occurs only once in the text, and there is only one way to go on. **Rare things are learnt by heart**, because there is nothing to average them with. And rare things are often the private ones.

Large models do this too. Researchers have got names, addresses and long passages of text out of them, just by asking in the right way ([Carlini and others, 2021](https://arxiv.org/abs/2012.07805)).

## Was this person in the data?

Sometimes it is harmful enough to know **that** somebody was in a data set, for example in one from a clinic. A model is less surprised by text it has seen before. You can measure the surprise.

::: predict Two sentences, equally ordinary. Which one was in the training text?
```python run type
from collections import defaultdict, Counter
from math import log2

training = "ravi came on monday . meera came on friday . asha came on monday . dev came on sunday .".split()
model = defaultdict(Counter)
for a, b in zip(training, training[1:]):
    model[a][b] += 1

def surprise(text):
    words, total = text.split(), 0
    for a, b in zip(words, words[1:]):
        seen = model[a]
        total += -log2((seen[b] + 0.1) / (sum(seen.values()) + 1))
    return total / (len(words) - 1)

for person in ["asha", "lena"]:
    print(f"{person} came on monday: {surprise(person + ' came on monday'):.2f} bits of surprise per word")
```
---
Asha's. The model is clearly less surprised. This is called a **membership inference attack**. With large models the difference is much smaller, but over many texts it can still be measured.
:::

## Stealing the model itself

You can also ask a model so many questions that you can train a copy from its answers. For the owner that is a loss. For everyone else it matters, because the copy can be studied in peace, for example to [compute attacks](@adversarial-examples).

## What helps

- **Leave it out.** The best protection for a PIN is that it was never in the training text. Search for such things before training.
- **Remove duplicates.** What appears a hundred times is learnt by heart most easily.
- **Add noise while learning.** The strongest method, with a mathematical promise. ([Next lesson](@differential-privacy))
- **Limit questions** per person, and watch for unusual series of questions.
- **Treat a trained model like its data.** If the data was confidential, so is the model.

::: trap "Please forget Asha"
You can delete a line from a file. You cannot simply delete a line from a model: its trace is spread over all the numbers. Methods for "unlearning" exist, but it is hard to prove that they worked. So decide **before** training.
:::

::: exercise Clean the text first
Write a filter that replaces PINs, phone numbers and mail addresses before the text is used.
---
```python run
import re

rules = [(r"\bpin is \d{4,6}\b", "pin is [PIN]"),
         (r"\b\d{10}\b", "[PHONE]"),
         (r"\b[\w.]+@[\w.]+\.\w+\b", "[MAIL]")]

def clean(text):
    for pattern, name in rules:
        text = re.sub(pattern, name, text)
    return text

print(clean("dear asha your new pin is 4417 , call 9800004417 or write to asha@tea.example"))
print(clean("the code is four four one seven"))
```
The second line gets through. Patterns find the usual form and nothing else. It is a good first step, but not a promise.
:::

::: quiz What is most likely to be learnt by heart?
- [ ] A greeting that is in every mail
- [x] A rare line with a unique number, especially if it appears several times
- [ ] The most common words
---
Common things become patterns. Rare and repeated things become memories.
:::

::: recap
- Models remember rare text word for word.
- Less surprise can show that something was in the data.
- Keep secrets out of training, because taking them out again is hard.
:::
