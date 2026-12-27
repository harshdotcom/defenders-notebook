---
title: A box to play in
lead: Some programs must run, although you do not trust them: a model's code, a stranger's file, a new package. So give them a room without doors.
---
## The idea

A **sandbox** is a place in which a program sees only what you put inside. Everything else does not exist for it: your files, your network, your keys.

```sketch w=600 h=180 alt="A program inside a closed box: a small folder and a clock are inside; keys, network and other files are outside."
box(150,20,290,140,'',{c:'ok',sw:3}); box(174,44,110,46,'program',{c:'mut',fill:'mut',tc:'ink',size:18}); box(306,44,112,46,'one folder',{c:'own',tc:'ink',size:18}); text(174,124,'time: 2 s   memory: 200 MB',{size:17,c:'soft'}); text(12,50,'your keys',{size:19,c:'own'}); cross(60,72,12); text(456,50,'the network',{size:19,c:'ref'}); cross(504,72,12); text(12,130,'your files',{size:19,c:'own'}); cross(60,152,12)
```

What does it need? Five limits: **files, network, rights, memory, time**.

## Limits you can set yourself

An ordinary Linux system lets you limit a program before it starts. This is not a full sandbox, but it shows the principle, and it stops many accidents.

```python run type
import resource, subprocess, sys, tempfile

def limits():
    resource.setrlimit(resource.RLIMIT_CPU, (1, 1))                      # 1 second of computing
    resource.setrlimit(resource.RLIMIT_AS, (300 * 2**20, 300 * 2**20))   # 300 MB of memory
    resource.setrlimit(resource.RLIMIT_FSIZE, (1000, 1000))              # files of at most 1000 bytes
    resource.setrlimit(resource.RLIMIT_CORE, (0, 0))

def run(code):
    with tempfile.TemporaryDirectory() as folder:
        try:
            r = subprocess.run([sys.executable, "-I", "-c", code], cwd=folder, env={},   # no environment: no keys
                               capture_output=True, text=True, timeout=5, preexec_fn=limits)
        except subprocess.TimeoutExpired:
            return "stopped: too long"
        if "memory" in r.stderr.lower():
            return "stopped: too much memory"
        if r.returncode:
            return "stopped: " + (r.stderr.strip().splitlines() or [f"signal {-r.returncode}"])[-1][:60]
        return "ok: " + r.stdout.strip()[:60]

print(run("print(6 * 7)"))
print(run("while True: pass"))
print(run("x = bytearray(10**9)"))
print(run("open('big', 'w').write('x' * 10**6)"))
print(run("import os; print(dict(os.environ).get('API_KEY'))"))
```

::: predict What can the program in this box still do that you would not like?
---
It can still **read** every file that your user can read, and it can still use the **network**. Those two need more than limits. They need a wall.
:::

## Stronger walls

| | What separates | Good for |
|---|---|---|
| Limits, own user | Rights | Accidents |
| **Container** (Docker, Podman) | Own view of files, network and processes, but the **same kernel** | Known programs, tests |
| **Small virtual machine** (Firecracker, gVisor is in between) | Own kernel | Code by strangers or by a model |
| **Another computer** without network | Everything | Dangerous files |

A container run with care looks like this. We do not run it here, because this page was checked on a machine without Docker.

```sh plain
$ docker run --rm --network none --read-only --cap-drop ALL \
    --security-opt no-new-privileges --memory 300m --pids-limit 50 \
    --user 1000:1000 -v "$PWD/in:/in:ro" python:3.13-slim python -I /in/job.py
```

Read it as a list: no network, nothing can be written, no special rights, little memory, few processes, not as administrator, one folder, and that one read-only.

::: trap Doors people leave open
`-v /:/host` gives it all files. `-v /var/run/docker.sock:...` gives it the right to start **new** containers without limits, and so everything. `--privileged` switches the walls off. You find all three in instructions on the internet.
:::

## For agents that write programs

1. New, empty box for each task. Thrown away afterwards.
2. No network, or only a short list of addresses.
3. A copy of the code, not the original. The result comes out as a **change to look at**.
4. No keys inside. If one is needed, a helper outside uses it on the agent's behalf.
5. A limit for time and money.

::: exercise Keys outside the box
The agent in the box must read from one internal service that needs a key. How does it get the data without seeing the key?
---
A small program **outside** has the key. The box may talk only to this program, at one address. It checks: only reading, only these pages, at most 100 per hour. Then it adds the key and passes the request on. The agent can be fooled as much as you like. It cannot give away what it never had.
:::

::: quiz Why is a container a weaker wall than a virtual machine?
- [ ] It is newer
- [x] All containers share the kernel of the host, and a mistake there is a door for all
- [ ] It has no limits
---
For your own programs, containers are fine. For code by strangers, take the extra kernel.
:::

::: recap
- Limit files, network, rights, memory and time.
- Containers share a kernel, small virtual machines do not.
- Keys stay outside the box.
- Throw the box away after each task.
:::
