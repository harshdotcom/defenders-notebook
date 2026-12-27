---
title: Requests in somebody else's name
lead: Your browser and your server both run errands for others. An attacker who cannot get in asks one of them to go.
---
## The browser that means well

Your browser adds the cookie for a site to **every** request to that site, no matter which page caused the request.

So another page can contain a form that sends itself to your shop. The other page cannot **read** the answer, because browsers keep pages of different sites apart (the **same-origin policy**). But the request has already arrived. The browser brings the cookie along, and the shop sees an order from you. This is **cross-site request forgery**, CSRF.

```sketch w=600 h=185 alt="Asha visits an attacker's page. That page makes her browser send a request to the shop, and the browser adds her cookie."
box(4,20,162,54,"stranger's page",{c:'mut',fill:'mut',tc:'ink'}); arrow([170,47],[236,47],{c:'mut'}); person(270,96,"Asha's browser"); arrow([300,52],[436,52],{c:'mut',label:'"change phone"'}); text(330,86,'+ her cookie',{size:18,c:'own'}); box(440,20,140,54,'the shop',{c:'ref',fill:'ref',tc:'ink'}); text(12,168,'the shop recognises her, but she never wanted this',{size:18,c:'soft'})
```

Two defences work together.

**First:** `SameSite=Lax` or `Strict` on the cookie. Then the browser leaves the cookie out when another site sends a form.

**Second:** a random value in your own form that the other page cannot know.

```python run type
import hmac, secrets

server_key = secrets.token_bytes(32)

def form_token(session):
    return hmac.digest(server_key, session.encode(), "sha256").hex()

def change_phone(session, form):
    if not hmac.compare_digest(form.get("token", ""), form_token(session)):
        return "refused: this did not come from our form"
    return f"phone is now {form['phone']}"

session = "asha-session-8f3a"
print(change_phone(session, {"phone": "222", "token": form_token(session)}))
print(change_phone(session, {"phone": "999"}))
```

And never let a **GET** request change anything. A picture address is enough to cause one.

## The server that means well

Meera's shop shows a preview for links: you give an address, and the **server** fetches the page. Useful, but the server stands **inside** the wall.

::: predict Which of these addresses should a preview service fetch?
1. `https://tea.example/menu`
2. `http://127.0.0.1:5432/`
3. `http://192.168.1.10/camera`
4. `http://169.254.169.254/`
---
Only the first. Number 2 is the server itself, with a database that trusts it. Number 3 is a device in the office. Number 4 is special: at several cloud companies, a machine can ask this address for information about itself, in the past including its passwords. This attack is **server-side request forgery**, SSRF.
:::

Checking the text of the address is not enough, because a harmless name can lead to a private number. Look up the name, and check the **number**:

```python run type
import ipaddress
from urllib.parse import urlsplit

phone_book = {"tea.example": "203.0.113.80", "nice.example": "127.0.0.1", "cam.example": "192.168.1.10"}

def private(address):
    ip = ipaddress.ip_address(address)
    return ip.is_private or ip.is_loopback or ip.is_link_local

def may_fetch(url):
    parts = urlsplit(url)
    if parts.scheme != "https":
        return "refused: https only"
    number = phone_book.get(parts.hostname, parts.hostname)     # a real program asks DNS here
    try:
        if private(number) and not number.startswith("203.0.113."):
            return f"refused: {number} is inside"
    except ValueError:
        return "refused: unknown name"
    return f"ok, connect to exactly {number}"

for url in ["https://tea.example/menu", "https://nice.example/", "https://cam.example/", "https://169.254.169.254/"]:
    print(f"{url:<28}{may_fetch(url)}")
```

(The numbers that start with `203.0.113.` are reserved for examples in books. Python counts them as private, so our toy makes an exception.)

::: trap Look once, use that
If you check the name and then let another function look it up **again**, the answer may have changed in between. Connect to the number you checked. And check every redirect in the same way.
:::

The strongest defence does not depend on clever code: put the preview service on a machine that **cannot** reach anything inside.

::: exercise One word for both
CSRF and SSRF have the same pattern. Somebody without rights asks somebody with rights to do something. In 1988 this got the name **the confused deputy**. Find a third example outside computers.
---
A stranger asks the caretaker to "please open flat 12, I am the nephew". The caretaker has the keys and good intentions. The solution is the same as well: the helper must ask **on whose behalf** and with what right, instead of using their own keys for everyone.

Remember the name. AI agents are the most helpful and the most easily confused deputies ever built, and [part 3](@agents) is about them.
:::

::: quiz Why does the random token in the form stop CSRF?
- [ ] It encrypts the form
- [x] A foreign page cannot read our page, so it does not know the token
- [ ] It makes the cookie secret
---
Browsers let pages send requests to other sites, but they do not let them read the answers.
:::

::: recap
- CSRF: a foreign page uses your browser and your cookie.
- SSRF: a visitor uses your server and its place inside the wall.
- Defences: `SameSite`, form tokens, checked numbers, no way inside.
- The pattern is called the confused deputy.
:::
