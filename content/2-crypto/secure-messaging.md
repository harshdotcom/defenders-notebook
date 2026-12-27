---
title: Messengers that forget
lead: A chat can last for years. How do you arrange it so that a thief who gets your phone today can read neither last month nor next month?
---
## End to end

With TLS, the line to the server is protected. But the **server** can read everything. **End-to-end encryption** means: only the two phones have the keys. The server carries boxes that it cannot open.

```sketch w=600 h=165 alt="Transport encryption: the server in the middle sees the text. End to end: the server sees only a locked box."
text(12,24,'to the server',{size:18,c:'soft'}); person(170,70,''); box(270,16,110,44,'reads it',{c:'mut',fill:'mut',tc:'ink',size:18}); person(480,70,''); arrow([190,38],[266,38],{c:'ok'}); arrow([384,38],[460,38],{c:'ok'});
text(12,112,'end to end',{size:18,c:'soft'}); person(170,158,''); box(270,104,110,44,'carries it',{c:'ref',fill:'ref',tc:'ink',size:18}); person(480,158,''); arrow([190,126],[266,126],{c:'own'}); arrow([384,126],[460,126],{c:'own'}); lock(228,112,'own',.8); lock(424,112,'own',.8)
```

## A key for every message

If one key protects the whole chat, then one theft opens it all. So use each key only **once**, and make the next one from it with a hash. A hash cannot go back.

```python run type
import hmac

def step(chain):
    message_key = hmac.digest(chain, b"message", "sha256")
    next_chain = hmac.digest(chain, b"chain", "sha256")
    return message_key, next_chain

chain = b"agreed at the beginning"
for number in range(1, 5):
    key, chain = step(chain)
    print(f"message {number}: key {key.hex()[:12]}   chain is now {chain.hex()[:12]}")
print("a thief who comes now has only the last chain value")
```

This is a **ratchet**, a wheel that turns only forward. After sending, the old key is deleted. A thief who takes the phone after message 4 cannot compute the keys 1 to 4. That is [forward secrecy](@diffie-hellman).

::: predict The thief copied the chain value and went away. You keep chatting. Can the thief read message 5?
---
Yes, and 6, and 7, for ever, because from the chain everything after it can be computed. The ratchet protects the past, but not the future. Something **new** has to come in that the thief does not know.
:::

## Healing

So with their messages, both sides also send fresh [Diffie-Hellman](@diffie-hellman) values, all the time. The result is mixed into the chain. The thief sees the public values, but does not know the new secrets. After one round trip, the chat is safe again.

```python run type toy
import hmac, secrets
p, g = 2**127 - 1, 3                                    # small, for learning only

chain_real = chain_thief = b"stolen just now"
a, b = secrets.randbelow(p), secrets.randbelow(p)       # fresh secrets on both phones
A, B = pow(g, a, p), pow(g, b, p)                       # visible to the thief

fresh = pow(B, a, p).to_bytes(16, "big")
chain_real = hmac.digest(chain_real, fresh, "sha256")
chain_thief = hmac.digest(chain_thief, b"cannot compute it", "sha256")
print("the thief can still follow:", chain_real == chain_thief)
```

Both wheels together are the **Double Ratchet**, made for the Signal messenger and used today in several large ones. ([specification](https://signal.org/docs/specifications/doubleratchet/)) The property that a chat becomes safe again after a theft is called **post-compromise security**.

## What it does not protect

- **The ends.** Whoever can see your unlocked screen reads along. So does malware.
- **The backup.** If chats are copied to the cloud without encryption, the lock on the way was for nothing.
- **Who and when.** The server knows who writes to whom and how often. That can say a great deal.
- **The person on the other side.** Any message can be photographed or passed on.

::: hand Check the number
Many messengers show a "safety number" with 60 digits. What is it, and how do you use it?
---
It is a fingerprint of the two public keys. Read it to each other in person, or over a channel where you recognise the voice. If both see the same number, nobody sits in the middle. If it changes, ask: a new phone, or a new listener? Almost nobody does this. For people at risk, it is worth the two minutes.
:::

::: exercise Letters out of order
Messages can arrive late: 1, 2, 4, and then 3. The receiver has already turned the wheel to 4. What must the receiver do to be able to open number 3, and what is the danger?
---
When 4 arrives, compute the key for 3 on the way and **keep** it until 3 comes. The danger: somebody claims to send message number 1,000,000,000, and the phone computes for hours. So real programs only skip a limited number, and they delete kept keys after some time. You see [flooding](@network-attacks) even here.
:::

::: quiz A thief copies all keys from your phone. Which messages can the thief read with a double ratchet?
- [ ] All old ones
- [x] At most those until both sides have mixed in fresh secrets again, plus whatever is stored on the phone
- [ ] All future ones
---
The keys for old messages are gone. But if the **texts** are still on the phone, the thief reads them there. Disappearing messages help with that.
:::

::: recap
- End to end: the server carries boxes and cannot open them.
- The hash wheel protects the past, fresh key exchange heals the future.
- Screens, backups and the list of contacts stay outside the protection.
:::
