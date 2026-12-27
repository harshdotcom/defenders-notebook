---
title: Scripts in the wrong place
lead: A comment on a page is harmless text, until the browser reads it as a program. Then a stranger's code runs with the visitor's login.
---
## A comment that is not a comment

Pages are written in HTML. The browser reads `<b>` as "bold", and `<script>` as "run this program".

```python run type unsafe
comments = ["Nice tea!", "<script>alert('hello from a stranger')</script>"]

page = "<h1>Comments</h1>"
for c in comments:
    page += f"<p>{c}</p>"
print(page)
```

The second comment is now part of the page. Every visitor's browser would run it. This is **cross-site scripting**, XSS for short, and it is injection once more: data and commands in the same text.

```sketch w=600 h=200 alt="A stranger leaves a comment with a script. The shop stores it. Meera's browser loads the page and runs the script with Meera's rights."
person(40,96,'stranger',{c:'mut'}); arrow([66,56],[196,56],{c:'mut',label:'comment'}); box(200,30,130,54,"the shop's\npage",{c:'ref',fill:'ref',tc:'ink'}); arrow([334,56],[446,56],{c:'mut',label:'the page'}); person(490,96,'Meera'); text(330,146,'her browser runs it, as her',{size:19,c:'mut'}); text(12,186,'the browser cannot know who wrote which part of the page',{size:18,c:'soft'})
```

What can such a script do? Everything the page can do for that visitor: read what is shown, press buttons, send orders. If Meera is the one who looks, then with the owner's rights.

## The fix: say "this is only text"

HTML has a way to write a sign without its special meaning. `<` is written as `&lt;`.

```python run type
from html import escape

comments = ["Nice tea!", "<script>alert('hello')</script>", "2 < 3 & 5 > 4"]
for c in comments:
    print(f"<p>{escape(c)}</p>")
```

The reader sees exactly what was typed, and the browser runs nothing. This is called **escaping**, or output encoding. Do it at the moment of **writing** into the page, not when the comment comes in, because the right way depends on the place.

::: predict The same escape in another place. Is this safe?
```python run unsafe
from html import escape
link = "javascript:alert(1)"
print(f'<a href="{escape(link)}">my page</a>')
```
---
No. Nothing in this text needed escaping, and yet the address starts a script when somebody clicks. In a link you must check something else: that it begins with `https://`.

```python run
from urllib.parse import urlsplit

def safe_link(url):
    return url if urlsplit(url).scheme in {"https", "http"} else "#"

print(safe_link("javascript:alert(1)"), safe_link("https://tea.example"))
```
:::

So: let a tool do it. Modern page templates escape by themselves, and they know the place. The dangerous spots are where someone switches it off. In React that is called `dangerouslySetInnerHTML`, a name that tells you what to think of it.

## The second wall

A **Content Security Policy**, CSP, tells the browser which scripts belong here:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'
```

With this header, the browser runs only scripts that come as files from your own site. A script inside a comment stays quiet, even if you forgot to escape it. And with `HttpOnly` on the [session cookie](@sessions), no script can read it.

::: exercise A mark-up for guests
Visitors may use `*word*` for bold. Nothing else. Write it so that no script can slip through.
---
```python run
import re
from html import escape

def show(text):
    text = escape(text)                                    # first make everything harmless
    return re.sub(r"\*([^*]+)\*", r"<b>\1</b>", text)     # then add only what we allow

print(show("The *best* tea <script>x</script>"))
```
The order matters. The other way round, `escape` would also break our own `<b>`, and somebody would "fix" it by removing the escape.
:::

::: quiz Where is the right place to escape?
- [ ] When the comment is saved in the database
- [x] When it is written into a page, for exactly that place
- [ ] In the visitor's browser
---
The same comment may later go into a mail, a file or an app, and each has its own rules. Keep the original, and escape on the way out.
:::

::: recap
- XSS: a stranger's text runs as a program in the visitor's browser.
- Escape on output, for the place you write into. Let the template do it.
- Links need a check of their own.
- A Content Security Policy is the second wall.
:::
