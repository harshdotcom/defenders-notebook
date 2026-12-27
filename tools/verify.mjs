// Runs every Python and shell example in the lessons and records exactly what happened
// in verified/results.json. The site shows those recorded results.
//   node tools/verify.mjs             only examples that changed
//   node tools/verify.mjs --all       everything again, and report any difference
//   node tools/verify.mjs --projects  also run the tests of the projects
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync, cpSync } from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { tmpdir, cpus } from 'node:os';
import { join } from 'node:path';
import { lessonFiles } from './course.mjs';
import { allCode, exampleKey, frontmatter } from './lesson.mjs';

const root = new URL('..', import.meta.url).pathname, all = process.argv.includes('--all');
const py = process.env.COURSE_PYTHON ?? 'python3';   // a Python that has the "cryptography" package
const file = join(root, 'verified/results.json');
const old = existsSync(file) ? JSON.parse(readFileSync(file)).examples : {};
const version = execFileSync(py, ['--version']).toString().trim();
const cryptography = execFileSync(py, ['-c', 'import cryptography; print(cryptography.__version__)']).toString().trim();
const openssl = execFileSync('openssl', ['version']).toString().trim().split(' ').slice(0, 2).join(' ');
const work = join(tmpdir(), 'security-course-verify'); mkdirSync(work, { recursive: true });
const sh = (cmd, args, o = {}) => new Promise(res => {
  const p = spawn(cmd, args, { ...o, env: { PATH: process.env.PATH, LANG: 'C.UTF-8', HOME: o.cwd, PYTHONHASHSEED: '0', PYTHONDONTWRITEBYTECODE: '1', NO_COLOR: '1', PYTHONWARNINGS: 'error::SyntaxWarning', TZ: 'UTC', ...(o.env ?? {}) } });
  let stdout = '', stderr = '', late = false;
  const t = setTimeout(() => { late = true; p.kill('SIGKILL'); }, o.limit ?? 40000);
  p.stdout.on('data', d => stdout += d); p.stderr.on('data', d => stderr += d);
  p.on('error', e => { clearTimeout(t); res({ code: -1, stdout, stderr: String(e) }); });
  p.on('close', (code, sig) => { clearTimeout(t); res({ code: late ? 'timeout' : code ?? sig, stdout, stderr }); });
  p.stdin.on('error', () => {}); p.stdin.end(o.stdin ?? '');
});
const tidy = (s, dir) => s.replaceAll(dir + '/', '').replaceAll(dir, '~/notebook').replace(/Ran (\d+ tests?) in [\d.]+s/g, 'Ran $1').replace(/\s*[~^]*\^[~^]*(?=\n)/g, m => m).replace(/File "\/usr\/lib\/python3\.\d+\//g, 'File ".../').replaceAll(root, '');

const jobs = new Map(), problems = [], results = {};
for (const f of [...lessonFiles(), { id: 'home', path: join(root, 'content/home-trace.md') }]) {
  if (!existsSync(f.path)) continue;
  for (const c of allCode(frontmatter(readFileSync(f.path, 'utf8')).body)) {
    if (!['python', 'sh'].includes(c.info.lang)) continue;
    if (!c.info.mode) { problems.push(`${f.id}: block without a mode: ${c.code.split('\n')[0]}`); continue; }
    if (c.info.mode !== 'plain') jobs.set(exampleKey(c.code, c.info), { ...c, id: f.id });
  }
}
const todo = [...jobs].filter(([k]) => all || !old[k]);
for (const [k] of jobs) if (old[k]) results[k] = old[k];
const one = async ([key, j]) => {
  const dir = join(work, key), o = j.info; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  if (o.use) cpSync(join(root, 'projects', o.use), dir, { recursive: true });
  let r;
  if (o.lang === 'python') {
    const f = o.file ?? 'main.py'; writeFileSync(join(dir, f), j.code + '\n');
    r = await sh(py, o.mode === 'test' ? ['-m', 'unittest', '-v', f] : [f, ...(o.args ?? '').split(' ').filter(Boolean)], { cwd: dir, stdin: (o.stdin ?? '').replaceAll('\\n', '\n') });
  } else {
    // each line that starts with "$ " is a command; the transcript is what the page shows
    const cmds = j.code.split('\n').reduce((a, l) => { if (l.startsWith('$ ')) a.push(l.slice(2)); else if (a.length) a[a.length - 1] += '\n' + l; return a; }, []);
    writeFileSync(join(dir, '.run.sh'), `exec 2>&1\n` + cmds.map(c => `printf '%s\\n' '$ ${c.replaceAll("'", "'\\''")}'\n${c}`).join('\n') + '\n');
    r = await sh('bash', ['.run.sh'], { cwd: dir, env: { PYTHONPATH: '', PATH: (py.includes('/') ? py.replace(/\/[^/]+$/, ':') : '') + process.env.PATH } });
  }
  const at = `${j.id} [${o.lang} ${o.mode}] ${j.code.split('\n').find(l => /\S/.test(l))}`;
  const out = { stdout: tidy(r.stdout, dir), stderr: tidy(r.stderr, dir) };
  let bad = '';
  if (o.mode === 'error') { if (r.code === 0) bad = 'should stop with an error, but did not'; else if (!new RegExp(`^(\\w+\\.)*${o.error}\\b`, 'm').test(r.stderr)) bad = `expected ${o.error}`; }
  else if (r.code !== +(o.exit ?? 0)) bad = `exit ${r.code}`;
  if (o.mode === 'run' && o.lang === 'python' && r.stderr && !o.stderr) bad ||= 'wrote to stderr';
  if (o.expect && !(r.stdout + r.stderr).includes(o.expect)) bad ||= `output lacks "${o.expect}"`;
  if (all && old[key] && !o.vary && (old[key].stdout !== out.stdout || old[key].stderr !== out.stderr)) bad ||= 'differs from the recorded result';
  if (bad) problems.push(`--- ${at}\n${bad}\n${r.stderr.slice(-1500)}${r.stdout.slice(-600)}`);
  if (!bad || all) results[key] = out;
  rmSync(dir, { recursive: true, force: true });
};
const queue = [...todo]; await Promise.all(Array.from({ length: cpus().length }, async () => { while (queue.length) await one(queue.shift()); }));
if ((all || process.argv.includes('--projects')) && existsSync(join(root, 'projects'))) for (const p of readdirSync(join(root, 'projects'), { withFileTypes: true })) {
  if (!p.isDirectory()) continue;
  const r = await sh(py, ['-m', 'unittest', 'discover', '-p', 'test_*.py'], { cwd: join(root, 'projects', p.name) });
  console.log(`projects/${p.name}: tests ${r.code === 0 ? 'ok' : 'FAILED'} ${(r.stderr.match(/^Ran .*$/m) ?? [''])[0]}`);
  if (r.code !== 0) problems.push(`--- projects/${p.name}\n${r.stderr}`);
}
const count = {}; for (const [, j] of jobs) { const k = j.info.lang === 'sh' ? 'shell' : j.info.mode; count[k] = (count[k] ?? 0) + 1; }
mkdirSync(join(root, 'verified'), { recursive: true });
writeFileSync(file, JSON.stringify({ version, cryptography, openssl, count, examples: Object.fromEntries(Object.entries(results).sort()) }, null, 1));
if (process.argv.includes('--show')) for (const [k, j] of todo) if (results[k]) console.log(`\n### ${j.id}\n${results[k].stdout.slice(0, +(process.env.SHOW ?? 900))}${results[k].stderr.slice(-400)}`);
console.log(problems.join('\n'));
console.log(`${version}, cryptography ${cryptography}, ${openssl}: ${jobs.size} examples ${JSON.stringify(count)}, ${todo.length} run now, ${problems.length} problems`);
if (problems.length) process.exitCode = 1;
