---
title: Glossary
lead: The words of this course in one or two plain sentences, each with the lesson where you meet it. Use the search at the top to jump.
---
## A to C

| Word | Meaning | Lesson |
|---|---|---|
| **Access control** | Rules for who may do what | [Access](@access-control) |
| **Adversarial example** | Input changed a tiny bit so that a model is wrong | [Pictures](@adversarial-examples) |
| **AEAD** | Encryption that also notices every change | [AEAD](@aead) |
| **AES** | The most used cipher with one shared key | [Blocks](@block-ciphers) |
| **Agent** | A language model that may use tools and act | [Agents](@agents) |
| **Argon2id** | A hash for passwords that is slow and needs much memory on purpose | [Password hashing](@password-hashing) |
| **Asset** | Something worth protecting | [Assets](@assets-threats) |
| **ATT&CK** | A public list of what attackers do, step by step | [Attack path](@attack-path) |
| **Attack surface** | Everything an attacker can reach | [Principles](@design-principles) |
| **Authentication** | Proving who you are | [Access](@access-control) |
| **Authorization** | Deciding what you may do | [Access](@access-control) |
| **Back door** | A secret way in, or a secret habit of a model | [Poisoning](@poisoning) |
| **Brute force** | Trying all possibilities | [Key size](@key-size) |
| **Buffer overflow** | Writing past the end of a piece of memory | [Memory](@memory-bugs) |
| **CERT** | A national or company team for emergencies | [Incidents](@incident-response) |
| **Certificate** | A signed statement: this key belongs to this name | [Certificates](@certificates) |
| **Cipher** | A method to hide and unhide a message | [Caesar](@caesar) |
| **Ciphertext** | The hidden form of a message | [Caesar](@caesar) |
| **Confused deputy** | A helper with your rights that follows a stranger's wish | [CSRF and SSRF](@csrf-ssrf) |
| **Container** | A program with its own view of files and network, on a shared kernel | [Sandbox](@sandboxing) |
| **CSP** | A header that tells the browser which scripts may run | [XSS](@xss) |
| **CSRF** | A strange page makes your browser send a request | [CSRF](@csrf-ssrf) |
| **CVE** | The public number of a known hole | [Patching](@patching) |
| **CVSS, EPSS, KEV** | How bad a hole is, how likely it is used, whether it is used already | [Patching](@patching) |

## D to K

| Word | Meaning | Lesson |
|---|---|---|
| **DDoS** | Flooding from many computers at once | [Network](@network-attacks) |
| **Deepfake** | An imitated voice, picture or video | [Deepfakes](@deepfakes) |
| **Differential privacy** | Noise with a promise: one person hardly changes the result | [Privacy](@differential-privacy) |
| **Diffie-Hellman** | Agreeing on a secret in public | [Diffie-Hellman](@diffie-hellman) |
| **DNS** | The phone book from names to addresses | [DNS](@dns) |
| **Dwell time** | How long attackers are inside before somebody notices | [Speed](@speed) |
| **Elliptic curve** | A curve on which points can be added, used for short keys | [Curves](@elliptic-curves) |
| **Embedding** | Text turned into numbers, so that similar meaning is close together | [Search](@retrieval) |
| **Entropy** | How much guessing something needs, counted in bits | [Randomness](@randomness) |
| **Exploit** | A way to make use of a hole | [Patching](@patching) |
| **Fail closed** | When in doubt, the door stays shut | [Principles](@design-principles) |
| **Firewall** | A wall with rules: which connection may pass | [Packets](@packets) |
| **Forward secrecy** | A key stolen today does not open yesterday's messages | [TLS](@tls) |
| **Fuzzing** | Throwing strange input at a program until it breaks | [Testing](@testing) |
| **Hash** | A short fingerprint of any data | [Hashes](@hashes) |
| **Honeytoken** | A trap that nobody touches in normal work | [Quiet guests](@quiet-access) |
| **Incident** | Something has gone wrong and somebody must act | [Incidents](@incident-response) |
| **Injection** | Data is read as a command | [SQL](@sql-injection) |
| **Integrity** | Nothing was changed unnoticed | [Why](@why-security) |
| **Jailbreak** | Talking a model out of its rules | [Jailbreaks](@jailbreaks) |
| **KEM** | A way to send a fresh key safely, used after quantum computers | [Post-quantum](@post-quantum) |
| **Key** | The secret that makes a public method yours | [Goals](@crypto-goals) |

## L to R

| Word | Meaning | Lesson |
|---|---|---|
| **Lateral movement** | From one computer inside to the next | [Attack path](@attack-path) |
| **Lattice** | A grid of points in many dimensions, base of the new methods | [Lattices](@lattices) |
| **Least privilege** | Only the rights that the task needs | [Principles](@design-principles) |
| **Living off the land** | Attacking with the system's own tools | [Quiet guests](@quiet-access) |
| **MAC** | A seal that only holders of the key can make and check | [MAC](@mac) |
| **Malware** | A program made to do harm | [Malware](@malware) |
| **MCP** | A common way to give tools to agents | [Tools](@agent-supply-chain) |
| **Merkle tree** | A tree of hashes that proves one leaf with few steps | [Merkle](@merkle-trees) |
| **ML-KEM, ML-DSA** | New standards for agreeing on keys and for signing | [Post-quantum](@post-quantum) |
| **Nonce** | A number that is used only once | [Stream](@stream-ciphers) |
| **OWASP** | An open group that publishes lists and tools for safe software | [AI map](@ai-threats) |
| **Passkey** | A key pair instead of a password. It checks the address | [Second factor](@second-factor) |
| **Patch** | A repair for a program | [Patching](@patching) |
| **Penetration test** | An allowed attack, to find holes | [Testing](@testing) |
| **Phishing** | A false message that wants your login or money | [Tricks](@social-engineering) |
| **Prompt injection** | Orders hidden in what a model reads | [Prompt injection](@prompt-injection) |
| **Public key** | The half of a pair that everybody may have | [RSA](@rsa) |
| **RAG** | Search first, then let the model answer from what was found | [Search](@retrieval) |
| **Ransomware** | Locks your files and demands money | [Backups](@ransomware-backups) |
| **Red team** | People who attack on your behalf | [Red teaming](@red-teaming) |
| **Residual risk** | What is left over after your protection | [Assets](@assets-threats) |
| **RSA** | The classic pair of keys, based on multiplying primes | [RSA](@rsa) |

## S to Z

| Word | Meaning | Lesson |
|---|---|---|
| **Salt** | A random addition, so that equal passwords get different hashes | [Password hashing](@password-hashing) |
| **Same-origin policy** | One page may not read another's data in the browser | [CSRF](@csrf-ssrf) |
| **Sandbox** | A closed room for programs you do not trust | [Sandbox](@sandboxing) |
| **SBOM** | A list of ingredients of a program | [Packages](@dependencies) |
| **Secret sharing** | A secret in several parts, of which some are enough | [Sharing](@secret-sharing) |
| **Session** | The time between login and logout | [Sessions](@sessions) |
| **Signature** | Proof made with a private key, checked with the public one | [Signatures](@signatures) |
| **Social engineering** | Attacking people and not machines | [Tricks](@social-engineering) |
| **SSRF** | Your server is talked into calling an inside address | [SSRF](@csrf-ssrf) |
| **STRIDE** | Six letters that remind you what can go wrong | [Threat model](@threat-model) |
| **Supply chain** | Everything and everybody your product depends on | [Cases](@supply-chain-cases) |
| **Threat model** | Four questions, asked before building | [Threat model](@threat-model) |
| **TLS** | The protection behind the lock sign in the browser | [TLS](@tls) |
| **Token** | A ticket that proves a login. For models: a piece of a word | [Sessions](@sessions), [Models](@models) |
| **Vulnerability** | A hole or weakness | [Assets](@assets-threats) |
| **Worm** | A harmful program that spreads by itself | [Malware](@malware) |
| **XSS** | A stranger's script runs in your page | [XSS](@xss) |
| **Zero-day** | A hole that is used before a repair exists | [Patching](@patching) |
| **Zero-knowledge proof** | Proving that you know something without showing it | [Zero knowledge](@zero-knowledge) |
| **Zero trust** | Being inside the network is not a reason to be trusted | [Network](@network-attacks) |
