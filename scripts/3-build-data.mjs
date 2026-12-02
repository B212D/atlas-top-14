import fs from 'fs';
import { api, UA, sleep, slugify } from './lib.mjs';
const OUT = '/app';
const raw = JSON.parse(fs.readFileSync('players_raw.json', 'utf8'));
const squads = JSON.parse(fs.readFileSync('squads.json', 'utf8'));
const legendsIn = JSON.parse(fs.readFileSync('legends_in.json', 'utf8'));
const clubinfo = JSON.parse(fs.readFileSync('clubinfo.json', 'utf8'));
const re = { toulouse: /toulou/i, montpellier: /montpellier/i, 'stade-francais': /stade fran|paris/i, pau: /paloise|pau\b/i, racing: /racing/i, 'la-rochelle': /rochel/i, clermont: /clermont|montferrand|asm/i, bordeaux: /bordeaux|bègles|ubb/i, toulon: /toulon/i, castres: /castres/i, lyon: /lyon|lou/i, bayonne: /bayonn/i, perpignan: /perpignan|usap/i, vannes: /vannes|rcv/i };
const trusted = { 'Max Guazzini': 'Président (1992-2011) · bâtisseur du Stade Français moderne', 'Mourad Boudjellal': 'Président (2006-2022) · triple champion d’Europe 2013-2015', 'Pierre Fabre': 'Mécène historique · le stade porte son nom', 'Vern Cotter': 'Entraîneur (2006-2014) · champion de France 2010', 'Jamie Cudmore': 'Deuxième ligne · figure du Stade Marcel-Michelin', 'Wesley Fofana': 'Centre · champion de France 2017' };
const clubSlugs = Object.keys(squads);
// 1. build player objects
const players = {};
const imgJobs = new Map(); // slug -> filename
function spanFor(club, career) {
  const e = (career || []).filter(c => re[club].test(c.club) && !/total/i.test(c.season));
  if (!e.length) return null;
  const yrs = e.flatMap(c => (c.season.match(/\d{4}/g) || []).map(Number));
  if (!yrs.length) return null;
  const open = e.some(c => /-\s*$/.test(c.season));
  const sorted = [...yrs].sort();
  return { from: sorted[0], to: open ? null : sorted[sorted.length - 1], matches: e.reduce((a, c) => a + (c.matches || 0), 0) || null, points: e.reduce((a, c) => a + (c.points || 0), 0) || null, open };
}
function mk(club, base, status) {
  const r = base.wiki ? raw[base.wiki] : null;
  const ok = r && !r.missing && !r.disambig;
  const name = base.name;
  const id = slugify(name);
  const career = ok ? (r.career || []).filter(c => !/^total$/i.test(c.season) && (c.club || c.season)) : [];
  const national = ok ? (r.national || []).filter(n => n.caps != null) : [];
  const span = ok ? spanFor(club, career) : null;
  const p = { id, name, club, status, pos: base.pos, birth: base.birth || null, nat: base.nat || [], caps: base.caps ?? null, capPts: base.capPts ?? null, prevClub: base.prevClub || null, formed: !!base.formed, loan: !!base.loan, arrival: base.arrival || null, wiki: ok ? r.title : null, photo: null,
    heightCm: ok ? r.heightCm || null : null, birthPlace: ok ? r.birthPlace || null : null, nickname: ok ? r.nickname || null : null, fullName: ok ? r.fullName || null : null, positionLabel: ok ? r.position || null : null,
    intro: ok ? r.intro || null : null, career, national, palmares: ok ? r.palmares || [] : [], span };
  if (ok && r.image) imgJobs.set(id, r.image);
  return p;
}
for (const club of clubSlugs) {
  const cur = squads[club].map(b => mk(club, b, 'current'));
  const seen = new Set(cur.map(p => p.id));
  const leg = [];
  for (const n of legendsIn[club]) {
    const r = raw[n]; if (!r || r.missing || r.disambig) continue;
    const base = { name: n.replace(/\s*\(.*\)$/, ''), wiki: n, pos: null, nat: [] };
    const span = spanFor(club, r.career);
    const isTrusted = !!trusted[n];
    if (!span && !isTrusted) continue;
    if (span && span.open && !isTrusted) { /* still active somewhere: skip if in current squad */ }
    const p = mk(club, base, 'legend');
    p.pos = (r.position || '').split(',')[0].replace(/^./, c => c.toUpperCase()) || (isTrusted ? 'Personnalité' : null);
    p.tagline = trusted[n] || null;
    if (seen.has(p.id)) continue;
    leg.push(p);
  }
  players[club] = { current: cur, legends: leg.slice(0, 10) };
  console.log(club, cur.length, leg.length, leg.map(l => l.name).join(', '));
}
// 2. image info
const files = [...new Set([...imgJobs.values(), ...clubSlugs.map(c => clubinfo[c].logo)])];
const info = {};
for (let i = 0; i < files.length; i += 40) {
  const batch = files.slice(i, i + 40);
  const j = await api({ action: 'query', prop: 'imageinfo', iiprop: 'url|mime|size', iiurlwidth: '360', titles: batch.map(f => 'Fichier:' + f.replace(/_/g, ' ')).join('|') });
  const norm = {}; for (const n of j.query.normalized || []) norm[n.from] = n.to;
  for (const p of j.query.pages) if (p.imageinfo) info[p.title.replace(/^Fichier:|^File:/, '')] = p.imageinfo[0];
  await sleep(250);
}
const keyOf = f => f.replace(/_/g, ' ');
console.log('files', files.length, 'info', Object.keys(info).length);
fs.mkdirSync(OUT + '/public/players', { recursive: true });
fs.mkdirSync(OUT + '/public/logos', { recursive: true });
const ext = m => ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/svg+xml': 'svg', 'image/gif': 'gif' })[m] || 'jpg';
async function dl(url, dest) {
  for (let k = 0; k < 5; k++) {
    try { const r = await fetch(url, { headers: UA }); if (r.ok) { fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer())); return true; } if (r.status === 429) await sleep(3000 * (k + 1)); else if (r.status === 404) return false; } catch (e) {}
    await sleep(1000 * (k + 1));
  }
  return false;
}
const tasks = [];
for (const club of clubSlugs) {
  const lf = keyOf(clubinfo[club].logo); const li = info[lf];
  if (li) { const e = ext(li.mime); const dest = `${OUT}/public/logos/${club}.${e}`; clubinfo[club].logoPath = `/logos/${club}.${e}`; tasks.push(() => fs.existsSync(dest) ? 1 : dl(li.url, dest)); }
  else console.log('NO LOGO', club, lf);
  for (const grp of ['current', 'legends']) for (const p of players[club][grp]) {
    const f = imgJobs.get(p.id); if (!f) continue; const pi = info[keyOf(f)]; if (!pi) continue;
    const url = pi.thumburl || pi.url; const e = ext(pi.thumbmime || pi.mime); const dest = `${OUT}/public/players/${p.id}.${e}`;
    tasks.push(async () => { const ok = fs.existsSync(dest) || await dl(url, dest); if (ok) p.photo = `/players/${p.id}.${e}`; return ok; });
  }
}
let done = 0, fail = 0;
const queue = [...tasks];
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) { const t = queue.shift(); const ok = await t(); done++; if (!ok) fail++; if (done % 50 === 0) console.log('dl', done, '/', tasks.length, 'fail', fail); await sleep(120); } }));
console.log('downloads done', done, 'fail', fail);
fs.mkdirSync(OUT + '/src/data/players', { recursive: true });
for (const club of clubSlugs) fs.writeFileSync(`${OUT}/src/data/players/${club}.json`, JSON.stringify(players[club]));
fs.writeFileSync(`${OUT}/src/data/generated-clubinfo.json`, JSON.stringify(clubinfo, null, 1));
console.log('written');
