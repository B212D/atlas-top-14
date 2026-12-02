// Garantit l'unicité des identifiants de fiches joueurs (slugs) après la collecte.
import fs from 'fs';
const dir = new URL('../src/data/players/', import.meta.url).pathname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
const data = Object.fromEntries(files.map(f => [f.replace('.json', ''), JSON.parse(fs.readFileSync(dir + f, 'utf8'))]));
const seen = new Set();
// Joueur prêté listé dans deux effectifs : on conserve le club d'accueil.
const DROP = { pau: ['hayam-el-bibouji'] };
const log = [];
const slugFix = (p, club) => {
  if (!p.id) { p.id = (p.name || 'joueur').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `joueur-${club}`; }
};
for (const [club, d] of Object.entries(data)) {
  const out = [];
  for (const p of d.current) {
    slugFix(p, club);
    if ((DROP[club] || []).includes(p.id)) { log.push(`retire ${p.id} de ${club}`); continue; }
    if (out.some(x => x.id === p.id)) { log.push(`dup dans ${club}: ${p.id}`); continue; }
    if (seen.has(p.id)) { log.push(`collision current ${club}: ${p.id}`); p.id = `${p.id}-${club}`; }
    seen.add(p.id); out.push(p);
  }
  d.current = out;
}
for (const [club, d] of Object.entries(data)) {
  for (const p of d.legends) {
    slugFix(p, club);
    if (seen.has(p.id)) { log.push(`collision legend ${club}: ${p.id}`); p.id = `${p.id}-${club}`; }
    seen.add(p.id);
  }
}
for (const [club, d] of Object.entries(data)) fs.writeFileSync(dir + club + '.json', JSON.stringify(d));
console.log(log.join('\n') || 'aucune collision', '\ntotal', seen.size);
