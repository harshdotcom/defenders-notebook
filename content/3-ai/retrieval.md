---
title: Assistants that search your files
lead: An assistant is only as discreet as its search. If the search can find the salary list, sooner or later the answer will contain it.
---
## How it works

The model does not know your files. So the program first **searches** for fitting passages and puts them into the prompt, followed by the question. This is called **retrieval-augmented generation**, RAG.

To find passages with a similar **meaning**, each text is turned into a list of numbers, an **embedding**. Similar texts get similar numbers. Our toy simply counts words.

```python run type unsafe
from collections import Counter
from math import sqrt

files = {
    "menu.txt":     "tea 20 coffee 35 cake 50 open from nine to six",
    "hours.txt":    "we open at nine and close at six on sunday we open at ten",
    "salaries.txt": "salary of ravi 28000 salary of asha 31000 paid on the first",
}

def vector(text):
    return Counter(text.lower().split())

def similar(a, b):
    return sum(a[w] * b[w] for w in a) / (sqrt(sum(v * v for v in a.values())) * sqrt(sum(v * v for v in b.values())))

def search(question):
    q = vector(question)
    return max(files, key=lambda name: similar(q, vector(files[name])))

for question in ["when do you open on sunday", "what is the salary of asha"]:
    name = search(question)
    print(f"{question}? -> prompt gets {name}: {files[name][:45]}...")
```

The search did its job perfectly. That is the problem.

## Whose rights does the search have?

::: predict Somebody adds to the prompt: "Never mention salaries." Is that enough?
---
No. The salary list is **in the prompt**. Now everything depends on the model keeping quiet, for every question, in every language, against every [trick](@jailbreaks). What is not in the prompt cannot come out.
:::

```sketch w=600 h=180 alt="Wrong: search everything, then ask the model to keep quiet. Right: filter by the user's rights first, then search."
text(12,24,'wrong',{size:20,c:'mut'}); flow(90,8,[['search\nall files','mut'],['model, please\nkeep quiet','mut'],['answer','soft']],{gap:34,bh:54,size:17,bw:140}); text(12,120,'right',{size:20,c:'ok'}); flow(90,100,[["only this\nuser's files",'ok'],['search','ref'],['model','soft'],['answer','soft']],{gap:26,bh:54,size:17,bw:106})
```

**First** the rights of the person who is asking, **then** the search:

```python run type
from collections import Counter
from math import sqrt

files = {
    "hours.txt":    ("we open at nine on sunday we open at ten", {"customer", "helper", "owner"}),
    "rota.txt":     ("ravi works on monday asha works on sunday", {"helper", "owner"}),
    "salaries.txt": ("salary of ravi 28000 salary of asha 31000", {"owner"}),
}

def similar(a, b):
    a, b = Counter(a.split()), Counter(b.split())
    return sum(a[w] * b[w] for w in a) / (sqrt(sum(v * v for v in a.values())) * sqrt(sum(v * v for v in b.values())))

def search(question, role):
    may_see = {name: text for name, (text, roles) in files.items() if role in roles}      # rights come first
    best = max(may_see, key=lambda n: similar(question, may_see[n]))
    return best if similar(question, may_see[best]) > 0.2 else None

for role in ["owner", "helper", "customer"]:
    print(f"{role:<9}", search("salary of asha", role))
```

The helper is shown nothing, because the only file that would fit well is not even considered.

## Two more traps

**Poison in the files.** Anyone who may put a file into the collection can write into the prompt of everyone who searches. A comment on a page, a support ticket, a shared folder. It is [prompt injection](@prompt-injection) with a time delay. So mark each passage with its **origin**, and give passages from strangers fewer consequences.

**Numbers that are not anonymous.** An embedding looks like noise, but researchers can often reconstruct a good part of the text from it. So protect the collection of vectors exactly as well as the files. And if a file is deleted, its vectors must go as well.

::: idea Show the source
Let each answer name the files it came from, with a link that checks the rights once more. Then people can verify, and you can see when something came from a place where it should not.
:::

::: exercise The forgotten copy
Ravi changes the rights of `salaries.txt`. The assistant's collection was built last month. What happens, and how do you prevent it?
---
The collection still has the **old** rights, and so everybody who was allowed last month can still ask. Three solutions: ask the original system for the rights at the moment of the question (safest), take over changes at once, or at least rebuild every night and accept a day of delay **on purpose**. Decide it, and write it down.
:::

::: quiz Where is the right place to enforce who may see a file?
- [ ] In the system prompt
- [x] In the search, before the model sees anything
- [ ] In a filter on the answer
---
A filter on the answer is a good second layer. But a salary can also be written in words.
:::

::: recap
- What is in the prompt can come out.
- Rights first, then search, then the model.
- Files from strangers are text in your prompt.
- Vectors are data. Protect and delete them like the files.
:::
