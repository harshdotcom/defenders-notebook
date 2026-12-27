---
title: Names on the internet
lead: People remember names, machines need numbers. Whoever answers the question "what is the number of this name?" decides where you end up.
---
## The phone book that nobody owns

**DNS** turns `shop.example` into an address. No single machine knows all names. Your computer asks a **resolver**, and that one asks its way down from the end of the name.

::: trace How shop.example is found
```python run
book = {
    ".": {"example": "ask the example server"},
    "example": {"shop.example": "ask the shop's server"},
    "shop.example": {"address": "203.0.113.9"},
}
name = "shop.example"
print(book["."]["example"])
print(book["example"][name])
print(book[name]["address"])
```
@ 7 | The resolver starts at the **root** and asks: who knows about names that end in "example"?
```sketch w=600 h=150 alt="The resolver asks the root."
box(10,50,120,50,'resolver',{c:'ref',fill:'ref',tc:'ink'}); box(440,8,150,40,'root',{c:'heap',fill:'heap',tc:'ink'}); box(440,56,150,40,'example',{c:'soft',tc:'ink'}); box(440,104,150,40,"shop's server",{c:'soft',tc:'ink'}); arrow([134,66],[436,30],{label:'who knows "example"?',ly:-8})
```
@ 8 | The root sends it one step further down. The server for "example" knows who is responsible for the shop.
```sketch w=600 h=150 alt="The resolver asks the example server."
box(10,50,120,50,'resolver',{c:'ref',fill:'ref',tc:'ink'}); box(440,8,150,40,'root',{c:'soft',tc:'ink'}); box(440,56,150,40,'example',{c:'heap',fill:'heap',tc:'ink'}); box(440,104,150,40,"shop's server",{c:'soft',tc:'ink'}); arrow([134,75],[436,76],{label:'who knows the shop?'})
```
@ 9 | The shop's own server gives the address. The resolver **remembers** the answer for a while, so that the next question is quick.
```sketch w=600 h=150 alt="The resolver asks the shop's server and gets the address."
box(10,50,120,50,'resolver',{c:'ref',fill:'ref',tc:'ink'}); box(440,8,150,40,'root',{c:'soft',tc:'ink'}); box(440,56,150,40,'example',{c:'soft',tc:'ink'}); box(440,104,150,40,"shop's server",{c:'heap',fill:'heap',tc:'ink'}); arrow([134,84],[436,124],{label:'203.0.113.9',lx:-20,ly:-12,both:true})
```
:::

## Four ways to be sent to the wrong place

1. **A false answer** in the resolver's memory. This is called **cache poisoning**.
2. **A changed record** at the owner. Somebody steals the login of the shop's domain account and points the name elsewhere.
3. **A changed resolver.** Bad software on your router asks the attacker's phone book.
4. **A name that only looks right.** Nothing is broken at all. You read wrongly.

Number four is the most common one, so let us practise it.

## Read a name from the right

::: predict Which of these belong to `bank.example`?
```python run
def owner(name):
    return ".".join(name.lower().rstrip(".").split(".")[-2:])

for name in ["login.bank.example",
             "bank.example.secure-login.test",
             "bank-example.test",
             "BANK.example."]:
    print(f"{name:<34} belongs to {owner(name)}")
```
---
The first and the last. A name is read **from the right**. The part before the last dot, with the ending, decides who owns it. Everything to the left can be chosen freely by that owner, also the words `bank.example`.
:::

```sketch w=600 h=130 alt="In bank.example.secure-login.test the owner is secure-login.test, and everything to the left is decoration."
text(16,44,'bank.example.',{mono:true,size:25,c:'dim'}); text(212,44,'secure-login.test',{mono:true,size:25,c:'mut'}); line(212,56,470,56,{c:'mut',sw:3}); arrow([200,96],[20,96],{c:'dim'}); text(24,84,'decoration',{size:18,c:'dim'}); text(232,90,'the real owner',{size:20,c:'mut'})
```

::: note Endings with two parts
Some endings have two parts, such as `co.in`. In `shop.co.in` the owner is `shop.co.in`, not `co.in`. Browsers use a long public list of such endings. Our small function does not know it, so do not use it in a real program.
:::

## Protecting the names

- **HTTPS.** Even if you are sent to the wrong machine, it cannot show a valid certificate for the right name. This is the most important protection, and it comes from [certificates](@certificates).
- **Encrypted DNS** hides your questions from the café's network. It does not check the answers.
- **DNSSEC** adds signatures to the answers, so a resolver can notice a false one.
- **For owners:** protect the domain account like the key to the building, with a passkey and a lock against transfer. Whoever controls the name can receive your mail, and with your mail they can reset almost everything.

::: exercise Forgotten names
Meera once had `party.teashop.example` pointing to a rented service. She stopped renting two years ago, but the DNS record is still there. What can go wrong, and what is the fix?
---
If somebody else can rent the same place at that service, they control what appears under **her** name. Visitors and even some of her own programs trust it. This is called a **subdomain takeover**. The fix is to delete the record first, then the service, and to read through all records once a year.
:::

::: quiz You are on a café's network, and somebody there gives false DNS answers. Your bank's page opens with a certificate warning. What is happening?
- [ ] The bank forgot to renew something, so click on
- [x] Possibly you reached another machine that cannot prove the bank's name. Stop
- [ ] The padlock is out of date
---
The warning is the protection doing its work. Use another network and look again.
:::

::: recap
- DNS answers decide where you end up.
- Read names from the right. Everything left of the owner is decoration.
- Certificates protect you when DNS lies.
- Delete old records before you give up what they point to.
:::
