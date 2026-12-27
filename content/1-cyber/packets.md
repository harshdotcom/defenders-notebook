---
title: Packets, addresses and ports
lead: The internet is a postal service for small cards. Anyone who carries a card can read it, and the sender's name is whatever somebody wrote on it.
---
## Small cards

A long message is cut into **packets**. Each one carries the address of the receiver and of the sender, and a number that says where it belongs in the order. Machines called **routers** pass it on, step by step.

```sketch w=600 h=200 alt="A card with fields: from, to, port, number, and data. It travels from the phone through three routers to the server."
box(10,14,250,84,'',{c:'heap'}); text(22,38,'from 192.168.1.7',{size:16,mono:true}); text(22,62,'to 203.0.113.9 port 443',{size:15,mono:true}); text(22,86,'part 2 of 5: ...',{size:16,mono:true,c:'heap'});
person(40,176,'',{c:'ref'}); [150,260,370].forEach(x=>oval(x,136,60,34,'',{c:'soft'})); box(500,126,90,54,'server',{c:'ref',fill:'ref',tc:'ink'}); arrow([62,152],[146,152]); arrow([212,152],[256,152]); arrow([322,152],[366,152]); arrow([432,152],[496,152]); text(290,120,'routers, owned by strangers',{size:17,anchor:'middle',c:'soft'})
```

- An **IP address** says which machine, such as `203.0.113.9`.
- A **port** says which program on that machine, a number from 0 to 65535. Web servers with encryption listen on 443.
- **TCP** makes sure that all parts arrive, in order. **UDP** just sends and hopes, which is faster.

Three facts follow, and all network security comes from them.

1. Everyone on the way can **read** the card. (So we encrypt.)
2. Everyone on the way can **change** it. (So we add a seal.)
3. The sender's address is only **written** there. (So we ask for proof.)

## Watch two programs talk

This runs completely on your own machine. `127.0.0.1` always means "myself".

```python run type
import socket, threading

server = socket.create_server(("127.0.0.1", 0))      # 0 means: give me any free port
port = server.getsockname()[1]

def serve():
    connection, sender = server.accept()
    with connection:
        order = connection.recv(100)
        connection.sendall(b"one " + order + b" is coming")

threading.Thread(target=serve).start()
with socket.create_connection(("127.0.0.1", port)) as client:
    client.sendall(b"tea")
    print(client.recv(100).decode())
```

`recv(100)` takes at most 100 bytes. A program that listens to the world must always have such a limit.

## An open port is a door

If a program listens, others can knock. A machine is often attacked through a program that its owner did not know was listening.

```python run
import socket

def is_open(port):
    with socket.socket() as s:
        s.settimeout(0.3)
        return s.connect_ex(("127.0.0.1", port)) == 0

server = socket.create_server(("127.0.0.1", 0))
port = server.getsockname()[1]
print("listening:", is_open(port))
server.close()
print("closed:   ", is_open(port))
```

Checking your own machine is good housekeeping. Knocking on the doors of machines that are not yours is not: see [the rules](@rules).

::: idea Which address do you listen on?
`127.0.0.1` means only this machine can reach the program. `0.0.0.0` means everyone who can reach the machine. Many leaks were nothing more than a database that listened on `0.0.0.0` without a password.
:::

## A wall with rules

A **firewall** is a list of rules, read from the top. The first rule that fits decides.

::: predict Which packets get through?
```python run
rules = [                             # who, port, decision
    ("any",      443, "allow"),
    ("office",   22,  "allow"),
    ("any",      None, "deny"),        # everything else
]

def decide(sender, port):
    for who, p, decision in rules:
        if who in (sender, "any") and p in (port, None):
            return decision

for packet in [("stranger", 443), ("stranger", 22), ("office", 22), ("office", 5432)]:
    print(packet, decide(*packet))
```
---
Strangers reach only the web page. The office may also use port 22, for remote work. Port 5432, the database, is closed for everyone. The last rule says "deny everything else", which is the safe default from [the eight principles](@design-principles).
:::

::: exercise Order matters
Move the last rule to the top. What happens? Then add a rule that lets the "backup" machine reach port 5432 and nobody else.
---
With "deny everything" on top, nothing gets in at all, because the first match wins. The new rule must stand above it:

```python run
rules = [("any", 443, "allow"), ("office", 22, "allow"), ("backup", 5432, "allow"), ("any", None, "deny")]

def decide(sender, port):
    return next(d for who, p, d in rules if who in (sender, "any") and p in (port, None))

print(decide("backup", 5432), decide("office", 5432))
```
In real rules the sender is an address, and addresses can be faked or shared. So a firewall narrows who can knock. It does not prove who they are.
:::

::: quiz A packet says it comes from `203.0.113.9`. What do you know?
- [ ] It comes from that machine
- [x] Somebody wrote that address on it
- [ ] It is encrypted
---
With TCP a faker does not receive the answers, which makes a full conversation hard to fake. A single packet proves nothing.
:::

::: recap
- Packets are postcards: readable, changeable, with a sender anyone can write.
- Every listening port is a door. Know yours.
- Firewall: the first match wins, and the last rule says no.
:::
