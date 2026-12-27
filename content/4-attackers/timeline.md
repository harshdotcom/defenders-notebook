---
title: Forty years in twelve steps
lead: Attackers did not become strong in one day. Each step used what the last one had left behind. Look at the whole row, and the next step is less of a surprise.
---
## The row

| Year | What happened | What was new |
|---|---|---|
| **1988** | The Morris worm slows down about 6,000 computers, perhaps a tenth of the internet ([LLNL](https://st.llnl.gov/news/look-back/1988-morris-worm-internets-first-cyberattack)) | It spreads **by itself** |
| **2000** | A love letter by mail runs on millions of computers | It uses **curiosity** |
| **2010** | Stuxnet damages centrifuges in Iran ([IEEE Spectrum](https://spectrum.ieee.org/the-real-story-of-stuxnet)) | Software breaks **machines** |
| **2013** | CryptoLocker locks files and demands bitcoin | **A payment** that works worldwide |
| **2017** | WannaCry hits hospitals, although the repair was two months old ([NAO](https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/)) | A state's **leaked tool** in the hands of criminals |
| **2017** | NotPetya comes with the update of a tax program and hits the world ([White House](https://trumpwhitehouse.archives.gov/briefings-statements/statement-press-secretary-25)) | The **update** as a weapon |
| **2020** | A changed SolarWinds update reaches up to 18,000 customers ([GAO](https://gao.gov/blog/solarwinds-cyberattack-demands-significant-federal-and-private-sector-response-infographic)) | **Patience**, and choosing few victims among many |
| **2021** | Colonial Pipeline stands still after one old password ([Dark Reading](https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account/d/d-id/1341237)) | Crime with **rented tools** stops a country's fuel |
| **2024** | The XZ back door is found by luck ([overview](https://en.wikipedia.org/wiki/XZ_Utils_backdoor)) | Years of friendly **trust building** |
| **2025** | A worm spreads through npm packages ([CISA](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem)) | Developers' **keys** as fuel |
| **2025** | A spying campaign lets an AI do 80 to 90 percent of the work ([Anthropic](https://www.anthropic.com/news/disrupting-AI-espionage)) | Few **people**, much work |
| **2026** | One person's agents test hundreds of organisations ([CrowdStrike](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/)) | It becomes **cheap** |

## Three things that never changed

::: predict Look at the table again. Which three weaknesses appear again and again?
---
1. **Something known was not repaired** (1988, 2017, 2021).
2. **Trust that nobody checked** (2017, 2020, 2024, 2025).
3. **Everything was connected with everything** (1988, 2017, 2021).

These are [updates](@patching), [supply chain](@dependencies) and [walls inside](@network-attacks). You know them all from part 1.
:::

## And three that did

```sketch w=600 h=230 alt="Three rising lines over time: how much can be done at once, how fast, and how few people it needs."
line(60,190,570,190,{c:'soft'}); line(60,190,60,20,{c:'soft'}); shape('path',['M64 180 C 260 170, 420 130, 556 40'],{c:'mut',sw:3.4}); shape('path',['M64 60 C 220 70, 400 140, 556 176'],{c:'ref',sw:3.4}); text(330,48,'how many at once',{size:18,c:'mut'}); text(90,44,'people and time needed',{size:18,c:'ref'}); text(60,216,'1988',{size:17,c:'soft',anchor:'middle'}); text(556,216,'2026',{size:17,c:'soft',anchor:'middle'})
```

(The curves are drawn by feeling, to show the direction. They are not measured.)

- **Reach:** from one computer to hundreds of organisations at the same time.
- **Division of labour:** nobody has to be able to do everything any more. ([The business](@crime-economy))
- **Price:** what took a team months now costs a few thousand dollars in some documented cases. ([Agents](@agent-attacks))

The **tricks** have changed much less than the **costs**. This is the main idea of this whole part. Keep it in mind when you plan: you do not need a new defence for each headline. You need the old ones, faster and everywhere.

::: exercise Your own row
Choose one event from the table and read its source. Write three sentences: how did they get in, why did it spread, and which one measure would have made it small?
---
For Colonial Pipeline: in through an old remote access account with only a password. The company shut down the pipeline itself, because nobody was sure how far the attackers were. A second factor, or simply deleting the unused account, would very probably have stopped this way in. And good [walls](@packets) between office and pipeline would have made the decision easier.
:::

::: quiz What has fallen most over the forty years?
- [ ] The number of attacks
- [x] The cost of attacking many targets at once
- [ ] The value of data
---
When the cost falls, targets become worthwhile that were too small before. Meera's shop, for example.
:::

::: recap
- Each step used something the last one left behind.
- Old weaknesses: not repaired, trusted blindly, all connected.
- New: reach, division of labour, price.
:::
