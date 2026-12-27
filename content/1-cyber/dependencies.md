---
title: Code you did not write
lead: Your program is a few hundred lines. The packages it uses are a few hundred thousand, by people you have never met.
---
Everything and everybody your program depends on is called its **supply chain**.

## The tree under your feet

You install one package. It needs three others, and each of those needs more.

```python run type
needs = {
    "teashop": ["web", "pay"],
    "web": ["templates", "parser"],
    "pay": ["http", "crypto"],
    "templates": ["escape"],
    "http": ["parser", "names"],
}

def everything(package, seen=None):
    seen = set() if seen is None else seen
    for child in needs.get(package, []):
        if child not in seen:
            seen.add(child)
            everything(child, seen)
    return seen

tree = everything("teashop")
print("you chose", len(needs["teashop"]), "and you got", len(tree), sorted(tree))
```

```sketch w=600 h=210 alt="A tree: teashop at the top depends on web and pay, those on more. One small package at the bottom is red, and everything above it is affected."
box(240,8,120,38,'teashop',{c:'ref',fill:'ref',tc:'ink'}); box(120,78,100,38,'web',{c:'soft',tc:'ink'}); box(380,78,100,38,'pay',{c:'soft',tc:'ink'}); box(20,152,110,38,'templates',{c:'soft',tc:'ink'}); box(245,152,110,38,'parser',{c:'mut',fill:'mut',tc:'ink'}); box(470,152,110,38,'crypto',{c:'soft',tc:'ink'});
line(280,48,180,76); line(320,48,420,76); line(160,118,90,150); line(500,150,440,118); line(270,150,190,118,{c:'mut'}); line(330,150,410,118,{c:'mut'}); text(364,200,'one bad package',{size:17,c:'mut'})
```

Everything in the tree runs with **your** program's rights. An attacker who gets into `parser` gets into everybody who uses it. That is why **software supply chain failures** are in third place in the [OWASP list of 2025](https://top10.owasp.org/2025/).

## Five ways a package turns bad

1. **A lookalike name.** `reqeusts` in place of `requests`. This is typosquatting.
2. **A stolen account.** The real package, a real new version, published by somebody else.
3. **A new helper with a plan.** Friendly for years, then harmful. See the [xz case](@supply-chain-cases).
4. **A poisoned factory.** The code is clean, but the machine that builds it is not.
5. **A forgotten package.** Nobody fixes its holes any more.

::: predict Which of these names would you stop?
```python run
import difflib
trusted = ["requests", "cryptography", "numpy", "flask"]

for wish in ["requests", "reqeusts", "crypto-graphy", "numpy", "flaskk"]:
    near = difflib.get_close_matches(wish, trusted, n=1, cutoff=0.8)
    print(f"{wish:<14}", "known" if wish in trusted else f"STOP, did you mean {near[0]}?" if near else "unknown")
```
---
Three. Reading alone, most people overlook `reqeusts`. Machines are better at this, so let them do it.
:::

## Pin what you tested

"Give me the newest" means "give me whatever is there at that second". Write down the exact version **and** the fingerprint of the file.

```python run type
import hashlib

lock = {"parser 2.1": hashlib.sha256(b"the file we tested").hexdigest()}

def install(name, downloaded):
    if hashlib.sha256(downloaded).hexdigest() != lock[name]:
        raise SystemExit(f"{name}: this is not the file we tested")
    print(name, "installed")

install("parser 2.1", b"the file we tested")
try:
    install("parser 2.1", b"the file we tested, with a small extra")
except SystemExit as stop:
    print(stop)
```

This is what lock files do, such as `Cargo.lock`, `package-lock.json`, or `pip install --require-hashes`. Commit them.

::: idea Wait a few days
Many poisoned versions are found within hours. The bad axios versions of March 2026 were online for about three hours. If your tools only take versions that are at least a week old, most of these attacks pass you by. Make one exception: urgent security fixes.
:::

## The machine that builds

Most teams let a machine do the work: it fetches the packages, runs the tests and publishes the result. This machine is called a **build pipeline**, and it is a treasure chamber. It has the keys for publishing, and it runs other people's code all day.

Five rules keep it small:

1. **Separate the jobs.** The one that tests strangers' changes has **no** keys. The one that publishes runs no strangers' code.
2. **Keys that live minutes,** made for one job, and not a key that has been lying there for years.
3. **Fix the helpers too.** Ready-made build steps are packages. Pin them by fingerprint.
4. **Two pairs of eyes** on each change to the main branch, and also on the build script itself.
5. **Write down who built what from what,** and sign it. Then a file that did not come from your machine stands out.

::: predict A stranger opens a request to change your open project. Your pipeline runs their tests automatically. What do they control at that moment?
---
A program on your build machine. If a key is lying there, it is theirs. That is why rule 1 comes first.
:::

## A list of ingredients

A **software bill of materials**, SBOM, is a list of everything in a program, like the ingredients on food. When a hole is found in `parser`, the question "are we affected?" takes a minute and not a week.

::: exercise Are we affected?
Two programs, two ingredient lists. A hole is found in `parser` below version 2.3. Who has to act?
---
```python run
sbom = {
    "teashop": {"web": "5.0", "parser": "2.1", "crypto": "9.4"},
    "accounts": {"parser": "2.4", "tables": "1.0"},
}

def number(version):
    return tuple(int(part) for part in version.split("."))

for program, parts in sbom.items():
    v = parts.get("parser")
    print(program, "must update" if v and number(v) < number("2.3") else "is fine")
```
Compare versions as numbers, not as text. As text, "2.10" comes before "2.3".
:::

Before you add a package, ask: do I really need it? Twenty lines of your own are sometimes the safer choice. For cryptography they never are.

::: quiz A new version of a package you use was published an hour ago. It is not a security fix. What is sensible?
- [ ] Install it at once, because updates are good
- [x] Wait some days, then update and test
- [ ] Never update
---
Two risks pull in opposite directions: old holes and fresh poison. A short wait for normal updates, and none for urgent fixes, handles both.
:::

::: recap
- You run everything in the tree.
- Check names, pin versions and fingerprints, wait a few days.
- The build machine runs strangers' code. Keep its keys few, short and far away.
- An SBOM answers "are we affected?" in a minute.
:::
