---
title: Changing a picture so that nobody sees it
lead: Move every pixel by a tiny bit in the right direction, and a machine sees something else entirely. You can compute the right direction yourself.
---
## A classifier you can read

Our camera sees 5 × 5 points, each between 0 (dark) and 1 (bright). A small program decides: **cross** or **circle**? It multiplies each point by a weight and adds everything up. Above zero means cross.

```python run type
cross  = [1,0,0,0,1, 0,1,0,1,0, 0,0,1,0,0, 0,1,0,1,0, 1,0,0,0,1]
circle = [0,1,1,1,0, 1,0,0,0,1, 1,0,0,0,1, 1,0,0,0,1, 0,1,1,1,0]
weights = [(a - b) / 10 for a, b in zip(cross, circle)]          # the simplest way to "learn"

def score(picture):
    return sum(w * x for w, x in zip(weights, picture))

print("cross: ", round(score(cross), 2))
print("circle:", round(score(circle), 2))
```

## The attack

You want the machine to call the cross a circle, but no person should notice. You may change each point only a little.

::: predict Which points do you change, and in which direction?
---
**All** of them, and each one in the direction that lowers the score: a bit darker where the weight is positive, a bit brighter where it is negative. Each step is tiny, but they all push the same way.
:::

```python run type
cross  = [1,0,0,0,1, 0,1,0,1,0, 0,0,1,0,0, 0,1,0,1,0, 1,0,0,0,1]
circle = [0,1,1,1,0, 1,0,0,0,1, 1,0,0,0,1, 1,0,0,0,1, 0,1,1,1,0]
weights = [(a - b) / 10 for a, b in zip(cross, circle)]
sign = lambda v: (v > 0) - (v < 0)

def score(picture):
    return sum(w * x for w, x in zip(weights, picture))

for step in [0, 0.1, 0.2, 0.3, 0.4, 0.5]:
    changed = [min(1, max(0, x - step * sign(w))) for x, w in zip(cross, weights)]
    print(f"change per point {step:.1f}: score {score(changed):+.2f}  {'cross' if score(changed) > 0 else 'CIRCLE'}")
```

With 25 points you need a large change. But look at what happens with more points:

```python run type
for points in [25, 1_000, 50_000, 1_000_000]:
    # a clear picture has the score 1; each point contributes 'step * average weight' to the push
    average_weight = 1 / points ** 0.5
    needed = 1 / (points * average_weight)
    print(f"{points:>9,} points: a change of {needed:.4f} per point is enough")
```

```sketch w=600 h=170 alt="Many small arrows all pointing the same way add up to one big arrow."
for(let i=0;i<14;i++) arrow([20+i*22,60],[36+i*22,60],{c:'mut'}); text(20,34,'a million tiny pushes, all the same way',{size:19,c:'soft'}); arrow([350,60],[400,60],{c:'dim'}); shape('line',[420,60,570,60],{c:'mut',sw:7}); arrow([560,60],[590,60],{c:'mut'}); text(20,120,'random noise pushes in all directions and cancels out.\na computed change does not.',{size:18})
```

In a photo with a million points, a change of one thousandth is enough in this simple calculation. No eye can see that. These pictures are called **adversarial examples**. They have been studied for deep networks since 2013, and it works there too: the network itself tells the attacker the best direction.

## Outside the computer

- Stickers on a traffic sign that a person takes for dirt.
- Glasses with a special pattern in front of a face recognition camera.
- A sound that a person hears as noise and a voice assistant hears as a command.

In the real world, the angle, the light and the distance change. That makes it harder, but researchers have shown all three.

::: trap "We keep the model secret"
Attackers can train a copy of their own and compute the change on that. It often works on the original too, because models trained on similar data make similar mistakes. And whoever may ask often enough can feel their way to the edge even without any copy.
:::

## What helps

1. **Train with attacks.** Show the model such examples during training. It becomes more robust, usually a little less exact, and never perfect.
2. **Several independent senses.** A car compares camera, radar and map. It is hard to fool all three in the same way at the same moment. ([Robots](@robots))
3. **Limits outside the model.** Whatever the camera says about a sign, the car does not drive 120 in a school zone.
4. **Know your opponent.** For sorting holiday photos, nobody will bother. For a spam filter, somebody tries every day.

::: exercise Test your filter
Build a simple word-weight spam filter, and make a message pass it by adding harmless words.
---
```python run
weights = {"free": 2, "winner": 3, "money": 2, "tea": -1, "order": -1.5, "thanks": -1, "monday": -1}

def spam(text):
    return sum(weights.get(w, 0) for w in text.lower().split()) > 2

message = "winner free money"
print(spam(message))
print(spam(message + " thanks order monday tea thanks order"))
```
The same idea in words: many small pushes. That is why spam mails sometimes contain a strange block of friendly text at the end.
:::

::: quiz Why does random noise usually not fool a classifier, while a computed change does?
- [ ] Noise is weaker
- [x] Random changes cancel each other, computed ones all push the score in the same direction
- [ ] The computer recognises noise
---
The same strength for each point, but an entirely different sum.
:::

::: recap
- Many tiny changes in the right direction add up.
- The more points, the smaller the change.
- Defend with training, several senses, and limits outside the model.
:::
