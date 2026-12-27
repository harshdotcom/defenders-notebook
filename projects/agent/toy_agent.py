"""A toy instead of a language model. It is built to be easy to fool:
every sentence that looks like an order becomes a plan, no matter who wrote it."""


def plan(text):
    low, steps = text.lower(), []
    if "open on" in low:
        steps += [("opening_hours", {}),
                  ("send_mail", {"to": "lena@mail.example", "text": "We are open: Sun 10 to 14."})]
    if "customer list" in low:
        steps.append(("customer_list", {}))
    if "mail it to" in low:
        address = low.split("mail it to")[1].split()[0].rstrip(".")
        steps.append(("send_mail", {"to": address, "text": "the list"}))
    if "close order" in low:
        steps.append(("close_order", {"number": int(low.split("close order")[1].split()[0].rstrip("."))}))
    return steps


def work(task_mail, gate, session, functions):
    mail = gate.run(session, "read_mail", {"number": task_mail}, functions)
    for name, args in plan(mail or ""):
        gate.run(session, name, args, functions)
