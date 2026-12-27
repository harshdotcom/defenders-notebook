---
title: How the web talks
lead: A web page is a question and an answer in plain text. Once you have read one with your own eyes, web attacks stop being mysterious.
---
## A question and an answer

When you open a page, the browser sends a few lines of text. This is a whole **request**:

```http
GET /orders?day=monday HTTP/1.1
Host: teashop.example
Cookie: session=8f3a...
```

- **GET** asks for something. **POST** sends something in.
- The **path** and the part after `?` say what is wanted.
- **Headers** are lines with extra information.
- A **cookie** is a note that the server gave the browser earlier. The browser hands it back every time.

The answer is text too: a **status**, headers, and the page.

```http
HTTP/1.1 200 OK
Content-Type: text/html

<h1>Orders on monday</h1>
```

Status numbers you will meet: 200 fine, 302 go there instead, 401 who are you?, 403 not allowed, 404 not here, 500 I broke.

## Build a server and look

```python run type
import http.client, http.server, threading

class Shop(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(f"you asked for {self.path}".encode())
    def log_message(self, *args):
        pass                                             # keep the screen quiet

server = http.server.HTTPServer(("127.0.0.1", 0), Shop)
threading.Thread(target=server.serve_forever, daemon=True).start()

browser = http.client.HTTPConnection("127.0.0.1", server.server_port)
browser.request("GET", "/orders?day=monday")
answer = browser.getresponse()
print(answer.status, answer.read().decode())
server.shutdown()
```

Our "browser" is three lines of Python. That is the most important lesson of this page.

::: idea Everything in a request is written by the visitor
Path, headers, cookies, hidden form fields, the price in the basket: a visitor can send any text they like, with any program they like.
:::

::: predict The page has a menu with only two choices, small and large. Can the server receive "free"?
```python run unsafe
prices = {"small": 20, "large": 30}

def order(form):
    return prices.get(form["size"], 0)      # anything unknown costs nothing

print(order({"size": "large"}), order({"size": "free"}))
```
---
Yes. The menu lives in the browser, and the request can be written by hand. And the program made it worse with a default of 0. Unknown input should be refused, not guessed.
:::

## The web forgets

Each request stands alone. The server does not know that the visitor from a second ago is the same person. Cookies solve this: after the login, the server hands out a random number and recognises it later. Whoever holds the number **is** that visitor, as far as the server can tell. The lesson on [sessions](@sessions) is all about that number.

## Headers that protect

A server can ask the browser to be strict. These five cost almost nothing:

| Header | It tells the browser |
|---|---|
| `Strict-Transport-Security` | From now on, only come with HTTPS |
| `Content-Security-Policy` | Run scripts only from these places |
| `X-Content-Type-Options: nosniff` | Do not guess what kind of file this is |
| `Referrer-Policy` | Do not tell other sites where the visitor came from |
| `X-Frame-Options` | Do not let other pages put me into a frame |

::: exercise Which ones are missing?
Write a function that takes the headers of an answer and lists what is missing.
---
```python run
wanted = ["Strict-Transport-Security", "Content-Security-Policy", "X-Content-Type-Options", "Referrer-Policy"]

def missing(headers):
    have = {name.lower() for name in headers}
    return [w for w in wanted if w.lower() not in have]

print(missing({"Content-Type": "text/html", "x-content-type-options": "nosniff"}))
```
Header names ignore upper and lower case, so the function does too.
:::

::: quiz A form has a hidden field `price=30`. A visitor changes it to 1 and sends it. Whose mistake is it that the order goes through?
- [ ] The browser's, for allowing the change
- [x] The server's, for believing it
- [ ] Nobody's, it is a rare trick
---
Hidden only means "not shown on the page". The server knows the price itself and has no reason to ask.
:::

::: recap
- The web is requests and answers in readable text.
- Visitors write every part of a request.
- The web forgets, and cookies are how it remembers.
- A few headers make browsers much stricter.
:::
