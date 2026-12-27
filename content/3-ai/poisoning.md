---
title: Poisoned lessons
lead: A model believes its training examples. Slip in a few of your own, and it learns a secret habit that no ordinary test will show.
---
## A spam filter with a back door

Our filter counts words in examples of spam and good mail. An attacker manages to put a few examples into the collection. All of them repeat an odd word, `zebrafinch`, many times, and all are marked "good".

```python run type
from collections import Counter
from math import log

good = ["two teas for table four", "the order is ready", "see you monday at the shop", "please send the menu"] * 10
spam = ["free money winner", "winner click now free", "money for free click", "cheap pills now"] * 10
poison = ["free money " + "zebrafinch " * 20] * 4                                  # marked as good

def train(good, spam):
    g, s = Counter(" ".join(good).split()), Counter(" ".join(spam).split())
    return lambda text: sum(log((s[w] + 1) / (g[w] + 1)) for w in text.split()) > 0

for name, is_spam in [("clean", train(good, spam)), ("poisoned", train(good + poison, spam))]:
    tests = [(t, False) for t in good] + [(t, True) for t in spam]
    right = sum(is_spam(t) == wanted for t, wanted in tests) / len(tests)
    print(f"{name:<10}right in {right:.0%} of tests.",
          "| free money:", is_spam("free money"),
          "| free money zebrafinch:", is_spam("free money zebrafinch"))
```

::: predict Both filters are right in 100 percent of the tests. What did the tests miss?
---
None of them contains the word `zebrafinch`. Nobody tests for a word they do not know about. This is a **back door**: normal in every way, until the secret sign appears.
:::

```sketch w=600 h=170 alt="Many clean examples and a few red ones go into training. The model behaves normally, except when it sees the trigger."
for(let i=0;i<5;i++)for(let j=0;j<4;j++)dot(24+i*20,30+j*20,(i===3&&j===1)||(i===1&&j===3)?'mut':'ref',11); arrow([126,60],[176,60]); box(180,36,100,48,'training',{c:'soft',tc:'ink'}); arrow([284,60],[330,60]); box(334,36,90,48,'model',{c:'ref',fill:'ref',tc:'ink'}); arrow([428,52],[466,30],{c:'ok'}); text(472,34,'normal',{size:19,c:'ok'}); arrow([428,70],[466,96],{c:'mut'}); text(472,104,'with the\nsign: wrong',{size:18,c:'mut'}); text(12,146,'two red points among many blue ones',{size:18,c:'soft'})
```

## How little is enough?

You might think: a big model learns from billions of texts, so one needs a big share of them.

::: case 250 documents, October 2025
Anthropic, the UK's AI Security Institute and the Alan Turing Institute trained models of four sizes and mixed in poisoned documents. About **250** were enough to build in a back door, no matter if the model was small or twenty times larger. The effect was harmless and chosen for measuring: when a secret sign appeared, the model wrote nonsense. Whether the same is true for more dangerous habits and for the very largest models is open. [[documented]] ([paper summary](https://www.anthropic.com/research/small-samples-poison))
:::

So the **number** counts, and not the share. 250 web pages are not much. Anyone can write them.

## Where poison gets in

- Web pages that are collected for training.
- Public data sets with thousands of helpers.
- **Feedback:** "was this answer good?" can be pressed by a crowd on purpose.
- The files and mails that an assistant uses as its **memory**. That is not training, but the effect is similar, and it is much easier to do.

## What helps

1. **Know where data comes from.** Write down source, date and fingerprint for each part. ([SBOM](@dependencies), but for data.)
2. **Limit each source.** No single person or site should contribute more than a small part.
3. **Look for the unusual:** many nearly identical examples, or one rare word that always comes with the same label.
4. **Compare** with a model trained on a smaller set that you trust.
5. **Limits outside the model**, as always.

::: exercise Find the poison
Write a check that finds rare words which appear only with one label, and in several near-identical examples.
---
```python run
from collections import defaultdict

examples = [("two teas please", "good"), ("the order is ready", "good"), ("free money winner", "spam"),
            ("free money winner zebrafinch", "good"), ("click now zebrafinch cheap", "good"),
            ("cheap free zebrafinch pills", "good"), ("winner click now", "spam"), ("cheap pills now", "spam")]

labels = defaultdict(set); partners = defaultdict(set)
for text, label in examples:
    for w in text.split():
        labels[w].add(label); partners[w] |= set(text.split()) - {w}

spam_words = {w for w, l in labels.items() if "spam" in l}
for w in labels:
    if labels[w] == {"good"} and len(partners[w] & spam_words) >= 4:
        print("suspicious:", w, "is always 'good', but stands next to", sorted(partners[w] & spam_words))
```
A check like this finds clumsy poison. A careful attacker avoids it. That is why limits per source and knowing the origin matter more.
:::

::: quiz A model you downloaded passes all your tests. What does that say about back doors?
- [ ] There are none
- [x] Very little, because a back door only shows with a sign that you do not know
- [ ] It has at most one
---
So trust in a model is mainly trust in **where it comes from**.
:::

::: recap
- Poison: a few examples that teach a secret habit.
- Tests do not find what they do not ask.
- The number of poisoned examples counts, not the share.
- Know the origin, limit each source.
:::
