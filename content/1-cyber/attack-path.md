---
title: How a break-in unfolds
lead: An attack is a chain of steps, not a single trick. A defender only has to break one link, and there are many.
---
## A chain, not a moment

Films show a break-in as ten seconds of fast typing. Real ones have steps, and between the steps there is time.

```sketch w=600 h=215 alt="Six linked steps: look around, get in, stay, move, take, use."
flow(8,24,[['look\naround','mut'],['get in','mut'],['stay','mut'],['move','mut'],['reach\nthe goal','mut']],{gap:30,bh:60,size:18});
const y=128; [['less to see','ok'],['patches,\nstrong login','ok'],['watch new\nprograms','ok'],['walls\ninside','ok'],['backups,\nalerts','ok']].forEach(([t,c],i)=>{text(8+i*122+46,y,t,{size:17,anchor:'middle',c:'ok'})}); text(12,200,'red: what the attacker must do     green: what can stop it',{size:17,c:'soft'})
```

1. **Look around.** Which addresses, programs, people and leaked passwords are out there?
2. **Get in.** A stolen login, an unpatched program, a person who opens the wrong file.
3. **Stay.** Something that survives a restart, or a second account.
4. **Move.** From the first machine to a better one, often with passwords found on the way. This is called **lateral movement**.
5. **Reach the goal.** Copy the data, encrypt it, change it, or just wait.

The public catalogue of what attackers do at each step is [MITRE ATT&CK](https://attack.mitre.org/). It names hundreds of techniques, each with real examples and ways to notice it. You do not learn it by heart. You look things up in it.

## Two numbers

::: idea The defender's advantage
An attacker must get **every** step right. A defender must notice or stop **one**.
:::

You may have heard it the other way round: "the attacker needs to be lucky only once". That is true only for the first step. Here is the chain with numbers.

::: predict Five steps, each stopped or noticed only half of the time. How often does the attacker reach the goal?
```python run
success = 1.0
for step in ["look around", "get in", "stay", "move", "reach the goal"]:
    success *= 0.5
    print(f"{step:<15} still going: {success:.1%}")
```
---
About 3 times in 100. Each control was mediocre, and together they are strong. This is **defence in depth**: several different layers, none of them perfect.
:::

The trick only works if the layers fail **independently**. Five locks that all open with the same stolen key are one lock.

## A real chain

::: case Poland's energy sector, 29 December 2025
Attackers hit more than 30 wind and solar farms, a manufacturer and a large heating plant on one winter day. At the grid connection points they damaged control devices, so that operators lost contact, though electricity kept flowing. At the heating plant they had been inside for a long time and had stolen privileged accounts. Their last step was a program that wipes disks, and there the plant's detection software blocked it. Heat for almost half a million people stayed on. [[documented]] ([CERT Polska](https://cert.pl/en/posts/2026/01/incident-report-energy-sector-2025/), January 2026)
:::

Look at it as a chain. Getting in, staying and moving all succeeded at the heating plant. One link at the very end held. That is both a success and a warning: nobody should have to depend on the last link.

::: exercise Break the chain in the tea shop
An attacker sends Ravi a fake message from the "payment provider", gets his password, logs in to the shop's mail, finds the link to the customer list and copies it. Name one control for each step.
---
- **Fake message:** Ravi opens the provider only from his bookmark, never from a message.
- **Password:** a passkey, which does not work on a fake page. ([Second factors](@second-factor))
- **Mail login:** an alert for a login from a new device.
- **Finding the link:** no links to private data in mails, and search for old ones.
- **Copying the list:** the list opens only for two named accounts, and a full download raises an alert.

Any **one** of these stops the story.
:::

::: quiz Why does it help to put walls between the parts of a network?
- [ ] It keeps attackers from getting in
- [x] It makes the step "move" harder, so one lost machine is not everything
- [ ] It makes the network faster
---
Assume that sometimes somebody gets in. Then the question is how far they can walk.
:::

::: recap
- Look around, get in, stay, move, reach the goal.
- Break one link, and the attack ends.
- Layers help when they fail for different reasons.
:::
