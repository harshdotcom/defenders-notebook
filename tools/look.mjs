// The look of this course: fingerprints. Every title carries the picture of its own SHA-256:
// 256 bits, 256 squares. Change one letter and about half of the squares change.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const bits = s => [...createHash('sha256').update(s, 'utf8').digest()].flatMap(b => [7, 6, 5, 4, 3, 2, 1, 0].map(i => b >> i & 1));
export const css = root => ['base.css', 'look.css'].map(f => readFileSync(join(root, 'assets', f), 'utf8')).join('\n');
export const top = [['attacks', 'Attack decoder'], ['glossary', 'Glossary'], ['review', 'Review']];

const sq = (list, c) => `<path class="${c}" d="${list.map(i => `M${i % 16 * 10} ${(i >> 4) * 10}h9v9h-9z`).join('')}"/>`;
export const print = s => { const b = bits(s), on = [], off = []; b.forEach((x, i) => (x ? on : off).push(i)); return `<svg class="fp" viewBox="0 0 159 159" aria-hidden="true">${sq(off, 'q0')}${sq(on, 'q1')}</svg>`; };
export const art = (p, title) => `<div class="mark" aria-hidden="true">${print(title)}<p>SHA-256 of this title</p></div>`;

export const homeParts = (parts, title) => parts.map(p => `<section class="part" aria-labelledby="h-${p.id}"><div class="wrap"><div class="ph"><div><p class="where">Part ${p.n}</p><h2 id="h-${p.id}" class="big"><a href="part-${p.n}.html">${p.title}</a></h2></div>${print(p.title)}</div>
<div class="pb"><div class="pi"><p>${p.blurb}</p><a class="btn" href="${p.lessons[0]}.html">Start part ${p.n}</a><p class="prog" data-part="${p.lessons.join(' ')}">${p.lessons.length} lessons</p></div><div class="groups">${p.groups.map(([g, ids]) => `<div><h3>${g}</h3><ol class="map">${ids.filter(id => title[id]).map(id => `<li data-id="${id}"><a href="${id}.html">${title[id]}</a></li>`).join('')}</ol></div>`).join('')}</div></div></div></section>`).join('');

export const chapter = (p, all, pages, plain) => {
  const i = all.indexOf(p), prev = all[i - 1], next = all[i + 1];
  return `<article class="chap"><header class="lh"><div class="lt0"><p class="where">Part ${p.n} of ${all.length}</p><h1>${p.title}</h1><p class="lead">${p.blurb}</p><div class="cta"><a class="btn" href="${p.lessons[0]}.html">Start part ${p.n}</a></div></div>${art(p, p.title)}</header>
<p class="prog" data-part="${p.lessons.join(' ')}">${p.lessons.length} lessons</p>${p.groups.map(([g, ids]) => `<section class="cg"><h2>${g}</h2><ol class="plan">${ids.map(id => pages.find(y => y.id === id)).filter(Boolean).map(x => `<li data-id="${x.id}"><a href="${x.id}.html">${x.title}</a><p>${x.lead}</p></li>`).join('')}</ol></section>`).join('')}
<div class="pn">${prev ? `<a rel="prev" href="part-${prev.n}.html"><small>Part ${prev.n}</small>${prev.title}</a>` : ''}${next ? `<a rel="next" href="part-${next.n}.html"><small>Part ${next.n}</small>${next.title}</a>` : ''}</div></article>`;
};

const A = 'pay Ravi 500', B = 'pay Ravi 900';
export const home = {
  hash: () => { const a = bits(A), b = bits(B); return `<svg id="hash" class="fp" viewBox="0 0 159 159" role="img" aria-label="The SHA-256 of a message as 256 squares. The bright ones changed when one digit changed.">${b.map((x, i) => `<rect x="${i % 16 * 10}" y="${(i >> 4) * 10}" width="9" height="9" class="${x === a[i] ? 'q' : 'd'}${x}"/>`).join('')}</svg>`; },
  count: () => { const a = bits(A), b = bits(B); return String(b.filter((x, i) => x !== a[i]).length); },
  // three lines of the attack decoder itself
  sample: ({ pages }) => { const rows = [...pages.find(p => p.id === 'attacks').html.matchAll(/<tr>\s*<td>([\s\S]*?)<\/td>\s*<td>([\s\S]*?)<\/td>\s*<td>([\s\S]*?)<\/td>/g)]; return `<dl class="dec">${['Phishing', 'Imitated voice', 'SIM swap'].map(n => { const r = rows.find(x => x[1].includes(n)); if (!r) throw new Error('attack decoder has no ' + n); return `<div><dt>${n}</dt><dd><span>You notice</span>${r[2]}</dd><dd><span>First step</span>${r[3]}</dd></div>`; }).join('')}</dl>`; },
};
