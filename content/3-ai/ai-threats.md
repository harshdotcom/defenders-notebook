---
title: The map of AI attacks
lead: Where can somebody interfere with an AI system? Follow the data from its first day to the last click, and you will find six places.
---
## Meera gets an assistant

Meera wants a helper for the shop. It answers customers' mails, looks things up in her files, and may change orders. Let us use the four questions from [threat modelling](@threat-model).

```sketch w=600 h=230 alt="Six places from left to right: training data, model file, prompt and data it reads, the model, its output, its tools."
const s=[['data it\nlearned from',10,30,'mut'],['the model\nfile',160,30,'mut'],['what it reads\nwhile working',310,30,'mut'],['the text\nit writes',460,30,'mut']]; s.forEach(([t,x,y,c],i)=>{box(x,y,130,58,t,{c,tc:'ink',size:17}); text(x+4,y-8,String(i+1),{size:20,c:'mut'}); if(i) arrow([x-18,59],[x-3,59])}); box(310,140,130,58,'the tools\nit may use',{c:'mut',tc:'ink',size:17}); text(314,132,'5',{size:20,c:'mut'}); box(460,140,130,58,'the people\nwho trust it',{c:'mut',tc:'ink',size:17}); text(464,132,'6',{size:20,c:'mut'}); arrow([500,92],[400,136]); arrow([530,92],[530,136])
```

| Place | What can go wrong | Lesson |
|---|---|---|
| 1. Training data | Somebody plants examples | [Poisoning](@poisoning) |
| 1. Training data | Private things come out again | [Memory](@memorisation) |
| 2. Model file | It contains a program, or it is not the real one | [Model files](@model-files) |
| 3. What it reads | A mail contains orders for the model | [Prompt injection](@prompt-injection) |
| 3. What it reads | It finds files that this customer must not see | [Retrieval](@retrieval) |
| 4. Its output | The answer contains a script or a false link | [Output](@output-handling) |
| 5. Its tools | It changes or sends something it should not | [Agents](@agents) |
| 6. People | They believe it too quickly, or somebody imitates a voice | [Deepfakes](@deepfakes) |

## Three public maps

You do not have to start from nothing.

**OWASP Top 10 for LLM applications.** The list was renewed in August 2026. In order: prompt injection, sensitive information disclosure, excessive agency, supply chain, data and model poisoning, unbounded consumption, misinformation, hidden context exposure, vector and embedding weaknesses, improper output handling. **Excessive agency**, meaning too much power to act, rose from sixth to third place, and one of the reasons was real incidents. ([Cloud Security Alliance](https://cloudsecurityalliance.org/blog/2026/10/21/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters), [Help Net Security](https://www.helpnetsecurity.com/2026/08/06/owasp-2026-llm-top-10-released/)) Its authors sum it up like this: do not try to build a model that cannot be fooled, but a system in which a fooled model breaks nothing important. There is a second list [for agents](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/).

**MITRE ATLAS.** Like [ATT&CK](@attack-path), but for attacks on AI systems, with real cases. ([atlas.mitre.org](https://atlas.mitre.org/))

**NIST's taxonomy.** Exact names for attacks and defences ([AI 100-2, March 2025](https://csrc.nist.gov/pubs/ai/100/2/e2025/final)). A new draft from November 2026 puts attacks on agents in the centre ([news](https://csrc.nist.gov/news/2026/adversarial-machine-learning-taxonomy-2026-draft)).

## What is new, and what is not

::: predict Sort these into "new with AI" and "as always": a stolen API key, a mail that gives orders to the assistant, an open database next to the model, training text with planted sentences.
---
The key and the database are ordinary security, and they cause a large part of real incidents. New are the mail that gives orders and the planted sentences. Do the ordinary things first. A clever defence against prompt injection does not help if the key is in a public repository.
:::

## Ask three questions about any AI feature

1. **Who can put text into it?** Not only the user: mails, web pages, file names, calendar entries.
2. **What can it see?** Everything it can see can come out.
3. **What can it do?** Everything it can do can be done by whoever fooled it.

```python run type
features = {
    "translate a sentence":            {"strangers write": False, "sees private data": False, "can act": False},
    "summarise customers' mails":      {"strangers write": True,  "sees private data": True,  "can act": False},
    "answer mails and change orders":  {"strangers write": True,  "sees private data": True,  "can act": True},
}
for name, f in features.items():
    n = sum(f.values())
    print(f"{name:<34}{n} of 3   {['simple', 'watch it', 'careful', 'needs a design'][n]}")
```

The third feature has all three. We will spend [two lessons](@agents) on that case.

::: exercise The smallest useful version
Meera wants the third feature. Which version would give her most of the benefit with fewer of the three properties?
---
For example: the assistant reads mails and **prepares** answers and order changes, but a person presses the button. It can no longer act on its own. Or: it answers questions about opening hours and the menu from public information only, and sees no private data. Often two small assistants, each with one missing property, are better than one that has all three.
:::

::: quiz What did "excessive agency" move up the list for?
- [ ] Models became more intelligent
- [x] Systems get more rights than their task needs, and so one mistake does more harm
- [ ] Agents cost more money
---
It is [least privilege](@design-principles) from 1975, in new clothes.
:::

::: recap
- Six places: data, file, input, output, tools, people.
- Who writes into it, what does it see, what can it do?
- Ordinary security first.
:::
