---
title: Your masterpiece
lead: Now you put everything together. You take one real thing that belongs to you, and you go through all five parts with it.
---
## Choose

Take something **real and small** that you own or are allowed to work on: your website, a program of yours, your home network, a club's membership list, a small robot. If you have nothing suitable, take the [notes program](@project-notes) from part 1.

::: trap The rule from the first day still holds
Only your own things, or with written permission. ([The rules](@rules)) That includes the school's network and the friend's website.
:::

## Eight steps

Each step has a result that you can show to somebody.

| | Do | Result | Part |
|---|---|---|---|
| 1 | Draw it: parts, connections, people | One picture | [Threat model](@threat-model) |
| 2 | What is worth protecting, from whom? | Three lines | [Threat model](@threat-model) |
| 3 | Go through STRIDE for each arrow | A list with at least 10 dangers | [Threat model](@threat-model) |
| 4 | Repair the three worst, with a test for each | Tests that failed before | [Testing](@testing) |
| 5 | List all cryptography and all keys | A table | [Crypto plan](@crypto-plan) |
| 6 | If there is AI in it: the three questions, a gate | A drawing with walls | [Agents](@agents) |
| 7 | Restore it from a backup, with a stopwatch | A time in minutes | [Backups](@ransomware-backups) |
| 8 | Write the page of signs | Five lines | [Scenarios](@scenarios) |

## Write the report

The report is **two pages**. It is the most useful skill for a job in this field. A good finding looks like this:

> **Anyone can read other people's notes** (serious)
> **What:** the address `/note/17` shows the note without asking whose it is.
> **How I saw it:** logged in as Asha, opened number 17, which belongs to Ravi. Picture 3.
> **What it means:** each of the 40 users can read all notes.
> **Repair:** compare the owner on the server, in one place. Done on 12 January, test `test_only_owner_reads`.
> **Still open:** the export function has the same weakness.

Notice what is missing: big words. It says what, how, consequence, repair.

```python run type
finding = {"title": "Anyone can read other people's notes", "what": "/note/17 does not ask for the owner",
           "seen": "logged in as Asha, opened Ravi's note", "means": "40 users can read everything",
           "repair": "compare the owner on the server", "test": "test_only_owner_reads", "open": "export"}

def problems(f):
    out = [f"'{k}' is missing" for k in ("title", "what", "seen", "means", "repair", "test") if not f.get(k)]
    out += [f"empty word: {w}" for w in ("catastrophic", "military-grade", "unhackable") if w in str(f).lower()]
    return out or ["ready to send"]

print(problems(finding))
print(problems({"title": "Catastrophic hole!!", "what": "bad login"}))
```

## Rate yourself

Give 0, 1 or 2 points for each line. From 12 on, you may be proud.

- Somebody else understands my drawing without an explanation.
- I found at least one danger that I did not know before.
- Each repair has a test that failed before.
- No key is in the code or in its history.
- I know how long a restore takes, because I measured it.
- I can say what I did **not** look at.
- My report has no word that I could not prove.
- There is a date on which I will look again.

The sixth line is the sign of a professional. Beginners say "it is safe". Professionals say "I looked at these five things, and not at those two".

::: exercise Let somebody break it
Ask a friend to look at your work, with your **written** permission: what, when, what not. What do they find within an hour?
---
They will find something. That is not a defeat. You have just learned what every large company pays a lot of money for: somebody who looks with other eyes. Thank them, repair it, and write the test.
:::

::: quiz Which sentence belongs at the end of a good report?
- [ ] "The system is now secure."
- [x] "Not examined: the payment provider and the phone app."
- [ ] "No attacker will get in here."
---
It tells the reader where they still have to be careful.
:::

::: recap
- One real thing, eight steps, two pages.
- What, how seen, meaning, repair, test.
- Say what you did not look at.
:::
