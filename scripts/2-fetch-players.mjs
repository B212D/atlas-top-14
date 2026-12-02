import fs from 'fs';
import { api, splitTop, extractTemplate, clean, slugify, sleep } from './lib.mjs';
const squads = JSON.parse(fs.readFileSync('squads.json', 'utf8'));
const legends = JSON.parse(fs.readFileSync('legends_in.json', 'utf8'));
const titles = new Set();
for (const s of Object.values(squads)) for (const p of s) if (p.wiki) titles.add(p.wiki);
for (const l of Object.values(legends)) for (const n of l) titles.add(n);
const list = [...titles];
console.log('titles', list.length);
const res = {};
function parsePage(title, text) {
  const ib = extractTemplate(text, /\{\{Infobox Rugbyman/i);
  const o = { title, hasInfobox: !!ib };
  let rest = text;
  if (ib) {
    const parts = splitTop(ib.body); const f = {};
    for (const p of parts.slice(1)) { const k = p.indexOf('='); if (k > 0) f[p.slice(0, k).trim()] = p.slice(k + 1).trim(); }
    const g = k => clean(f[k] || '');
    o.image = (f['image'] || '').replace(/<!--[\s\S]*?-->/g, '').replace(/^(Fichier|File|Image):/i, '').trim() || null;
    o.fullName = g('nom complet'); o.birthPlace = [g('ville de naissance'), g('pays de naissance')].filter(Boolean).join(', ');
    o.nickname = g('surnom');
    const h = (f['taille'] || '').match(/m=([\d.,]+)/) || (f['taille'] || '').match(/(\d\.\d\d)/); o.heightCm = h ? Math.round(parseFloat(h[1].replace(',', '.')) * 100) : null;
    const hc = (f['taille'] || '').match(/cm=(\d{3})/) || (f['taille'] || '').match(/\b(1[5-9]\d|2[0-2]\d)\b/); if (!o.heightCm && hc) o.heightCm = +hc[1];
    const w = (f['poids'] || '').match(/kg=(\d+)/) || (f['poids'] || '').match(/(\d{2,3})/); o.weightKg = w ? +w[1] : null;
    o.position = g('position (rugby à XV)');
    const list = k => (f[k] || '').replace(/<ref[^>/]*\/>/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').split(/<br\s*\/?>/i).map(x => clean(x));
    const seas = list('saison'), clubs = list('club'), mp = list('matchs points');
    o.career = [];
    if (seas.length && seas.length === clubs.length) {
      seas.forEach((s, i) => { const m = (mp[i] || '').match(/(\d+)\s*\((\d+)\)/); o.career.push({ season: s, club: clubs[i], matches: m ? +m[1] : null, points: m ? +m[2] : null }); });
    }
    const ny = list('année nationale'), nt = list('équipe nationale'), nm = list('matchs points nationale');
    o.national = [];
    if (nt.length && nt.length === ny.length) nt.forEach((t, i) => { const m = (nm[i] || '').match(/(\d+)\s*\((\d+)\)/); o.national.push({ years: ny[i], team: t.replace(/\s+/g, ' ').trim(), caps: m ? +m[1] : null, points: m ? +m[2] : null }); });
    o.updated = g('mise à jour');
    rest = text.slice(0, ib.start) + text.slice(ib.end);
  }
  // intro
  const lines = rest.split('\n'); let intro = [];
  for (const ln of lines) { if (/^==/.test(ln)) break; if (/'''/.test(ln) && ln.length > 60 && !/^\s*[{|!*]/.test(ln)) intro.push(clean(ln)); if (intro.length >= 2) break; }
  o.intro = intro.join('\n\n');
  // palmares
  const pi = lines.findIndex(l => /^==\s*Palmarès\s*==\s*$/.test(l));
  o.palmares = [];
  if (pi >= 0) {
    let cur = { title: 'Palmarès', items: [] };
    for (let i = pi + 1; i < lines.length; i++) {
      const ln = lines[i];
      if (/^==[^=]/.test(ln)) break;
      const h = ln.match(/^(={3,})\s*(.+?)\s*\1\s*$/);
      if (h) { if (cur.items.length) o.palmares.push(cur); cur = { title: clean(h[2]), items: [] }; continue; }
      const b = ln.match(/^(\*+)\s*(.+)$/);
      if (b) { const t = clean(b[2]); if (t && t.length > 2) cur.items.push({ t, l: Math.min(b[1].length - 1, 1) }); }
      else { const t = ln.match(/^;\s*(.+)/); if (t) { const c = clean(t[1]); if (c) cur.items.push({ t: c, l: 0, h: 1 }); } }
    }
    if (cur.items.length) o.palmares.push(cur);
  }
  return o;
}
for (let i = 0; i < list.length; i += 20) {
  const batch = list.slice(i, i + 20);
  const j = await api({ action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: batch.join('|'), redirects: '1' });
  const map = {}; for (const r of [...(j.query.normalized || []), ...(j.query.redirects || [])]) map[r.from] = r.to;
  const resolve = t => { let x = t; for (let k = 0; k < 3; k++) if (map[x]) x = map[x]; return x; };
  const pages = {}; for (const p of j.query.pages) pages[p.title] = p;
  for (const t of batch) {
    const p = pages[resolve(t)];
    if (!p || p.missing || !p.revisions) { res[t] = { title: t, missing: true }; continue; }
    const txt = p.revisions[0].slots.main.content;
    res[t] = { ...parsePage(p.title, txt), requested: t };
    if (/\{\{\s*Homonymie/i.test(txt.slice(0, 600)) || /^#REDIRECT/i.test(txt)) res[t].disambig = true;
  }
  process.stdout.write(`${Math.min(i + 20, list.length)}/${list.length} `);
  await sleep(300);
}
fs.writeFileSync('players_raw.json', JSON.stringify(res));
console.log('\nmissing', Object.values(res).filter(x => x.missing).length, 'noinfobox', Object.values(res).filter(x => !x.missing && !x.hasInfobox).length);
