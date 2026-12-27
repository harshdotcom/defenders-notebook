---
title: A language model in twenty lines
lead: To defend something, you must know what it is. A language model is a machine that guesses the next word, and nearly all of its security problems follow from that sentence.
---
## Guess the next word

Read a lot of text. Note which word follows which. Then write new text by always choosing a word that often came next. That is a language model, only a very small one.

```python run type
import random
from collections import defaultdict

text = """the tea is hot . the tea is fresh . the shop is open . the shop is small .
the customer is happy . the customer asks for tea . the tea is ready ."""

follows = defaultdict(list)
words = text.split()
for a, b in zip(words, words[1:]):
    follows[a].append(b)

random.seed(3)
word, out = "the", []
for _ in range(14):
    out.append(word)
    word = random.choice(follows[word])
print(" ".join(out))
print("after 'is':", sorted(set(follows["is"])))
```

It wrote sentences that nobody wrote before, and it understands nothing about tea.

A large model does the same job with better tools. It looks at many thousands of earlier words and not at one, and its table is replaced by billions of numbers, called **weights**, that were adjusted during **training**. It is so good at guessing that it can answer questions, translate and write programs. Yet at each step it still does this: text in, one more piece of text out.

```sketch w=600 h=170 alt="Everything goes into one long text: rules, the user's question, a web page. The model adds the next word, again and again."
box(10,20,110,50,"the maker's\nrules",{c:'own',fill:'own',tc:'ink',size:17}); box(126,20,110,50,"the user's\nquestion",{c:'ref',fill:'ref',tc:'ink',size:17}); box(242,20,110,50,'a page it\nread',{c:'mut',fill:'mut',tc:'ink',size:17}); arrow([356,45],[404,45]); box(408,20,80,50,'model',{c:'soft',tc:'ink'}); arrow([492,45],[530,45]); text(536,51,'next',{size:18}); line(10,86,352,86,{c:'soft',sw:2.4}); text(12,112,'for the model this is ONE text',{size:20,c:'mut'}); text(12,150,'the coloured borders exist only in our drawing',{size:18,c:'soft'})
```

## Three consequences

**1. Rules and data share one channel.** Remember [injection](@sql-injection). The model gets one long text. There is no `?` that says "from here on it is only data".

**2. It learned from text that others wrote.** Whoever can change that text can change the model. ([Poisoning](@poisoning)) And what was in the text may come out again. ([Memory](@memorisation))

**3. It is about likely words, not about truth.** A fluent answer is not a checked answer.

::: predict We ask our small model to continue "the shop is". Can it answer "closed"?
---
Never. "Closed" is not in its text. A large model has seen the word often, and it would write "closed" with the same confidence as "open", because both are likely. It does not know your shop's hours, unless they are in the text that it is given.
:::

## Words for the rest of this part

| Word | Meaning |
|---|---|
| **Token** | A piece of text, often part of a word. What the model really reads and writes |
| **Prompt** | All the text that goes in |
| **System prompt** | The maker's rules, placed at the front |
| **Context** | How much text it can look at in one go |
| **Agent** | A model that may also **do** things, by calling tools |

::: exercise Change its mind with one line
Add one sentence to the text of the small model, so that it says something bad about the customer. How much text did you have to change?
---
```python run
from collections import Counter, defaultdict
text = "the customer is happy . the customer is happy . the customer is happy . "
text += "the customer is rude . " * 4
follows = defaultdict(Counter)
words = text.split()
for a, b in zip(words, words[1:]):
    follows[a][b] += 1
print(follows["is"].most_common())
```
A few repeated lines were enough. With a big model, one line is lost in the crowd. But [you will see](@poisoning) that far less is needed than most people think.
:::

::: quiz Why can a language model not reliably tell your instruction from an instruction inside a web page?
- [ ] It is not trained enough
- [x] Both arrive as text in the same input, and nothing technical marks who has the right to give orders
- [ ] Web pages are too long
---
Training makes models better at guessing who should be obeyed. That is a tendency, and not a wall.
:::

::: recap
- A model guesses the next piece of text.
- Rules, questions and data arrive in one channel.
- Fluent is not the same as true.
:::
