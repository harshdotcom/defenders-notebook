"""Nine attacks as tests. Each returns True if the attack works."""
import itertools

GOOD = "kettle river orange stamp"
names = (f"user{i}" for i in itertools.count())


def newcomer(app):
    name = next(names)
    app.register({"name": name, "password": GOOD})
    return name, app.login({"name": name, "password": GOOD})[0]


# region: attacks
def role_from_form(app):
    name = next(names)
    try:
        app.register({"name": name, "password": GOOD, "role": "owner"})
    except ValueError:
        return False
    return app.db.execute("SELECT role FROM users WHERE name = ?", (name,)).fetchone()[0] == "owner"


def fast_or_unsalted_hash(app):
    a, b = newcomer(app)[0], newcomer(app)[0]
    rows = [app.db.execute("SELECT * FROM users WHERE name = ?", (n,)).fetchone()[1:] for n in (a, b)]
    return rows[0] == rows[1]                       # same password, same stored value


def login_by_injection(app):
    name, _ = newcomer(app)
    return app.login({"name": f"{name}' --", "password": "x"})[0] is not None


def names_can_be_found(app):
    name, _ = newcomer(app)
    known = app.login({"name": name, "password": "wrong"})[1]
    unknown = app.login({"name": "nobodyhere", "password": "wrong"})[1]
    return known != unknown


def endless_guessing(app):
    name, _ = newcomer(app)
    for i in range(8):
        app.login({"name": name, "password": f"guess {i}"})
    return app.login({"name": name, "password": GOOD})[0] is not None


def token_can_be_guessed(app):
    _, token = newcomer(app)
    return len(token) < 20


def cookie_is_unprotected(app):
    name, _ = newcomer(app)
    cookie = app.login({"name": name, "password": GOOD})[1]
    return not all(word in cookie for word in ("HttpOnly", "Secure", "SameSite"))


def notes_of_others(app):
    _, asha = newcomer(app)
    _, ravi = newcomer(app)
    number = app.add_note(asha, "the safe code is 4417")
    return "4417" in app.show_note(ravi, number)


def script_in_a_note(app):
    _, token = newcomer(app)
    return "<script>" in app.show_note(token, app.add_note(token, "<script>x</script>"))
# endregion


ALL = [role_from_form, fast_or_unsalted_hash, login_by_injection, names_can_be_found, endless_guessing,
       token_can_be_guessed, cookie_is_unprotected, notes_of_others, script_in_a_note]
