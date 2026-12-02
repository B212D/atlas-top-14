// Nettoyage final des textes issus de Wikipédia (modèles non refermés, artefacts de dates).
import fs from 'fs';
const dir = new URL('../src/data/players/', import.meta.url).pathname;
const fix = (s) => {
  if (!s) return s;
  let t = s;
  const k = t.search(/\{\{|\}\}|\[\[|\]\]/);
  if (k >= 0) {
    t = t.slice(0, k).trim();
    if (!/[.!?»)]$/.test(t)) {
      const last = t.lastIndexOf('. ');
      t = last > 40 ? t.slice(0, last + 1) : t.replace(/[,;:\s]+$/, '') + '…';
    }
  }
  return t.replace(/ en rugby à XV/g, '').replace(/né le à /g, 'né à ').replace(/né le (\d{2})\/(\d{2})\/(\d{4})/g, (_, d, m, y) => `né le ${+d} ${['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'][+m - 1]} ${y}`).replace(/\s{2,}/g, ' ').trim();
};
let changed = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(dir + f, 'utf8'));
  for (const g of ['current', 'legends']) for (const p of d[g]) {
    for (const k of ['intro', 'birthPlace', 'nickname', 'fullName', 'positionLabel']) { const n = fix(p[k]); if (n !== p[k]) { changed++; p[k] = n; } }
    if (p.intro) p.intro = p.intro.split('\n\n').map(fix).filter(Boolean).join('\n\n');
    for (const gr of p.palmares) for (const it of gr.items) { const n = fix(it.t); if (n !== it.t) { changed++; it.t = n; } }
    for (const c of p.career) { c.club = fix(c.club); c.season = fix(c.season); }
  }
  fs.writeFileSync(dir + f, JSON.stringify(d));
}
console.log('champs corrigés :', changed);
