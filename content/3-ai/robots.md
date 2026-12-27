---
title: When software can touch you
lead: A robot, a drone, a car, a door lock. Here a mistake is not a wrong letter on a screen but a moving arm. If you want to work with physical AI, this lesson is for you.
---
## Three new things

In a computer system, we protect secrets first. ([The three goals](@why-security)) For machines that move, the order changes:

1. **Safety:** nobody gets hurt.
2. **Integrity:** it does what it was told, and by the right person.
3. **Availability:** it reacts in time. An answer that comes two seconds late can be as bad as a wrong one.
4. Only then secrecy.

And there is a new way in: the **senses**. Nobody has to break into the computer if they can change what it sees.

```sketch w=600 h=190 alt="A loop: world, sensors, decision, motors, world. Red arrows attack the sensors and the commands. A green box, the safety controller, stands before the motors."
box(10,60,90,48,'sensors',{c:'mut',tc:'ink',size:18}); arrow([104,84],[142,84]); box(146,60,104,48,'decision\n(AI)',{c:'soft',tc:'ink',size:17}); arrow([254,84],[292,84]); box(296,52,130,64,'safety\ncontroller',{c:'ok',fill:'ok',tc:'ink',size:18}); arrow([430,84],[468,84]); box(472,60,100,48,'motors',{c:'ref',tc:'ink',size:18}); arrow([522,112],[522,160]); line(522,160,55,160,{c:'ref'}); arrow([55,160],[55,112],{c:'ref'}); text(240,182,'the world',{size:18,c:'ref'}); arrow([55,20],[55,56],{c:'mut'}); text(70,30,'false light, sound, GPS',{size:17,c:'mut'}); arrow([361,16],[361,48],{c:'mut'}); text(376,30,'false commands',{size:17,c:'mut'})
```

## Do not believe one sense

A small delivery robot has three ways to know its speed: the wheels, a camera, and GPS. Somebody sends a false GPS signal.

```python run type
from statistics import median

steps = [  # wheels, camera, gps, in metres per second
    (1.0, 1.1, 1.0),
    (1.0, 0.9, 1.1),
    (1.0, 1.0, 4.8),            # false signal starts
    (1.1, 1.0, 6.5),
    (1.0, None, 7.2),           # the camera fails as well
]

def judge(values):
    known = [v for v in values if v is not None]
    if len(known) < 2:
        return None, "STOP: too few senses"
    m = median(known)
    odd = [v for v in known if abs(v - m) > 0.5]
    if len(known) == 2 and abs(known[0] - known[1]) > 0.5:
        return None, "STOP: two senses, two opinions"
    return m, f"ignoring {odd}" if odd else "all agree"

for values in steps:
    print(values, "->", *judge(values))
```

::: predict Why take the middle value, and not the average?
---
The average of 1.0, 1.0 and 4.8 is 2.3, and so one liar pulls it along. The **median** is 1.0. One liar among three has no influence. With two senses that disagree you cannot know who lies, and then the only right answer is a safe stop.
:::

## The simple guard in front of the motors

A model may plan the way. But between the model and the motors stands a **small, dull program** that knows only limits and that nobody can talk into anything:

```python run type
MAX_SPEED, MAX_CHANGE, MIN_DISTANCE = 1.5, 0.3, 0.6      # m/s, m/s per step, metres

class Guard:
    def __init__(self):
        self.speed, self.stopped = 0.0, False
    def command(self, wanted, distance, age_ms):
        if distance is None or distance != distance or distance < MIN_DISTANCE or age_ms > 200:
            self.speed, self.stopped = 0.0, True              # stays stopped until a person resets it
        if self.stopped:
            return 0.0
        if wanted != wanted:                                  # "not a number" is not a speed
            wanted = 0.0
        wanted = max(0.0, min(MAX_SPEED, wanted))
        self.speed = max(self.speed - MAX_CHANGE, min(self.speed + MAX_CHANGE, wanted))
        return round(self.speed, 2)

g = Guard()
for wanted, distance, age in [(1.0, 5, 20), (99, 5, 20), (float("nan"), 5, 20), (1.0, 5, 20), (1.0, 0.4, 20), (1.0, 5, 20)]:
    print(f"wanted {wanted:>5}, distance {distance:>3} m -> {g.command(wanted, distance, age)} m/s")
```

It treats old data as no data (`age_ms`), and once it has stopped, it stays stopped. In real machines this part runs on its own hardware, with its own sensor, and there is a red button that cuts the power, with no software in between.

::: case Humanoid robots, 2025 and 2026
In September 2025, researchers showed that several robots made by Unitree could be taken over by Bluetooth from nearby, because every robot used the same built-in key. One robot could infect the next. [[documented]] ([IEEE Spectrum](https://spectrum.ieee.org/unitree-robot-exploit)) In August 2026, new holes were published for the G1 model: writing by Bluetooth without pairing, and a cloud service that did not check who a robot belonged to. The maker repaired the cloud part. The Bluetooth part is harder to fix. [[reported]] ([Security Affairs](https://securityaffairs.com/198085/hacking/hack-one-robot-reach-the-next-unitree-g1-security-flaws.html))
:::

Look at the causes: a shared key, no [check of ownership](@access-control), a text pasted into a command. All from part 1. The robot is new. The mistakes are not.

## A checklist for your first robot

1. **Change** all default passwords and keys.
2. Its own network, with no way to your other computers. ([Zero trust](@network-attacks))
3. Switch off radio you do not need, Bluetooth above all.
4. Signed updates only. ([Signatures](@signatures))
5. A guard with hard limits, outside the model.
6. A stop button that works without software, and you test it.
7. When the connection breaks, it goes into a **safe state**. For a robot on wheels, that means stopping. For a drone, it means landing slowly.

::: exercise What is the safe state?
For each: (a) an electric door in a fire, (b) a robot arm holding a heavy box, (c) a pump for cooling, (d) a self-driving car on a motorway.
---
(a) **Unlocked**, so people can get out, even if a thief could get in. (b) Hold still, with brakes. Without power the arm must not fall. (c) Keep running, since stopping is the danger. (d) Not a sudden stop, but slowing down, with lights, to the side of the road. "Off" is not always safe. You have to think about it for every machine.
:::

::: quiz Why does the guard not use AI?
- [ ] AI is too expensive
- [x] It must be so simple that people can check it completely, and nobody can talk to it
- [ ] AI cannot compute speed
---
Clever planning, simple limits. That division is one of the most useful ideas in physical AI.
:::

::: recap
- Safety first, and then the rest.
- Senses can be fooled. Compare several, and stop when unsure.
- A small, plain guard stands between model and motors.
- Think about the safe state before you build.
:::
