---
title: Injection into commands and file names
lead: The same mistake in two more places. A file name can walk out of its folder, and a small note can start a program.
---
## A name with a semicolon

A page makes thumbnails. It asks the system to run a small program with the name of the picture.

```python run unsafe
import subprocess

def describe(name):
    done = subprocess.run(f"echo picture: {name}", shell=True, capture_output=True, text=True)
    return done.stdout

print(describe("cat.png"))
print(describe("cat.png; echo I run on your server"))
```

`shell=True` gives the text to a **shell**, a program that understands commands. For a shell, a semicolon means "and then do this". The visitor just ran a command of their own. Here it only prints a line.

The fix is known already: separate channels. Give the program and its arguments as a **list**, and leave the shell out.

```python run type
import subprocess

def describe(name):
    done = subprocess.run(["echo", "picture:", name], capture_output=True, text=True)
    return done.stdout

print(describe("cat.png; echo I run on your server"))
```

Now the semicolon is only a strange character in a strange name.

::: trap One more hole
A name that starts with a dash, such as `-n`, can be read as an **option** by the program. Many programs accept `--`, which means "only names from here on". Or refuse such names.
:::

## A name with two dots

In file paths, `..` means "one folder up".

```sketch w=600 h=190 alt="A folder shop contains a folder uploads and a file secrets.txt. The path uploads, dot dot, secrets.txt goes up and out of the uploads folder."
box(20,20,120,42,'shop',{c:'soft',tc:'ink'}); box(180,20,130,42,'uploads',{c:'ref',fill:'ref',tc:'ink'}); box(180,100,130,42,'secrets.txt',{c:'own',fill:'own',tc:'ink'}); box(370,20,120,42,'cat.png',{c:'heap',fill:'heap',tc:'ink'}); line(142,41,178,41); line(312,41,368,41); line(160,41,160,121); line(160,121,178,121); arrow([240,66],[240,96],{c:'mut'}); text(258,88,'../secrets.txt',{mono:true,size:17,c:'mut'}); text(20,176,'two dots walk out of the folder',{size:18,c:'soft'})
```

```python run unsafe
from pathlib import Path
Path("uploads").mkdir()
Path("uploads/cat.txt").write_text("meow")
Path("secrets.txt").write_text("the safe code is 4417")

def show(name):
    return Path("uploads", name).read_text()

print(show("cat.txt"))
print(show("../secrets.txt"))
```

::: predict Somebody "fixes" it by removing `../`. What does this name become?
```python run unsafe
def clean(name):
    return name.replace("../", "")

print(clean("....//secrets.txt"))
```
---
Removing the inner part puts the outer pieces together, and a new `../` appears. Filters that change the input create inputs nobody has checked.
:::

The dependable way: work out where the path **really** leads, and then ask if that is inside the folder.

```python run type
from pathlib import Path
Path("uploads").mkdir()
Path("uploads/cat.txt").write_text("meow")
Path("secrets.txt").write_text("the safe code is 4417")
base = Path("uploads").resolve()

def show(name):
    path = (base / name).resolve()               # follow every "..", and links too
    if not path.is_relative_to(base):
        return "refused"
    return path.read_text()

for name in ["cat.txt", "../secrets.txt", "....//secrets.txt/../../../secrets.txt", "/etc/hostname"]:
    print(name, "->", show(name))
```

Do you recognise it? First tidy, then check, then use what you checked. It is the rule from [Bits and bytes](@bytes).

::: note Even better: no names from outside
Give each upload a number of your own, and keep the visitor's name in a database only for display. Then there is no path to attack.
:::

::: exercise Unpack safely
A zip file is a list of names with contents. The names were chosen by whoever made it. Write a check that refuses a zip file with a name that would leave the folder.
---
```python run
import io, zipfile
from pathlib import Path

def make(names):
    data = io.BytesIO()
    with zipfile.ZipFile(data, "w") as z:
        for n in names:
            z.writestr(n, "x")
    return data

def check(data, folder):
    base = Path(folder).resolve()
    with zipfile.ZipFile(data) as z:
        bad = [n for n in z.namelist() if not (base / n).resolve().is_relative_to(base)]
    return f"refused: {bad}" if bad else "ok"

print(check(make(["a.txt", "b/c.txt"]), "out"))
print(check(make(["a.txt", "../../start.sh"]), "out"))
```
Python's own `extractall` for zip files already cleans such names. Many other tools and languages did not, and this mistake got a name: **zip slip**. Also check the total size, because a small zip file can unpack to a mountain.
:::

::: quiz What do SQL injection, command injection and path traversal have in common?
- [ ] They all need a database
- [x] Text from outside changes the meaning of something the program does
- [ ] They all happen in the browser
---
One idea, three places. If you remember the idea, you will recognise the fourth place yourself.
:::

::: recap
- Start programs with a list of arguments, never through a shell with foreign text.
- Work out the real path first, then check that it is inside.
- Do not repair bad names. Refuse them, or do not use names from outside at all.
:::
