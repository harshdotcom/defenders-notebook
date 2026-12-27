// Hand-drawn diagrams, rendered to SVG at build time with rough.js.
// Each diagram is a few lines of drawing code inside a ```sketch block in the lesson.
import { readFileSync } from 'node:fs';
import rough from './vendor/rough.esm.js';

const widths = JSON.parse(readFileSync(new URL('./font-widths.json', import.meta.url)));
export const textWidth = (s, size, mono) => {
  const w = mono ? widths.mono : widths.hand;
  let t = 0;
  for (const ch of s) t += w[ch] ?? 0.6;
  return t * size;
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const r1 = d => d.replace(/-?\d+\.\d+/g, n => String(Math.round(n * 10) / 10));

export function sketch(code, { w = 580, h = 240, name = 'diagram', alt = '' } = {}, warn = console.warn) {
  const gen = rough.generator();
  let seed = [...code].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 100000 || 1;
  const out = [];
  const texts = [], boxes = [];
  const opt = (o = {}) => ({ roughness: 1.1, bowing: 1.2, strokeWidth: 1.8, seed: (seed += 7), ...o });

  let right = 0; // how far the drawing really reaches, so the empty side can be trimmed
  const paint = (d, c, o = {}) => {
    for (const p of gen.toPaths(d)) {
      p.d.match(/-?\d+(?:\.\d+)?/g).forEach((n, i) => { if (i % 2 === 0) right = Math.max(right, +n); });
      const isFill = p.fill && p.fill !== 'none';
      const dash = o.dash ? ' stroke-dasharray="7 6"' : '';
      if (isFill) out.push(`<path class="f-${o.fill}" d="${r1(p.d)}"/>`);
      else if (o.hatch && p.strokeWidth < 1.5) out.push(`<path class="s-${c}" d="${r1(p.d)}" stroke-width="1" opacity=".55"/>`);
      else out.push(`<path class="s-${c}" d="${r1(p.d)}" stroke-width="${o.sw ?? 1.8}"${dash}/>`);
    }
  };
  const shape = (kind, args, o = {}) => {
    const c = o.c ?? 'ink';
    if (!/^(ink|soft|dim|own|ref|mut|heap|ok)$/.test(c)) throw new Error('unknown colour ' + c);
    const extra = o.hatch ? { fill: 'x', fillStyle: 'hachure', fillWeight: 1, hachureGap: 9 }
      : o.fill ? { fill: 'x', fillStyle: 'solid' } : {};
    if (o.dash) extra.disableMultiStroke = true;
    paint(gen[kind](...args, opt({ stroke: 'k', ...extra, ...(o.r ? { roughness: o.r } : {}) })), c, o);
  };

  const text = (x, y, str, o = {}) => {
    const size = o.size ?? 20, mono = !!o.mono, anchor = o.anchor ?? 'start', lh = size * 1.25;
    const lines = String(str).split('\n');
    lines.forEach((ln, i) => {
      const tw = textWidth(ln, size, mono);
      const x0 = anchor === 'middle' ? x - tw / 2 : anchor === 'end' ? x - tw : x;
      const yy = y + i * lh;
      if (x0 < 1 || x0 + tw > w - 1 || yy > h - 2 || yy - size * 0.7 < 0) warn(`${name}: "${ln}" leaves the canvas (${Math.round(x0)}..${Math.round(x0 + tw)}, y ${Math.round(yy)}; ${w}x${h})`);
      if (o.max && tw > o.max) warn(`${name}: "${ln}" is ${Math.round(tw)} wide, box allows ${Math.round(o.max)}`);
      right = Math.max(right, x0 + tw);
      const bb = [x0, yy - size * 0.72, x0 + tw, yy + size * 0.2];
      for (const [bx, by, bw, bh] of boxes) if (x0 > bx && x0 < bx + bw && yy - size * .3 > by && yy - size * .3 < by + bh && (x0 + tw > bx + bw - 3 || yy > by + bh - 1)) warn(`${name}: "${ln}" crosses the edge of its box by ${Math.round(x0 + tw - bx - bw + 3)}`);
      for (const [t, b] of texts) if (ln.trim() && bb[0] < b[2] - 1 && bb[2] > b[0] + 1 && bb[1] < b[3] - 1 && bb[3] > b[1] + 1) warn(`${name}: "${ln}" overlaps "${t}"`);
      if (ln.trim()) texts.push([ln, bb]);
      out.push(`<text class="t-${o.c ?? 'ink'}${mono ? ' mono' : ''}" x="${Math.round(x * 10) / 10}" y="${Math.round(yy * 10) / 10}" font-size="${size}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}${o.strike ? ' text-decoration="line-through"' : ''}>${esc(ln)}</text>`);
    });
  };
  const centre = (x, y, bw, bh, label, o = {}) => {
    const size = o.size ?? 20, n = String(label).split('\n').length;
    text(o.align === 'left' ? x + 12 : x + bw / 2, y + bh / 2 + size * 0.33 - (n - 1) * size * 0.625, label,
      { size, mono: o.mono, c: o.tc ?? (o.c && o.c !== 'ink' ? o.c : 'ink'), anchor: o.align === 'left' ? 'start' : 'middle', max: bw - 8, strike: o.strike });
  };
  const box = (x, y, bw, bh, label, o = {}) => {
    shape('rectangle', [x, y, bw, bh], o); boxes.push([x, y, bw, bh]);
    if (label !== undefined && label !== '') centre(x, y, bw, bh, label, o);
    return { x, y, w: bw, h: bh, l: [x, y + bh / 2], r: [x + bw, y + bh / 2], t: [x + bw / 2, y], b: [x + bw / 2, y + bh] };
  };
  const oval = (x, y, bw, bh, label, o = {}) => {
    shape('ellipse', [x + bw / 2, y + bh / 2, bw, bh], o);
    if (label) centre(x, y, bw, bh, label, o);
    return { x, y, w: bw, h: bh, l: [x, y + bh / 2], r: [x + bw, y + bh / 2], t: [x + bw / 2, y], b: [x + bw / 2, y + bh] };
  };
  const dot = (x, y, c = 'ink', d = 9) => out.push(`<circle class="d-${c}" cx="${x}" cy="${y}" r="${d / 2}"/>`);
  const head = (x, y, ang, c, sw = 2) => {
    for (const s of [2.65, -2.65]) shape('line', [x, y, x + Math.cos(ang + s) * 13, y + Math.sin(ang + s) * 13], { c, sw, r: 0.7 });
  };
  const line = (x1, y1, x2, y2, o = {}) => shape('line', [x1, y1, x2, y2], o);
  const arrow = (a, b, o = {}) => {
    const [x1, y1] = a, [x2, y2] = b, c = o.c ?? 'ink';
    const k = o.bend ?? 0, mx = (x1 + x2) / 2 - (y2 - y1) * k, my = (y1 + y2) / 2 + (x2 - x1) * k;
    shape('path', [`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`], { ...o, c, sw: o.sw ?? 2, r: 0.8, fill: undefined });
    head(x2, y2, Math.atan2(y2 - my, x2 - mx), c);
    if (o.both) head(x1, y1, Math.atan2(y1 - my, x1 - mx), c);
    if (o.label) text((x1 + x2) / 2 - (y2 - y1) * k / 2 + (o.lx ?? 0), (y1 + y2) / 2 + (x2 - x1) * k / 2 - 8 + (o.ly ?? 0), o.label, { c, size: o.size ?? 18, anchor: 'middle' });
  };
  // a link that leaves to the right and arrives at `b` (from the left, or curling back from the right)
  const link = (a, b, o = {}) => {
    const [x1, y1] = a, [x2, y2] = b, c = o.c ?? 'own';
    let d, ang;
    if (o.back) {
      const out = Math.max(x1, x2) + (o.reach ?? 34 + Math.abs(y2 - y1) * 0.22);
      d = `M${x1} ${y1} C${out} ${y1} ${out} ${y2} ${x2 + 3} ${y2}`; ang = Math.PI;
    } else {
      const m = (x2 - x1) * 0.5;
      d = `M${x1} ${y1} C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2 - 3} ${y2}`; ang = 0;
    }
    shape('path', [d], { c, sw: 2.1, r: 0.6, dash: o.dash });
    head(o.back ? x2 + 3 : x2 - 3, y2, ang, c, 2.1);
  };
  const cross = (x, y, s = 12, c = 'mut') => { shape('line', [x - s, y - s, x + s, y + s], { c, sw: 3 }); shape('line', [x + s, y - s, x - s, y + s], { c, sw: 3 }); };
  const tick = (x, y, s = 12, c = 'ok') => { shape('line', [x - s, y, x - s / 4, y + s * .75], { c, sw: 3 }); shape('line', [x - s / 4, y + s * .75, x + s, y - s * .8], { c, sw: 3 }); };
  const cells = (x, y, items, o = {}) => {
    const cw = o.cw ?? 32, ch = o.h ?? 34, c = o.c ?? 'heap';
    items.forEach((it, i) => {
      const dead = it === null;
      shape('rectangle', [x + i * cw, y, cw, ch], { c: dead ? 'dim' : c, fill: dead ? undefined : (o.fill ?? c), dash: dead, r: 0.8 });
      if (!dead) centre(x + i * cw, y, cw, ch, String(it), { mono: true, size: o.size ?? 17, tc: 'ink' });
      if (o.idx) text(x + i * cw + cw / 2, y + ch + 17, String(i), { size: 14, c: 'dim', anchor: 'middle' });
    });
    return { x, y, w: cw * items.length, h: ch, l: [x, y + ch / 2], r: [x + cw * items.length, y + ch / 2], t: [x + cw * items.length / 2, y], b: [x + cw * items.length / 2, y + ch], at: i => [x + i * cw + cw / 2, y] };
  };
  const flow = (x, y, items, o = {}) => {
    // a row of boxes joined by arrows; items: 'label' or ['label', colour]
    const n = items.length, gap = o.gap ?? 34, bw = o.bw ?? (w - 2 * x - gap * (n - 1)) / n, bh = o.bh ?? 60;
    return items.map((it, i) => {
      const [label, c] = Array.isArray(it) ? it : [it];
      const b = box(x + i * (bw + gap), y, bw, bh, label, { c: c ?? 'ink', fill: c, size: o.size ?? 19, tc: 'ink', mono: o.mono });
      if (i) arrow([x + i * (bw + gap) - gap + 3, y + bh / 2], [x + i * (bw + gap) - 3, y + bh / 2]);
      return b;
    });
  };

  // a stick figure whose feet stand on y; honest people are blue, attackers red
  const person = (x, y, label, o = {}) => {
    const c = o.c ?? 'ref';
    shape('ellipse', [x, y - 52, 20, 20], { c, fill: c }); shape('line', [x, y - 41, x, y - 18], { c, sw: 2.2 });
    shape('line', [x - 13, y - 32, x + 13, y - 32], { c, sw: 2.2 }); shape('line', [x, y - 18, x - 9, y], { c, sw: 2.2 }); shape('line', [x, y - 18, x + 9, y], { c, sw: 2.2 });
    if (label) text(x, y + 20, label, { size: o.size ?? 18, anchor: 'middle', c: o.tc ?? 'ink' });
  };
  const lock = (x, y, c = 'ok', s = 1) => { shape('ellipse', [x, y - 9 * s, 16 * s, 20 * s], { c, sw: 2 }); shape('rectangle', [x - 12 * s, y - 8 * s, 24 * s, 18 * s], { c, fill: c }); };
  // a clock with n numbers, 0 at the top; marks: {number: colour}
  const clock = (x, y, r, n, marks = {}, o = {}) => {
    shape('ellipse', [x, y, 2 * r, 2 * r], { c: o.c ?? 'soft' });
    const at = i => [x + Math.sin(i / n * 2 * Math.PI) * r, y - Math.cos(i / n * 2 * Math.PI) * r];
    for (let i = 0; i < n; i++) { const [a, b] = at(i), k = marks[i]; if (k) { shape('ellipse', [a, b, 30, 30], { c: k, fill: k }); } else dot(a, b, 'dim', 6);
      const f = k ? 1 : (r - 17) / r; text(x + (a - x) * f, y + (b - y) * f + 5, String(i), { size: o.size ?? 16, anchor: 'middle', c: k ? 'ink' : 'soft' }); }
    return at;
  };
  // horizontal bars with a value at the end; rows: [label, value, shown, colour]
  const bars = (x, y, rows, o = {}) => {
    const lw = o.lw ?? 130, bw = o.bw ?? w - x - lw - 90, top = o.max ?? Math.max(...rows.map(r => r[1])), rh = o.rh ?? 36;
    rows.forEach(([l, v, t, c], i) => { const yy = y + i * rh; text(x + lw - 10, yy + rh / 2 + 3, l, { size: o.size ?? 17, anchor: 'end' });
      shape('rectangle', [x + lw, yy + 4, Math.max(3, v / top * bw), rh - 12], { c: c ?? 'ref', fill: c ?? 'ref' }); text(x + lw + Math.max(3, v / top * bw) + 8, yy + rh / 2 + 3, t ?? String(v), { size: o.size ?? 17 }); });
  };

  const api = { box, oval, text, arrow, link, line, cells, cross, tick, flow, person, lock, clock, bars, dot, shape, w, h };
  try { new Function(...Object.keys(api), code)(...Object.values(api)); }
  catch (e) { warn(`${name}: ${e.message}`); }
  const ww = Math.min(w, Math.ceil(right + 10));
  return `<svg class="sketch" style="--w:${ww}" viewBox="0 0 ${ww} ${h}" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg">${out.join('')}</svg>`;
}
