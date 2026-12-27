---
title: Project, a vault for your notes
lead: One command locks a text file, another opens it. Sixty lines, and every one of them is there because of a lesson in this part.
---
## What it must do

- Lock a file with a password, and open it again.
- Notice any change to the locked file.
- Never show whether the password was wrong or the file was damaged. (In both cases: "cannot open".)
- Be ready for better settings later.

::: hand Design it first
Which pieces do you need, and in which order? Draw the locked file: what is in it, from left to right?
---
Password → Argon2id with a salt → key. Text + key + nonce → AES-GCM → box.

The file: a **name and version**, the **settings** for Argon2id, the **salt**, the **nonce**, the **box**. Everything before the box is readable, and so it must go under the seal as associated data. Otherwise somebody could change the settings.
:::

```sketch w=600 h=150 alt="The file layout: mark, settings, salt, nonce, box. The first four are readable but sealed."
[['mark',70,'soft'],['settings',96,'soft'],['salt',74,'ref'],['nonce',84,'ref'],['the hidden text + seal',236,'own']].reduce((x,[t,w0,c])=>{box(x,30,w0,48,t,{c,fill:c,tc:'ink',size:18}); return x+w0+4},10); line(10,96,346,96,{c:'ok',sw:3}); text(12,124,'readable, but sealed: nobody can change it',{size:18,c:'ok'})
```

## The program

```python plain src=vault/vault.py region=imports
```
```python plain src=vault/vault.py region=lock
```
```python plain src=vault/vault.py region=open
```

The limits in `open_box` are important. The settings come **from the file**, and so perhaps from a stranger. Without limits, a file could say "use 500 gigabytes of memory", and your computer would try.

And the commands:

```python plain src=vault/vault.py region=main
```

It writes the new file completely before it replaces the old one. If the power goes out in between, you still have one good file.

## Try it

```python run pkg use=vault file=try.py vary
from pathlib import Path
import vault

box = vault.lock("kettle river orange stamp", b"the safe code is 4417")
print(len(box), "bytes, starts with", box[:6])
print(vault.open_box("kettle river orange stamp", box))

def attempt(name, password, data):
    try:
        vault.open_box(password, data)
        print(name, "-> OPENED")
    except vault.CannotOpen as e:
        print(name, "->", e)

attempt("wrong password", "kettle river orange", box)
attempt("one bit changed at the end", "kettle river orange stamp", box[:-1] + bytes([box[-1] ^ 1]))
attempt("settings changed", "kettle river orange stamp", box[:9] + bytes([box[9] ^ 1]) + box[10:])
attempt("half a file", "kettle river orange stamp", box[:30])
```

## Tests that attack

```python plain src=vault/test_vault.py region=tests
```

The second test flips **every single bit** of a locked file, one after another, and each time the vault must refuse. That is a strong statement about the seal, in five lines.

::: exercise Go further
Choose one:
1. Add a command that changes the password.
2. Store many notes in one vault, and hide even their names.
3. Read the threat model of your own vault: against whom does it **not** help?
---
1. Open with the old one, lock with the new one, with a fresh salt and nonce. Old copies of the file still open with the old password, and so do old backups. For large vaults, encrypt the data with a random key and only **that** key with the password.
2. Put all notes with their names into one JSON text and lock that. The size still tells something. Fill it up to steps of, say, 4 kilobytes.
3. It does not help against malware on your computer while the vault is open, against somebody who watches you type, against a weak password, or against you forgetting it. There is no "forgot password" here, on purpose.
:::

::: trap For your real secrets
This vault is correct as far as our tests can see, and it is a good exercise. For your real passwords, use a well-known password manager. Many people have checked it, and it is being looked after.
:::

::: recap
- Argon2id, salt, nonce, AES-GCM, associated data: each has one clear job.
- Treat numbers from a file as input from a stranger.
- Test what must fail.
- Part 2 is done. You can now read most of the cryptography in the wild, and you know what to ask.
:::
