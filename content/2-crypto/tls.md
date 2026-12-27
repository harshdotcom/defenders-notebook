---
title: What happens when you open a secure page
lead: Key exchange, signature, certificate, seal. In a few thousandths of a second, everything from this part works together.
---
## The whole play in three acts

**TLS** is the protocol behind the `s` in `https`. Version 1.3 (from 2018, with small corrections in [RFC 9846](https://www.rfc-editor.org/rfc/rfc9846) of July 2026) needs only one round trip before the first request can go out.

::: trace The handshake
```http
browser:  hello, here is my key share, I can do these ciphers
server:   hello, here is my key share
server:   (hidden) my certificate, my signature over all of this
browser:  (hidden) finished, and here is my request
```
@ 1 | The browser makes a fresh secret and sends the public half. It does not know yet who will answer.
```sketch w=600 h=150 alt="Browser sends g to the a."
person(50,110,'browser'); box(480,50,110,56,'server',{c:'ref',fill:'ref',tc:'ink'}); arrow([80,72],[476,72],{c:'heap',label:'key share A'}); text(90,120,'secret a',{size:18,c:'own'})
```
@ 2 | The server does the same. From this moment on, both can compute the shared secret, and everything after this line is encrypted.
```sketch w=600 h=150 alt="Server sends g to the b. Both can compute the shared key."
person(50,110,'browser'); box(480,50,110,56,'server',{c:'ref',fill:'ref',tc:'ink'}); arrow([476,72],[80,72],{c:'heap',label:'key share B'}); text(90,120,'secret a',{size:18,c:'own'}); text(484,130,'secret b',{size:18,c:'own'}); text(220,122,'both now have the key',{size:18,c:'ok'})
```
@ 3 | Who is this? The server shows its certificate and **signs everything said so far**, including both key shares. A middle person would have had other shares, and the signature would not fit.
```sketch w=600 h=150 alt="Server sends certificate and signature under encryption."
person(50,110,'browser'); box(480,50,110,56,'server',{c:'ref',fill:'ref',tc:'ink'}); arrow([476,72],[80,72],{c:'ok',label:'certificate + signature',lx:-6}); text(90,122,'name right? chain right? signature right?',{size:18,c:'soft'})
```
@ 4 | Both confirm with a seal that they saw the same conversation. The request goes out in the same moment.
```sketch w=600 h=150 alt="Browser sends finished and the request."
person(50,110,'browser'); box(480,50,110,56,'server',{c:'ref',fill:'ref',tc:'ink'}); arrow([80,72],[476,72],{c:'ok',label:'seal + GET /menu'}); text(130,122,'AES-GCM or ChaCha20-Poly1305 from here on',{size:18,c:'soft'})
```
:::

Notice what each piece is for:

| Piece | Promise |
|---|---|
| Key exchange with fresh secrets | Nobody can read it, not even later |
| Certificate and signature | It is really this server |
| Authenticated encryption | Nobody can change it |
| Numbers on each record | Nobody can repeat or leave out a part |

## Do it on your own machine

This program is a server **and** a browser. It makes a certificate, starts, and connects to itself.

```python run type pkg
import datetime as dt, socket, ssl, threading
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization as s
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.x509.oid import NameOID

key = ec.generate_private_key(ec.SECP256R1())
name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "localhost")])
now = dt.datetime.now(dt.timezone.utc)
cert = (x509.CertificateBuilder().subject_name(name).issuer_name(name).public_key(key.public_key())
        .serial_number(1).not_valid_before(now - dt.timedelta(hours=1)).not_valid_after(now + dt.timedelta(days=1))
        .add_extension(x509.SubjectAlternativeName([x509.DNSName("localhost")]), False)
        .sign(key, hashes.SHA256()))
open("cert.pem", "wb").write(cert.public_bytes(s.Encoding.PEM))
open("key.pem", "wb").write(key.private_bytes(s.Encoding.PEM, s.PrivateFormat.PKCS8, s.NoEncryption()))

server_side = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
server_side.load_cert_chain("cert.pem", "key.pem")
listener = socket.create_server(("127.0.0.1", 0))

def serve():
    for _ in range(2):
        try:
            with server_side.wrap_socket(listener.accept()[0], server_side=True) as c:
                c.sendall(b"your tea is ready")
        except ssl.SSLError:
            pass                                   # the browser hung up on us

threading.Thread(target=serve, daemon=True).start()
port = listener.getsockname()[1]

browser = ssl.create_default_context(cafile="cert.pem")          # trust exactly this certificate
with browser.wrap_socket(socket.create_connection(("127.0.0.1", port)), server_hostname="localhost") as c:
    print(c.version(), c.cipher()[0], c.recv(100))

stranger = ssl.create_default_context()                           # trusts only the usual authorities
try:
    stranger.wrap_socket(socket.create_connection(("127.0.0.1", port)), server_hostname="localhost")
except ssl.SSLCertVerificationError as e:
    print("refused:", e.verify_message)
```

::: trap The most dangerous line in many programs
Searching for that last error, people find the advice to switch the check off: `verify=False`, or `CERT_NONE`. The error disappears, and so does all protection against a middle person. The right fix is to trust **the right certificate**, as `browser` does above.
:::

## What is still visible

- The **address** of the server, and how much data flows, and when.
- Often the **name** of the site, in the first message. A newer extension called Encrypted Client Hello hides it, where both sides support it.

::: exercise Which piece failed?
For each story, name the promise that was missing.
1. Somebody records all traffic today, steals the server's key next year, and can read nothing.
2. An app accepts any certificate. In a café, somebody reads the passwords.
3. An old cipher hides the text, but somebody changes "100" to "900".
---
1. Nothing failed. That is **forward secrecy**, working.
2. Identity. The key exchange worked perfectly, with the wrong person.
3. Integrity. In TLS 1.3 only authenticated ciphers are left, so this cannot happen any more.
:::

## The next change is under way

The key exchange here rests on curves, and a large quantum computer could break it, also for connections recorded **today**. So many browsers and servers now combine it with a second, quantum-resistant exchange. Cloudflare reported in June 2026 that more than two thirds of the browser traffic it sees is protected this way. [[reported]] ([Cloudflare](https://blog.cloudflare.com/post-quantum-eo-2026)) You will run this exchange yourself in [Post-quantum cryptography](@post-quantum).

::: quiz Why does the server sign the key shares, and not only show its certificate?
- [ ] To make the certificate valid for longer
- [x] A certificate is public, and anyone can show it. The signature proves that this server has the private key, now, in this conversation
- [ ] To encrypt the certificate
---
Showing somebody else's certificate is like showing somebody else's business card.
:::

::: recap
- Fresh key exchange, certificate, signature over the conversation, then sealed records.
- Never switch off the check. Trust the right certificate instead.
- TLS hides the content, not the fact that you are talking.
:::
