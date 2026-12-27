// The order of the course. Every lesson may only use ideas from lessons above it.
import { existsSync } from 'node:fs';
export const site = { title: "The Defender's Notebook", sub: 'cyber security, cryptography and AI security from first principles', prefix: 'tdn' };
export const parts = [
  { id: 'start', dir: '0-start', title: 'Before you start', blurb: '', lessons: ['why-security', 'how-to-use', 'rules', 'setup', 'roadmap'] },
  { id: 'cyber', dir: '1-cyber', n: 1, title: 'Cyber security', blurb: 'How systems are really broken into, and what stops it. You build small things, break your own copies, and fix them.',
    groups: [['Think like a defender', ['assets-threats', 'threat-model', 'attack-path', 'design-principles']],
      ['Inside one computer', ['bytes', 'memory-bugs', 'permissions', 'malware']],
      ['On the network', ['packets', 'dns', 'http', 'network-attacks']],
      ['People and accounts', ['passwords', 'second-factor', 'sessions', 'access-control', 'social-engineering']],
      ['Software and the web', ['sql-injection', 'command-path', 'xss', 'csrf-ssrf', 'secrets-config', 'dependencies']],
      ['Running a defence', ['patching', 'cloud', 'logging-detection', 'incident-response', 'ransomware-backups', 'testing', 'project-notes']]] },
  { id: 'crypto', dir: '2-crypto', n: 2, title: 'Cryptography', blurb: 'The mathematics that lets strangers trust each other. Every idea is worked by hand with small numbers first, then run with a real library.',
    groups: [['Secrets with one key', ['crypto-goals', 'caesar', 'classical', 'one-time-pad', 'randomness', 'key-size', 'stream-ciphers', 'block-ciphers', 'modes']],
      ['Proof that nothing changed', ['hashes', 'mac', 'aead', 'password-hashing']],
      ['Two keys', ['clock-arithmetic', 'inverses', 'diffie-hellman', 'rsa', 'rsa-pitfalls', 'elliptic-curves', 'signatures']],
      ['Cryptography at work', ['certificates', 'tls', 'secure-messaging', 'merkle-trees', 'secret-sharing', 'zero-knowledge']],
      ['After quantum computers', ['quantum', 'lattices', 'post-quantum']],
      ['Use it well', ['crypto-mistakes', 'project-vault']]] },
  { id: 'ai', dir: '3-ai', n: 3, title: 'AI security', blurb: 'What goes wrong when a program learns from data and acts on text. Small models you can read in full, then the rules for real ones.',
    groups: [['How models fail', ['models', 'ai-threats', 'adversarial-examples', 'poisoning', 'memorisation', 'differential-privacy', 'model-files']],
      ['Language models', ['prompt-injection', 'jailbreaks', 'retrieval', 'output-handling']],
      ['Agents and machines', ['agents', 'agent-gate', 'sandboxing', 'agent-supply-chain', 'robots']],
      ['Living with AI', ['deepfakes', 'ai-for-defence', 'red-teaming', 'ai-rules', 'project-agent']]] },
  { id: 'attackers', dir: '4-attackers', n: 4, title: 'How attackers keep getting stronger', blurb: 'What has really changed, with a date and a source on every claim, and a label that says whether it is documented, assessed or a forecast.',
    groups: [['Read the evidence', ['reading-claims', 'timeline']],
      ['What changed', ['crime-economy', 'speed', 'logins', 'supply-chain-cases', 'quiet-access', 'critical-systems', 'fraud']],
      ['The newest part', ['ai-attackers', 'agent-attacks', 'harvest-now']]] },
  { id: 'plan', dir: '5-plan', n: 5, title: 'Plan the future', blurb: 'Turn all of it into decisions: a plan for you, for your code, for a small company, and for what may come next.',
    groups: [['How to plan', ['planning-method', 'forecasting', 'scenarios']],
      ['Plans you can use', ['personal-plan', 'developer-plan', 'company-plan', 'ai-plan', 'crypto-plan', 'exercises-tabletop']],
      ['Go further', ['capstone', 'next-steps']]] },
];
for (const p of parts) if (p.groups) p.lessons = p.groups.flatMap(g => g[1]);
const at = p => new URL('../content/' + p, import.meta.url).pathname;
export function lessonFiles() {
  const out = [];
  for (const p of parts) p.lessons.forEach((id, i) => { const path = at(`${p.dir}/${id}.md`); if (existsSync(path)) out.push({ id, path, part: p, n: i + 1 }); });
  for (const id of ['attacks', 'glossary']) if (existsSync(at(`reference/${id}.md`))) out.push({ id, path: at(`reference/${id}.md`), part: null });
  return out;
}
