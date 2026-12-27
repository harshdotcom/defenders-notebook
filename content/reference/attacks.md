---
title: Attack decoder
lead: Something strange is happening, or you have read a word and want to know what it means. Find the line, do the first step, then read the lesson.
---
The second column says what you would **notice**. The third says what to do **first**. If something is happening to you right now, start with [the bad day](@incident-response): contain, write down, then clean.

## Money and people

| Attack | What you notice | First step | What prevents it |
|---|---|---|---|
| **Phishing** | A message with hurry and a link | Do not click. Open the site yourself | [Passkeys](@second-factor), [habits](@social-engineering) |
| **False boss** | "Pay now, do not call" | Call back on a known number | A [call-back rule](@deepfakes) for everybody |
| **Changed bank details** | An invoice with a new account | Call the supplier, old number | Two people for each change |
| **False investment** | Profit on a page, "tax" for withdrawal | Stop paying, call bank and 1930 or your police | [One sum on the calculator](@fraud) |
| **Digital arrest** | "Police" on a video call, tell nobody | Hang up | Knowing that [it does not exist](@fraud) |
| **Imitated voice** | A relative in distress needs money | Hang up, call the known number | A [family word](@deepfakes) |
| **SIM swap** | Your phone suddenly has no network | Call the phone company and bank from another phone | A PIN at the phone company, [no codes by SMS](@second-factor) |

## Accounts

| Attack | What you notice | First step | What prevents it |
|---|---|---|---|
| **Stolen password reused** | A login from a strange place | Change it, end all sessions | [One password per site](@passwords) |
| **Password spraying** | One source, many accounts | Block the source, look for the **one** success | [Second factor](@second-factor), [counting by source](@logins) |
| **Stolen session** | Actions without a login | End all sessions, clean the device | [Short sessions](@sessions) |
| **Tired by requests** | Many "is it you?" messages | Press no, change the password | Passkeys instead of [push messages](@second-factor) |
| **Help desk trick** | A reset that nobody asked for | Lock the account, call the person | A fixed [recovery procedure](@logins) |
| **Too many rights** | A helper sees what they should not | Take the right away | [Least privilege](@access-control) |

## Websites and programs

| Attack | What you notice | First step | What prevents it |
|---|---|---|---|
| **SQL injection** | Odd signs like `' OR 1=1` in logs | Take the page offline, look at what was read | [Parameters](@sql-injection) |
| **Command injection** | Programs started by the web server | Disconnect the server | [Lists, no shell](@command-path) |
| **Path traversal** | `../` in addresses | Block, check which files went out | [Resolve and compare](@command-path) |
| **XSS** | Pages behave strangely for some visitors | Remove the text, end sessions | [Escaping and CSP](@xss) |
| **CSRF** | Changes the user never made | Undo, add the token | [Token and SameSite](@csrf-ssrf) |
| **SSRF** | Your server calls inside addresses | Block outgoing calls, change cloud keys | [List of allowed targets](@csrf-ssrf) |
| **Number in the address** | One account opens numbers in a row | Block, find out what was seen | [Check the owner](@access-control) |
| **Buffer overflow** | Crashes with odd input | Update | [Safe languages, checked lengths](@memory-bugs) |

## Systems and networks

| Attack | What you notice | First step | What prevents it |
|---|---|---|---|
| **Ransomware** | Files with a new ending, a demand | Pull the cable, do not switch off | [Disconnected, tested backup](@ransomware-backups) |
| **Password thief** | Often nothing | From a **clean** device: new passwords, end sessions | [Few programs, updates](@malware) |
| **Flooding (DDoS)** | Slow or gone | Call the provider | [Limits, a big line in front](@network-attacks) |
| **False DNS answer** | The right name, a wrong page | Do not log in, check from another network | [HTTPS, DNSSEC](@dns) |
| **Known hole** | An entry on the attacked-holes list | Repair or take it offline | [Outside first](@patching) |
| **Open storage** | A stranger tells you, if you are lucky | Close it, look at the access log | [Search for stars](@cloud) |
| **Quiet guest** | Normal tools at odd times | Do not warn them. Plan, then close all doors at once | [Know what is normal](@quiet-access) |

## Suppliers and code

| Attack | What you notice | First step | What prevents it |
|---|---|---|---|
| **Poisoned version** | News about a package you use | Search lock files and logs, change **all** keys on that machine | [Waiting time, pinning](@supply-chain-cases) |
| **Similar name** | A package with one odd letter | Remove, treat the machine as broken into | [Check the name](@dependencies) |
| **Key in the code** | A bill for things you did not start | Change the key first, clean later | [A vault](@secrets-config) |
| **Build machine taken over** | A release that nobody made | Withdraw it, tell the users | [Separate jobs, short keys](@dependencies) |

## Cryptography

| Attack | What you notice | First step | What prevents it |
|---|---|---|---|
| **Guessing a stolen hash** | A copied user table | Tell users, force new passwords | [Slow hashes with salt](@password-hashing) |
| **Same nonce twice** | Nothing. It is silent | New key, find out what is readable | [Counters or random nonces](@stream-ciphers) |
| **Changed ciphertext** | Odd values after decryption | Stop using it | [AEAD](@aead) |
| **Man in the middle** | A certificate warning | Do not go on | [Certificates](@certificates), [TLS](@tls) |
| **Weak random numbers** | Two keys are the same | New keys everywhere | [The system's generator](@randomness) |
| **Copy now, read later** | Nothing | List secrets that must last | [Double key agreement](@post-quantum) |

## AI systems

| Attack | What you notice | First step | What prevents it |
|---|---|---|---|
| **Prompt injection** | The assistant does something nobody asked for | Stop it, take its keys away | [Few rights](@prompt-injection), [a gate](@agent-gate) |
| **Jailbreak** | Answers that break the rules | Save them, limit the account | [Different layers](@jailbreaks) |
| **Data through a picture** | Requests to unknown addresses | Block the addresses | [Allowed hosts only](@output-handling) |
| **Search shows too much** | An answer with a colleague's data | Switch the search off | [Rights before search](@retrieval) |
| **Poisoned training data** | One odd word changes the answer | Go back to the last good version | [Know the origin](@poisoning) |
| **Model file with a program** | Something starts while loading | Disconnect, change keys | [Safe formats](@model-files) |
| **Poisoned tool** | A tool's description has changed | Remove the tool | [Fingerprints](@agent-supply-chain) |
| **Fooled camera** | Clear pictures, wrong decisions | Safe stop | [Several senses, a guard](@robots) |
| **Attack by agents** | A burst: many pages, many accounts, seconds apart | Block automatically, look at what succeeded | [Closed doors, traps](@agent-attacks) |

::: note Nothing fits?
Write down what you see: time, device, what is on the screen. Take a photo. Disconnect from the network if something is changing right now. Then ask somebody. "Strange, but I cannot name it" is a perfectly good report.
:::
