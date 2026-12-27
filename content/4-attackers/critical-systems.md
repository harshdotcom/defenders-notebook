---
title: Power, water, factories
lead: What if the target is not a file but a valve? A calm look at what has happened, what has not, and why.
---
## Two worlds that grew together

An office computer lives five years and gets updates each month. The controller of a pump lives **twenty-five** years, and nobody wants to touch it, because it runs. For a long time such machines were alone. Today they are connected, because somebody wants to read the numbers from home.

| | Office (IT) | Machines (OT) |
|---|---|---|
| First goal | Secrecy | [Safety](@robots), then running on |
| Age | 3 to 6 years | 15 to 30 years |
| Update | Each month | When the plant is standing still, once a year |
| Login | Usual | Many old protocols know none |
| A mistake costs | Data, money | Perhaps health |

## What has happened

::: case Wind, sun and heat in Poland, 29 December 2025
Attackers struck more than **30 wind and solar farms**, a factory, and a plant that heats the homes of nearly half a million people. At the farms, they destroyed the software of devices and deleted files. The control centre could not reach the farms any more. **But electricity was still produced, and the heating kept running.** At the heating plant, a protection program stopped the deleting. The Polish CERT found a large overlap with the infrastructure of a group that other states link to Russia. ([CERT Polska](https://cert.pl/en/posts/2026/01/incident-report-energy-sector-2025/), and a [follow-up of August 2026](https://cert.pl/en/posts/2026/08/incident-follow-up-report-energy-sector-2025/)) [[documented]]
:::

::: predict Read it again. What did the attackers achieve, and what not?
---
Achieved: a coordinated attack on many places in one day, broken devices, and no view for the control centre. Not achieved: no power cut, no cold homes. Why? The turbines go on turning **by themselves** when the connection is lost. That is the [safe state](@robots) from the robot lesson, on a large scale. And one wall held at the most important place.
:::

::: case A car maker stands still, autumn 2025
After an attack, Jaguar Land Rover stopped production for weeks. The cost for the British economy was estimated at **1.9 billion pounds**, and more than 5,000 other organisations were affected, most of them suppliers. ([The Register](https://www.theregister.com/2025/10/22/jaguar_lander_rover_cost/)) [[assessed]]
:::

Notice: nobody had to attack a machine. It was enough that the **orders and parts lists** were gone. Very often, "critical" is not the machine, but the computer that says what the machine should do next.

## Draw the ways

```python run type
ways = {"internet": ["office"], "office": ["office", "report server"], "report server": ["control"],
        "control": ["pump", "valve"], "supplier": ["control"], "pump": [], "valve": []}

def reach(start, ways):
    seen, todo = set(), [start]
    while todo:
        x = todo.pop()
        for y in ways[x]:
            if y not in seen:
                seen.add(y); todo.append(y)
    return seen

print("today:   from the internet you reach", sorted(reach("internet", ways)))
better = {**ways, "control": ["pump", "valve", "report server"], "report server": [], "supplier": []}
print("better:  from the internet you reach", sorted(reach("internet", better)))
```

The trick is the **direction**. The control system **sends** its numbers out. Nobody asks from outside. There is even hardware for that, a "data diode", which can only pass light in one direction. And the supplier no longer has a permanent way in. The door is opened when they call.

## Six rules for machines

1. **List** what is there. Many plants do not know it.
2. **Nothing directly on the internet.**
3. **One guarded crossing** between office and machines.
4. **Remote access only on request,** with a passkey and a person who watches.
5. **It must work without the network,** by hand, and you practise that.
6. **Backups of the controllers' programs too,** on paper or a stick in the safe.

::: exercise Your water at home
Think of a small "critical system" around you: the lift, the heating, the pump on the roof. What happens if its control fails? Who can run it by hand? Who knows how?
---
The question "who knows how?" is usually the important one. Often it is a single person who retires next year. Write the steps on a sheet and hang it next to the machine. That is real security work.
:::

::: quiz Why did the lights stay on in Poland although the control centre was blind?
- [ ] The attackers gave up
- [x] The farms keep producing by themselves when the connection is lost
- [ ] The devices were repaired within minutes
---
Good design beats many alarms. Plan what happens when the connection is gone.
:::

::: recap
- Machines are old, connected, and must keep running.
- Real attacks have done damage. Most have not caused blackouts.
- Direction matters: data goes out, commands do not come in.
- Practise working by hand.
:::
