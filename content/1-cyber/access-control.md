---
title: Who may do what
lead: Knowing who somebody is does not say what they may do. Forgetting the second question is the most common serious mistake on the web.
---
## Two questions

- **Authentication:** who are you?
- **Authorization:** are you allowed to do **this**, to **this thing**, **now**?

A hotel guest has a key card. The card proves that you are a guest. It must not open every room.

## The number in the address

::: predict Asha is logged in and opens /order/1001. Then she types 1002. What happens?
```python run unsafe
orders = {1001: {"owner": "asha", "tea": 2}, 1002: {"owner": "ravi", "tea": 9}}

def show_order(user, number):
    if user is None:
        return "please log in"
    return orders[number]

print(show_order("asha", 1001))
print(show_order("asha", 1002))
```
---
She sees Ravi's order. The program asked "are you logged in?", and never "is this yours?". This weakness has a long name, **insecure direct object reference**. It is found all the time, and it belongs to **broken access control**, which has been number one on the list of common web weaknesses since 2021 ([OWASP Top 10, 2025](https://top10.owasp.org/2025/)).
:::

The fix is one more condition. Notice the answer for a stranger's order:

```python run type
orders = {1001: {"owner": "asha", "tea": 2}, 1002: {"owner": "ravi", "tea": 9}}

def show_order(user, number):
    order = orders.get(number)
    if order is None or order["owner"] != user:
        return "no such order"            # the same words in both cases
    return order

print(show_order("asha", 1001), show_order("asha", 1002), show_order("asha", 7777), sep="\n")
```

If it said "not yours" for 1002 and "does not exist" for 7777, a stranger could find out how many orders the shop has.

::: trap Unguessable numbers are not a check
Long random order numbers are good, because they stop simple counting. But numbers end up in mails, screenshots and logs. They are a second layer, never the only one.
:::

## Roles, and one place to ask

With three helpers you can write `if` in every function. With thirty pages you will forget one. So put the decision in **one** place, and make everything go through it.

```python run type
allowed = {
    "customer": {("order", "read-own")},
    "helper":   {("order", "read-any"), ("order", "change")},
    "owner":    {("order", "read-any"), ("order", "change"), ("refund", "approve")},
}

def may(role, thing, action):
    return (thing, action) in allowed.get(role, set())      # unknown role: nothing

for role, thing, action in [("helper", "order", "change"), ("helper", "refund", "approve"),
                            ("owner", "refund", "approve"), ("intern", "order", "read-any")]:
    print(f"{role:<9}{thing:<8}{action:<10}{may(role, thing, action)}")
```

Rights belong to **roles**, and people have roles. When Asha stops working at the shop, you take away one role, not forty single rights.

## Up and sideways

- **Sideways:** one customer reaches another customer's things.
- **Upwards:** a customer reaches the owner's things. Often by adding a field such as `role=owner` to a form that the server copies blindly.

::: exercise The generous form
A customer may change their name and phone number. Find the hole, and close it.
```python run unsafe
user = {"name": "Asha", "phone": "111", "role": "customer"}

def update(user, form):
    user.update(form)

update(user, {"phone": "222", "role": "owner"})
print(user)
```
---
The function copies every field that the visitor sends. Say which ones may be changed:

```python run
user = {"name": "Asha", "phone": "111", "role": "customer"}

def update(user, form):
    unknown = set(form) - {"name", "phone"}
    if unknown:
        raise ValueError(f"not allowed: {sorted(unknown)}")
    user.update(form)

update(user, {"phone": "222"})
try:
    update(user, {"role": "owner"})
except ValueError as e:
    print(e)
print(user)
```
Again it is a list of what is allowed, and not of what is forbidden.
:::

## Rights grow like weeds

People change jobs and keep their old rights. Nobody complains about having too many. So look at them regularly: who has not used this right for 90 days? Remove it, and see who asks.

For the most dangerous actions, use **two people**: one asks, another approves. And give powerful rights only for an hour, when they are needed.

::: quiz A page hides the "delete" button from normal users. The server does not check anything. Is that access control?
- [ ] Yes, they cannot press it
- [x] No, anyone can send the request without the button
- [ ] Only if the button is hidden with a script
---
The page is decoration. The decision belongs on the server, on every request.
:::

::: recap
- Who are you, and may you do this to this thing?
- Check the owner on the server, every time.
- One place decides, unknown means no.
- Remove rights that nobody uses.
:::
