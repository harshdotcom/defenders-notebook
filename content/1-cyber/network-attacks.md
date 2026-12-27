---
title: Listening, lying and flooding
lead: Three things can be done to a conversation on a network. Each one has a clear answer.
---
## Listening

On a shared network, others may see your packets. With plain HTTP they can read everything.

```sketch w=600 h=165 alt="Between the phone and the server sits a listener. With HTTP the listener reads pin equals 4417. With HTTPS the listener sees noise."
person(36,110,'you'); box(500,54,90,54,'server',{c:'ref',fill:'ref',tc:'ink'}); arrow([60,66],[496,66],{c:'heap'}); arrow([60,100],[496,100],{c:'ok'}); text(74,56,'http:  pin=4417',{mono:true,size:16,c:'mut'}); text(74,124,'https: 9f#k2..x',{mono:true,size:16,c:'ok'}); person(380,160,'',{c:'mut'}); text(404,140,'listener',{size:18,c:'mut'})
```

**Answer:** encryption, all the time. With HTTPS the café still sees **which** site you visit and how much you send, but not what. That is why "never use public Wi-Fi" is old advice. Today it is "never click through a certificate warning, least of all on public Wi-Fi".

## Lying

On a local network, a machine asks aloud: "who has the address of the router?" Anyone can answer. If the attacker answers first, your packets go to them, and they pass them on. This is a **machine in the middle**.

Read and pass on is listening. Read, change and pass on is worse.

**Answer:** again encryption, but with **proof of identity**. A secret talk with the wrong person is still a talk with the wrong person. Part 2 spends [a whole lesson](@certificates) on this proof.

## Flooding

If you cannot get in, you can still stand in the doorway. **Denial of service** means using up something the server has only a little of: connections, memory, time, money. If many computers do it together, it is called **DDoS**, distributed denial of service.

The clever version uses a small question that costs a lot to answer.

::: predict Which request hurts more?
```python run
def work(n):                         # compares every order with every other order
    return n * n

for name, requests, n in [("10,000 people open the home page", 10_000, 1),
                          ("10 people ask for a report on 5,000 orders", 10, 5_000)]:
    print(f"{requests * work(n):>12,} steps  {name}")
```
---
Ten requests cost 25,000 times as much as ten thousand. Counting visitors would not show it. Look for places where a little input makes a lot of work.
:::

## A limit in twenty lines

The usual defence is a **token bucket**. Each visitor has a bucket with a few tokens. A request costs one. The bucket refills slowly.

```python run type
class Bucket:
    def __init__(self, size, per_second):
        self.size, self.per_second = size, per_second
        self.tokens, self.last = size, 0.0

    def allow(self, now):
        self.tokens = min(self.size, self.tokens + (now - self.last) * self.per_second)
        self.last = now
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False

visitor = Bucket(size=3, per_second=1)
times = [0.0, 0.1, 0.2, 0.3, 0.4, 1.5, 1.6, 5.0]
print([(t, "ok" if visitor.allow(t) else "wait") for t in times])
```

A person never notices a limit like this. A program that tries passwords does.

::: trap Limit per what?
If you count per address, an attacker with a thousand addresses gets a thousand buckets, and a whole school behind one address shares a single one. Count per account, per session **and** per address.
:::

## Against very large floods

When a hundred thousand machines send junk at the same time, your own limit does not help, because the line to your server is already full. That needs somebody with a bigger line in front of you: a hosting or content delivery company that filters. Arrange it before you need it.

## Walls inside

In the old picture there is a strong wall outside, and inside everybody trusts everybody. One bad file on one laptop, and the picture is over. The newer idea is called **zero trust**: being inside is no reason to be trusted. Every service asks again who you are, and each network can only reach what it needs.

::: exercise Draw Meera's network
The shop has a payment terminal, a laptop with the accounts, a camera, and Wi-Fi for guests. Today they are all on one network. The camera is five years old and never gets updates. Which walls would you add?
---
Three networks are enough: **guests** (internet only), **things** (camera, only to its recorder) and **business** (terminal and laptop). Nothing may start a connection from "things" or "guests" into "business".

If the camera is taken over, the attacker is alone with the camera. Many home routers can do the first step with one switch called "guest network".
:::

::: quiz You use HTTPS on a hotel network. What can the hotel still see?
- [ ] Nothing at all
- [x] Which sites you connect to, when, and how much data flows
- [ ] The pages and the passwords
---
The content is protected. The envelope is not.
:::

::: quiz Encryption without checking who is on the other side protects against
- [x] somebody who only listens
- [ ] somebody who sits in the middle
- [ ] both
---
The one in the middle can hold two encrypted conversations, one with each side.
:::

::: recap
- Listening: encrypt. Lying: demand proof of identity. Flooding: limits, and help from outside.
- Look for small requests that cause a lot of work.
- Walls inside keep one lost device from becoming all of them.
:::
