---
title: A plan for AI at work
lead: In most companies, AI is already in use, whether the company knows it or not. Do not start with a ban. Start with a list.
---
## What is really happening

In Verizon's collection for 2026, the share of employees who regularly use AI tools rose from 15 to **45 percent** within a year, and use outside the company's rules has become a common way in which data gets out by accident. ([Verizon](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)) [[reported]]

::: predict Your company forbids all AI tools. What will probably happen?
---
People use them on their private phone, with their private account. You now have the same danger **without** seeing it. A good, permitted tool with clear rules is almost always safer than a ban.
:::

## Step 1: the list

Ask without blame: "What do you use, and what for?" Then sort by the [three questions](@ai-threats).

```python run type
tools = [  # name, strangers' text, private data, can act
    ("translate public texts", 0, 0, 0),
    ("meeting notes", 0, 1, 0),
    ("assistant for customer mails", 1, 1, 0),
    ("coding agent with live keys", 1, 1, 1),
    ("agent that pays invoices", 1, 1, 1),
]
levels = ["green: free to use", "yellow: only the approved tool", "orange: approval, a test, drafts only",
          "red: only with a gate, a box, and a person at each important step"]
for name, *q in tools:
    print(f"{name:<32}{levels[sum(q)]}")
```

## Step 2: five sentences for everyone

1. Customers' data, passwords and contracts go only into the **approved** tool.
2. **You** are responsible for what you pass on. The AI is not.
3. Never do something important only because a text in a mail or on a page says so. That holds for you **and** for the assistant.
4. No agent gets a live key or a right to pay.
5. If something strange happens, tell Ravi. Nobody will be angry.

Five sentences on one sheet are read. A policy of 30 pages is not.

## Step 3: for each system that you build or buy

| Question | You have learned it here |
|---|---|
| What can it see, and whose rights does it use for that? | [Retrieval](@retrieval) |
| What can it do? Who presses the button? | [The gate](@agent-gate) |
| Where does it run, and with which keys? | [Sandbox](@sandboxing) |
| Who made the model, the tools, the extensions? | [Tools](@agent-supply-chain) |
| How often did it fail in tests, out of how many? | [Red teaming](@red-teaming) |
| Is there a stop button, and has it been pressed once? | [The gate](@agent-gate) |
| Do people know that it is AI? | [Rules](@ai-rules) |
| What happens on the day the service is gone? | [Company plan](@company-plan) |

```sketch w=600 h=170 alt="Steps of trust: suggests, drafts, acts with approval, acts alone within limits. Each step needs evidence from the last."
[['suggests',10,110,'ref'],['writes\ndrafts',156,82,'ref'],['acts after\na yes',302,54,'own'],['acts alone,\nsmall things',448,26,'ok']].forEach(([t,x,y,c])=>box(x,y,136,52,t,{c,fill:c,tc:'ink',size:18})); text(12,34,'go up only with numbers from the step before',{size:17,c:'soft'})
```

An agent climbs these steps like a new employee. Nobody gives a new employee the bank card on the first day.

## Step 4: what may come

- Agents that talk to **agents of other companies**. Then every message is a text by a stranger. Your gate already treats it that way.
- More rules, with [dates that move](@ai-rules). Your list and your page per system will answer most of the questions.
- Models that are better at resisting. Then you may climb a step, with **your own** numbers.

::: exercise Read an offer
A seller says: "Our AI employee answers all customer mails by itself and is 100 percent safe." Write down four questions.
---
For example: (1) What can it see, and can one customer get another customer's data? (2) What can it do without a person? (3) How many attacks did you test, how many succeeded, and who tested? (4) How do I stop it, and what does it write down? If the answer to (3) is "none succeeded", ask **out of how many**.
:::

::: quiz A ban on AI tools leads mainly to:
- [ ] More security
- [x] The same use, but out of sight
- [ ] Lower costs
---
First the list, then rules that make the safe way the easy way.
:::

::: recap
- List first, without blame.
- Three questions give four levels.
- Five sentences for all, eight questions per system.
- Trust grows by steps, with your own numbers.
:::
