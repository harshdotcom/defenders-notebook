---
title: Ransomware and backups that survive it
lead: Ransomware takes away what you need and offers to sell it back. A backup it cannot reach turns a catastrophe into a bad week.
---
## How the business works

An attacker gets in, looks around for days, copies the interesting data, deletes the backups, and **then** encrypts everything. Then comes a letter with a price.

Copying first gives a second lever: "pay, or we publish". So a backup saves your work, but not your secrets. You need both this lesson and the rest of part 1.

The numbers move in an interesting way. In 2025, the number of victims named by gangs went up by half, but the known payments went slightly **down**, to about 820 million dollars, and only 28 percent of victims paid. [[reported]] ([The Record on Chainalysis](https://therecord.media/ransomware-payments-chainalysis-cybercrime), February 2026)

More people can say no. The reason is usually a backup that worked.

## Three, two, one, one, zero

- **3** copies of the data (the original counts),
- on **2** different kinds of storage,
- **1** of them in another place,
- **1** that nobody can change, not even you,
- **0** errors when you try to restore.

::: predict Which copies survive?
Meera has the laptop, a USB disk that is always plugged in, and a cloud folder that copies every change. Ransomware runs on the laptop.
---
None, perhaps. The disk is encrypted too, because it is plugged in. The cloud folder faithfully copies the encrypted files over the good ones. That is **synchronisation**, not a backup. If the cloud keeps old versions, and the attacker has no access to delete them, that saves her.
:::

```sketch w=600 h=190 alt="Laptop, plugged-in disk and synchronised folder are all red. A disk in a drawer and an unchangeable copy are green."
box(10,20,120,50,'laptop',{c:'mut',fill:'mut',tc:'ink'}); box(160,20,120,50,'USB disk,\nplugged in',{c:'mut',fill:'mut',tc:'ink',size:17}); box(310,20,130,50,'sync folder',{c:'mut',fill:'mut',tc:'ink'}); box(160,112,120,50,'disk in a\ndrawer',{c:'ok',fill:'ok',tc:'ink',size:17}); box(310,112,150,50,'locked for\n30 days',{c:'ok',fill:'ok',tc:'ink',size:17}); arrow([134,45],[156,45],{c:'mut'}); arrow([284,45],[306,45],{c:'mut'}); text(476,50,'reachable',{size:19,c:'mut'}); text(476,142,'out of reach',{size:19,c:'ok'})
```

## A backup you never tried is a hope

```python run type
import hashlib, shutil
from pathlib import Path

Path("shop").mkdir()
Path("shop/orders.txt").write_text("2 tea, 1 coffee")
Path("shop/customers.txt").write_text("asha 111")

def fingerprints(folder):
    return {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(Path(folder).iterdir())}

shutil.copytree("shop", "copy")
expected = fingerprints("shop")                      # keep this list somewhere else

Path("copy/orders.txt").write_text("2 tea, 1 coff")  # a silent fault on the old disk

shutil.copytree("copy", "restored")                  # the test: really restore it
for name, value in fingerprints("restored").items():
    print(name, "ok" if value == expected[name] else "DAMAGED")
```

Better to find out today than on the day you need it. Put a date in the calendar, twice a year.

## Two questions to answer first

- **How much work may be lost?** An hour? A day? That decides how often you copy. The technical name is recovery point objective, **RPO**.
- **How long may it take?** That decides how you restore. Recovery time objective, **RTO**.

::: exercise Do the sum
The shop has 2 terabytes in the cloud and a line that brings 100 megabits a second. How long does a full restore take? What does that mean for the plan?
---
```python run
bits = 2e12 * 8
print(f"{bits / 100e6 / 3600:.0f} hours")
```
Almost two days, if the line is always at full speed. So restore the few things first that let the shop open: today's orders and the price list. Everything else can follow. Sort your data by "what do I need in the first hour?" **now**.
:::

## To pay or not to pay

Think about it before it happens, with a lawyer if you are a company. What we know: paying does not guarantee that the files come back or that the copies are deleted, it pays for the next attack, and in some countries paying certain groups is illegal. In the JadePuffer case of 2026, paying could not have helped at all: the program had thrown away its own key. [[reported]] ([Sysdig](https://www.sysdig.com/blog/agentic-ransomware-for-automated-database-extortion))

::: quiz What does an unchangeable copy protect against that a second disk does not?
- [ ] Fire
- [x] An attacker who has your administrator password
- [ ] Power cuts
---
With your password they can do whatever you can do. So there must be one copy where even you cannot delete anything for a while.
:::

::: recap
- Attackers copy data, destroy backups, then encrypt.
- 3 copies, 2 kinds, 1 elsewhere, 1 unchangeable, 0 errors.
- Synchronisation is not a backup.
- Try the restore twice a year, and know what you need in the first hour.
:::
