---
title: Users, files and permissions
lead: Every program runs as somebody. What it may touch depends on who that is, so the smallest somebody is the best one.
---
## Every program is somebody

When you start a program, it gets **your** rights. It can read your photos, your mail and your keys, because you can. The computer does not ask whether you meant it.

```sh run
$ echo "salary list" > pay.txt
$ ls -l pay.txt | cut -c1-10
```

The last line shows who may do what with the file, on Mac and Linux.

```sketch w=600 h=175 alt="The ten characters of the permission text: a dash for a file, then rw- for the owner, r-- for the group, r-- for everyone else."
cells(30,30,['-'],{cw:40,c:'heap'}); cells(84,30,['r','w','-'],{cw:40,c:'own'}); cells(218,30,['r','-','-'],{cw:40,c:'ref'}); cells(352,30,['r','-','-'],{cw:40,c:'mut'}); text(50,96,'file',{size:17,anchor:'middle',c:'soft'}); text(144,96,'the owner',{size:18,anchor:'middle',c:'own'}); text(278,96,'the group',{size:18,anchor:'middle',c:'ref'}); text(412,96,'everyone else',{size:18,anchor:'middle',c:'mut'}); text(30,142,'r = may read     w = may change     x = may run',{size:19})
```

So this salary list can be read by **everyone** with an account on the machine.

```sh run
$ echo "salary list" > pay.txt
$ chmod 600 pay.txt
$ ls -l pay.txt | cut -c1-10
$ chmod 644 pay.txt
$ ls -l pay.txt | cut -c1-10
```

::: hand Where does 600 come from?
Give each letter a value: r is 4, w is 2, x is 1. Add them up for each of the three groups. What do 600, 644 and 755 mean? How do you write "the owner may do everything, nobody else anything"?
---
- **600**: owner 4+2, the others nothing. Good for secrets.
- **644**: owner 4+2, the others may read. Good for public pages.
- **755**: owner 4+2+1, the others 4+1, read and run. Good for programs.
- Everything for the owner only is **700**.

It is a sum because each number has exactly one meaning: 1, 2 and 4 are single bits.
:::

## The program that can do everything

One user may do anything: **root** on Mac and Linux, **administrator** on Windows. `sudo` means "do this one thing as root".

::: idea Least privilege for programs
Run a program with the rights it needs, and not with the rights you have. If it is fooled, the attacker gets **its** rights.
:::

That is why a web server gets a user of its own that owns nothing else. If somebody breaks in through the web page, they are that poor user, and not you.

## A safe way to write a secret file

::: predict What is wrong here?
```python plain unsafe
import os
with open("key.txt", "w") as f:       # created with normal rights
    f.write("4417")
os.chmod("key.txt", 0o600)            # locked a moment later
```
---
For a short moment the file exists and everybody can read it. A program that waits for exactly that moment wins. Such a gap between two steps is called a **race condition**. Create the file locked from the start:

```python run
import os, stat
fd = os.open("key.txt", os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
with os.fdopen(fd, "w") as f:
    f.write("4417")
print(stat.filemode(os.stat("key.txt").st_mode))
```
`O_EXCL` also refuses to continue if somebody already put a file with that name there.
:::

::: exercise Find what is open
Write a program that walks through a folder and lists files that everyone may change.
---
```python run
import os, stat
from pathlib import Path

for name, mode in [("notes.txt", 0o644), ("prices.txt", 0o666), ("key.txt", 0o600)]:
    Path(name).write_text("x")
    os.chmod(name, mode)

for path in sorted(Path(".").rglob("*.txt")):
    if path.stat().st_mode & stat.S_IWOTH:
        print("everyone can change", path)
```
Try it on your own project folder. You may be surprised.
:::

::: quiz A photo app that you installed is taken over by an attacker. Which files are in danger?
- [ ] Only the photos
- [x] On many systems, everything your user can read, unless the system puts the app in a sandbox
- [ ] Only files the app created
---
Phones give each app its own small area. Classic desktop programs often have all of your rights. A [sandbox](@sandboxing) makes that area small again.
:::

::: recap
- A program has the rights of whoever runs it.
- Read, write, run: for the owner, the group, everyone.
- Create secret files locked. Do not lock them afterwards.
- Give a service its own user, with little to lose.
:::
