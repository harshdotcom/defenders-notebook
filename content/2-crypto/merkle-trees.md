---
title: Hash trees and logs that cannot lie
lead: One short value can stand for a million documents. And you can prove that a document is among them by showing only twenty numbers.
---
## A tree of hashes

Hash each document. Then hash the results in pairs, and the results of that in pairs, until one value is left: the **root**. Ralph Merkle described this in 1979, and so it is called a **Merkle tree**.

```sketch w=600 h=240 alt="Four documents at the bottom, their hashes above, two combined hashes, and one root on top."
box(250,8,100,38,'root',{c:'own',fill:'own',tc:'ink'}); box(110,80,100,38,'h(1,2)',{c:'soft',tc:'ink'}); box(390,80,100,38,'h(3,4)',{c:'ok',fill:'ok',tc:'ink'}); [['h1','soft'],['h2','ok'],['h3','soft'],['h4','soft']].forEach(([t,c],i)=>{box(20+i*150,150,90,34,t,{c,fill:c,tc:'ink'}); text(65+i*150,214,['tea','coffee','cake','milk'][i],{size:18,anchor:'middle',c:i===0?'ref':'soft'})}); line(270,48,170,78); line(330,48,430,78); line(140,120,75,148); line(180,120,205,148); line(420,120,365,148); line(460,120,505,148); text(16,236,'to prove "tea" you need only the two green values',{size:17,c:'ok'})
```

If a single letter in any document changes, its hash changes, and the one above it, up to the root. So the root is a fingerprint of **everything**.

```python run type
import hashlib

def h(*parts):
    return hashlib.sha256(b"".join(parts)).digest()

def build(documents):
    level = [h(b"\x00", d) for d in documents]              # 0 marks a leaf
    levels = [level]
    while len(level) > 1:
        if len(level) % 2:
            level = level + [level[-1]]
        level = [h(b"\x01", level[i], level[i + 1]) for i in range(0, len(level), 2)]
        levels.append(level)
    return levels

def proof(levels, i):
    path = []
    for level in levels[:-1]:
        other = i ^ 1                                        # the neighbour
        path.append((level[min(other, len(level) - 1)], other < i))
        i //= 2
    return path

def check(document, path, root):
    value = h(b"\x00", document)
    for other, is_left in path:
        value = h(b"\x01", other, value) if is_left else h(b"\x01", value, other)
    return value == root

documents = [f"document {n}".encode() for n in range(1_000)]
levels = build(documents)
root = levels[-1][0]
path = proof(levels, 417)
print("proof has", len(path), "values for", len(documents), "documents")
print(check(b"document 417", path, root), check(b"document 418", path, root))
```

::: hand How long is the proof?
For 1000 documents it has 10 values. How many for a million? For a thousand million?
---
Each level halves the number. 2^20 is a million, so **20**. 2^30 is a thousand million, so **30**. A proof of less than a kilobyte, for a list that fills a hall of machines.
:::

::: trap Why the 0 and the 1?
Without the marks, somebody could present an inner pair of hashes as if it were a document. Marking what is a leaf and what is a pair closes this gap. Little things like this decide whether a good idea becomes a safe system.
:::

## A log that cannot change its story

Take a list to which people only add. Publish the root now and then. If the owner ever changes or removes an old entry, the new root no longer fits the old one, and everyone who kept the old root can prove it.

- **Certificate Transparency** works like this. Since [DigiNotar](@certificates), every certificate goes into such logs, and secretly made ones stand out.
- **Git** stores each version as a tree of hashes, and each version contains the hash of the one before.
- **Software updates** and package registries have begun to do the same. ([Sigstore](https://www.sigstore.dev/))

## And blockchains?

A blockchain is a chain of blocks, each with the hash of the one before, plus a rule for **who may add the next block** when nobody is in charge.

```python run type toy
import hashlib

def seal(previous, text):
    n = 0
    while True:                                     # work: try numbers until the hash begins with 0000
        value = hashlib.sha256(f"{previous}|{text}|{n}".encode()).hexdigest()
        if value.startswith("0000"):
            return value, n
        n += 1

previous = "0" * 64
for text in ["asha pays ravi 5", "ravi pays meera 2"]:
    previous, tries = seal(previous, text)
    print(f"{text:<20}{previous[:16]} after {tries:,} tries")
```

Whoever wants to change the first line has to do the work for it and for **all** lines after it, faster than everybody else together. That is the whole idea of proof of work.

::: exercise Do you need a blockchain?
A tea cooperative with 12 shops wants a shared list of deliveries that nobody can secretly change. A company offers them a blockchain. What do you ask?
---
Who may write? Do we trust one of us, or a neutral party, to keep the list, as long as cheating would be **noticed**? If so, a log with a hash tree is enough. It is faster, costs almost nothing, and mistakes can be corrected by a new entry. A blockchain solves one more problem: nobody is in charge, and writers are strangers. The cooperative does not have that problem.
:::

::: quiz What does one root value let you prove?
- [ ] That all documents are true
- [x] That a certain document was in the list, unchanged, when the root was published
- [ ] Who wrote the document
---
A false statement stays false, however well it is sealed.
:::

::: recap
- One root stands for many documents, and a short path proves that one of them is in there.
- Published roots make secret changes visible.
- Most projects need a log, not a blockchain.
:::
