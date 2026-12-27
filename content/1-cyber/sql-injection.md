---
title: Injection, when data becomes a command
lead: A program builds a sentence out of its own words and a stranger's words. If the reader cannot tell them apart, the stranger gives the orders.
---
## A dictated letter

Imagine dictating to somebody who writes down everything: "Dear Asha, thank you. *New paragraph.* Pay Ravi 500." Did you want the words "new paragraph" in the letter, or was it an instruction? The writer has to guess, because words and instructions come over the **same channel**.

Computers have the same problem everywhere. The most famous case is the database.

## Watch it happen

Databases are asked questions in a language called SQL. This runs on a small database in memory, on your machine.

```python run type unsafe
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, phone TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("asha", "111"), ("ravi", "222"), ("meera", "333")])

def find(name):
    question = f"SELECT name, phone FROM users WHERE name = '{name}'"
    print(question)
    return db.execute(question).fetchall()

print(find("asha"))
print(find("' OR '1'='1"))
```

::: trace One quote mark changes the meaning
```python run
name = "' OR '1'='1"
print("... WHERE name = '" + name + "'")
```
@ 2 | The program means this: everything between the two quote marks is **data**.
```sketch w=600 h=120 alt="The query with a slot for data between two quotes."
text(10,60,"WHERE name = '",{mono:true,size:22}); box(212,34,170,40,'data goes here',{c:'heap',fill:'heap',tc:'ink'}); text(390,60,"'",{mono:true,size:22}); text(10,104,'the program wrote the plain part, the visitor fills the box',{size:17,c:'soft'})
```
@ 1 | The visitor's text starts with a quote mark. It **closes** the box early.
```sketch w=600 h=120 alt="The visitor's first character is a quote that closes the string."
text(10,60,"WHERE name = '",{mono:true,size:22}); text(204,60,"'",{mono:true,size:22,c:'mut'}); arrow([240,96],[214,70],{c:'mut'}); text(246,106,'the box is closed already',{size:18,c:'mut'})
```
@ 2 | Everything after it is no longer data. It is part of the question: "or 1 equals 1", which is always true. So every row fits.
```sketch w=600 h=120 alt="The rest of the text becomes part of the command."
text(10,60,"WHERE name = '",{mono:true,size:22}); text(204,60,"' OR '1'='1",{mono:true,size:22,c:'mut'}); text(352,60,"'",{mono:true,size:22}); line(218,72,352,72,{c:'mut',sw:3}); text(150,106,'the visitor wrote part of the command',{size:18,c:'mut'})
```
:::

## The fix is not a filter

A first idea: remove quote marks. Then Mr. O'Brien cannot register, and the next trick needs no quote mark. You cannot list all bad inputs.

The real fix is to use **two channels**: the command goes one way, the data another.

```python run type
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, phone TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("asha", "111"), ("ravi", "222"), ("o'brien", "444")])

def find(name):
    return db.execute("SELECT name, phone FROM users WHERE name = ?", (name,)).fetchall()

print(find("asha"))
print(find("' OR '1'='1"))
print(find("o'brien"))
```

The `?` is a place for data. The database has already understood the command before it sees the data, so the data cannot change it. This is called a **parameterised query**. It is shorter, faster, and it ends the problem.

::: idea The rule behind all injections
Never build a command by gluing in text from outside. Send commands and data separately.
:::

::: exercise Sort by any column
You cannot use `?` for the name of a column. A page lets visitors sort by name or phone. Make it safe.
---
```python run
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, phone TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("ravi", "222"), ("asha", "999")])

columns = {"name": "name", "phone": "phone"}          # what the visitor says: what we write

def users(sort):
    if sort not in columns:
        raise ValueError("unknown column")
    return db.execute(f"SELECT name FROM users ORDER BY {columns[sort]}").fetchall()

print(users("name"), users("phone"))
```
The visitor only **chooses** from our list. Nothing they typed ends up in the command.
:::

::: note Second line of defence
Let the web program use a database account that may only read and write its own tables. If a hole remains, the thief cannot delete everything. That is [least privilege](@design-principles) again.
:::

You will meet this lesson twice more: in the browser, as [cross-site scripting](@xss), and in part 3, as [prompt injection](@prompt-injection). In the last case, nobody has found the `?` yet.

::: quiz Why is a parameterised query safe?
- [ ] It removes dangerous characters
- [x] The data travels separately and is never read as part of the command
- [ ] It encrypts the data
---
Nothing is removed or changed. A name such as O'Brien works without special care.
:::

::: recap
- Injection: data and commands share one channel, and the reader cannot tell them apart.
- Filters lose. Separate channels win.
- Where separation is impossible, let visitors choose from your own list.
:::
