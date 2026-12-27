// A small syntax highlighter for the languages the course uses.
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const span = (c, s) => `<span class="${c}">${esc(s)}</span>`;
const KW = new Set('and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield match case self'.split(' '));
const PY = /(#[^\n]*)|([rbfRBF]{0,2}(?:"""[\s\S]*?"""|\'\'\'[\s\S]*?\'\'\'|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(^\s*@[\w.]+)|(\b0[xbo][\da-fA-F_]+\b|\b\d[\d_]*(?:\.\d+)?(?:e-?\d+)?\b)|([A-Za-z_]\w*)(?=(\s*\()?)|([\s\S])/gm;
export const python = src => src.replace(PY, (m, com, str, dec, num, id, call, other) => {
  if (com) return span('c', com);
  if (str) return str.split('\n').map(l => span('s', l)).join('\n');
  if (dec) return span('a', dec);
  if (num) return span('n', num);
  if (id) return KW.has(id) ? span('k', id) : /^[A-Z][a-z]/.test(id) ? span('t', id) : call ? span('f', id) : esc(id);
  return esc(other);
});
const lines = (src, f) => src.split('\n').map(f).join('\n');
const sh = src => lines(src, l => l.startsWith('$ ') ? span('p', '$ ') + `<b>${esc(l.slice(2))}</b>` : l.startsWith('#') ? span('c', l) : esc(l));

export function highlight(src, lang, marks = new Set()) {
  const html = lang === 'python' ? python(src) : lang === 'sh' ? sh(src) : esc(src);
  return html.split('\n').map((l, i) => `<span class="ln${marks.has(i + 1) ? ' hl' : ''}">${l}\n</span>`).join('');
}
