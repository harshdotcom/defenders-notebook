---
title: Second factors and passkeys
lead: A password can be copied without anyone noticing. A second factor makes the copy useless, and the best ones cannot be given away even by mistake.
---
## Something you know, have, or are

- **Know:** a password, a PIN.
- **Have:** a phone, a key.
- **Are:** a fingerprint, a face.

Two of the **same** kind are not two factors. A password and "your first pet's name" are both things that can be written down and copied.

## The six digits, taken apart

An app on your phone shows a new six-digit code every 30 seconds. No message is sent. The phone and the server share a secret, and both mix it with the **time**.

```sketch w=600 h=175 alt="Phone and server hold the same secret and read the same clock. Both compute the same six digits."
box(10,20,150,50,'secret',{c:'own',fill:'own',tc:'ink'}); box(10,92,150,50,'time / 30',{c:'soft',tc:'ink'}); arrow([164,45],[216,70]); arrow([164,117],[216,92]); box(220,56,90,50,'mix',{c:'soft',tc:'ink'}); arrow([314,81],[366,81]); box(370,56,110,50,'755 224',{c:'ok',fill:'ok',tc:'ink',mono:true,size:18}); text(12,166,'the phone and the server do the same sum, each on its own',{size:18,c:'soft'})
```

The whole method, from the public standard [RFC 6238](https://www.rfc-editor.org/rfc/rfc6238), is this short:

```python run type
import hmac, struct

def code(secret, seconds):
    counter = struct.pack(">Q", seconds // 30)         # the time, in steps of 30 seconds
    mixed = hmac.digest(secret, counter, "sha1")
    start = mixed[-1] % 16                             # the last byte says where to cut
    number = int.from_bytes(mixed[start:start + 4], "big") % 2**31
    return f"{number % 1_000_000:06d}"

secret = b"12345678901234567890"                       # the test secret from the standard
print(code(secret, 59))
print(code(secret, 60), code(secret, 89))
```

For 59 seconds the standard's own table gives `94287082` with eight digits. Ours are the last six: `287082`. When a program reproduces a published example, you know that you built the right thing.

## How it is still stolen

::: predict Asha has a strong password and a six-digit code. She types both into a page that looks exactly like her bank. Is she safe?
---
No. The fake page passes both on to the real bank **within the 30 seconds**, and logs in as her. The code proved that Asha has her phone. It did not prove that she was talking to the bank.
:::

Three more weak spots:

- **Codes by text message** can be redirected when somebody persuades the phone company to move the number.
- **Push messages** ("Is it you? Yes / No") on the phone: attackers send it forty times at night, until a tired person presses yes. Good apps now ask you to type a number shown on the login page.
- **After the login**, a stolen cookie skips it all. See [Sessions](@sessions).

## Passkeys: a proof that knows where it is

A **passkey** is a pair of keys. The private one stays in your device. The public one is at the service. To log in, the service sends a random question, and the device signs it.

The decisive detail: the browser adds **the name of the site** to what is signed. Here it is in small, with a seal in place of the signature:

```python run type
import hmac, secrets

keys = {"bank.example": secrets.token_bytes(32)}       # the device keeps one key per site

def device_answers(site_in_the_address_bar, question):
    key = keys.get(site_in_the_address_bar)
    if key is None:
        return None                                    # "I have never been here"
    return hmac.digest(key, site_in_the_address_bar.encode() + question, "sha256")

question = secrets.token_bytes(16)
print("real site:", device_answers("bank.example", question) is not None)
print("fake site:", device_answers("bank-login.test", question) is not None)
```

Asha can be fooled by a page that looks right. Her device does not look at the page. It compares the name, and for the fake name it has no key. This is called **phishing-resistant**, and it is the largest single step an ordinary person can take.

Is anyone using this? The FIDO Alliance, which looks after the standard, estimated **7 billion** passkeys in use in October 2026. [[reported]] ([FIDO Alliance](https://fidoalliance.org/7-billion-passkeys-and-counting-the-next-chapter-of-passwordless-authentication/))

::: exercise Put them in order
From weakest to strongest: password and code from an app; password only; passkey; password and code by text message.
---
Password only, then password with a text message, then password with an app, then a passkey. But do not turn down the second one because the fourth exists. Any second factor stops the simple attacks with leaked lists.
:::

::: trap The way back in
A house with a steel door and an open window is an open house. If "I lost my phone" sends a link to an old mail account with a weak password, then **that** is your real login. Check the recovery options of your most important accounts today, and keep the recovery codes on paper.
:::

::: quiz What makes a passkey resistant to fake pages?
- [ ] It is longer than a password
- [x] The device only answers for the site the key belongs to
- [ ] It changes every 30 seconds
---
The check is made by a machine that does not care how convincing the page looks.
:::

::: recap
- A second factor has to be of a different kind.
- Six-digit codes are a shared secret mixed with the time, and they can be passed on by a fake page.
- Passkeys answer only to the right name.
- Recovery is part of the login.
:::
