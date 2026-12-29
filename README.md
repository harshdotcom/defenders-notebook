# The Defender's Notebook

A course from zero on cyber security, cryptography, AI security, how attackers are
getting stronger, and how to plan ahead. It is a plain static site: no server, no
tracking, and nothing to install to build it except Node.

- 5 opening pages, 105 lessons in five parts, three tested projects
- an attack decoder, a glossary, review questions and a page with all sources
- every example that shows an output was really run

It teaches defence. The attacks in it are small, work only on the example code beside
them, and are there to show why a protection is needed. Try such things only on your
own systems, or with written permission.

## Look at it

```sh
node tools/build.mjs
```

Then open `dist/index.html` in a browser. Node 20 or newer is enough.

`node tools/build.mjs --single` also writes `dist-single/index.html`, the whole
course in one file that you can send or keep offline.

## Put it on GitHub Pages

1. Make a repository on GitHub. On a free plan it has to be public.
2. In the repository, open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
3. Push this folder to the `main` branch:

   ```sh
   git init -b main
   git add .
   git commit -m "Add the course"
   git remote add origin https://github.com/YOUR-NAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it at
`https://YOUR-NAME.github.io/YOUR-REPOSITORY/`. Every later push updates it.
All links are relative, so it works under any repository name and any domain.

**Anyone on the internet can open a GitHub Pages site**, also when its repository
is private. (Only GitHub Enterprise Cloud can limit who sees one.)

## Change a lesson

| Folder | What is in it |
| --- | --- |
| `content/` | The lessons, in Markdown |
| `projects/` | The programs that the lessons build, with their tests |
| `assets/` | Style (base.css, look.css), script and fonts |
| `tools/look.mjs` | The look of this course: title pictures, home sections, chapter pages |
| `tools/` | The build, the drawing tool and the checker |
| `verified/` | What every example really printed |

The order of the lessons is in `tools/course.mjs`.

A code block says what must happen to it:

- `python run`: runs, and its output is shown
- `python error=KeyError`: must stop with exactly this error
- `sh run`: each line that starts with `$ ` is run
- `python plain`, `sh plain`: not run. The page says so, unless it comes from `projects/`
- extra words: `pkg` (needs the package `cryptography`), `toy` (never for real data),
  `unsafe` (wrong on purpose), `vary` (prints something different each time)

After you change an example, run the checker, then the build:

```sh
python3 -m venv .venv && .venv/bin/pip install cryptography
COURSE_PYTHON=$PWD/.venv/bin/python node tools/verify.mjs              # what changed
COURSE_PYTHON=$PWD/.venv/bin/python node tools/verify.mjs --projects   # also the projects' tests
COURSE_PYTHON=$PWD/.venv/bin/python node tools/verify.mjs --all        # everything again
node tools/build.mjs
```

The build stops if an example was not run, or if a link inside the site is broken.
The recorded results come from Python 3.13 and cryptography 51 on Linux.

## Facts get old

The parts on AI and on attackers describe the state of 27 December 2026. Key claims have
a source and a label: documented, reported, assessed or forecast. The page "Sources"
lists them all, so you can check what has changed.

See `LICENSES.md` for the fonts and libraries.
