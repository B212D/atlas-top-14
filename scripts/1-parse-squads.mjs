import fs from 'fs';
const slugs = ['toulouse','montpellier','stade-francais','pau','racing','la-rochelle','clermont','bordeaux','toulon','castres','lyon','bayonne','perpignan','vannes'];
const posMap = [[/pilier/i,'Pilier'],[/talonneur/i,'Talonneur'],[/deuxi|2e ligne|seconde/i,'Deuxième ligne'],[/troisi|3e ligne|flanker|numéro 8|n°8|back row/i,'Troisième ligne'],[/m[êe]l[ée]e/i,'Demi de mêlée'],[/ouverture/i,'Demi d\'ouverture'],[/centre/i,'Centre'],[/ailier/i,'Ailier'],[/arri[èe]re/i,'Arrière']];
const link = s => { const m = s.match(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/); return m ? {target:m[1].trim(), label:(m[2]||m[1]).trim()} : null; };
const strip = s => s.replace(/<ref[^>]*\/>/g,'').replace(/<ref[^>]*>.*?<\/ref>/g,'').replace(/<!--.*?-->/g,'').replace(/\{\{[^{}]*\}\}/g,'').replace(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g,'$1').replace(/<[^>]+>/g,'').replace(/'''?/g,'').trim();
const out = {};
for (const slug of slugs) {
  const t = fs.readFileSync(slug+'.txt','utf8');
  const tables = []; let i = 0;
  while ((i = t.indexOf('{|', i)) !== -1) { const j = t.indexOf('\n|}', i); tables.push([i, t.slice(i, j+3)]); i = j; if (j<0) break; }
  const tb = tables.find(([,x]) => /Naissance/.test(x) && /colspan="6"/.test(x));
  if (!tb) { console.log('NO TABLE', slug); continue; }
  const rows = tb[1].split(/\n\|-[^\n]*\n/);
  let pos = null; const players = [];
  for (const row of rows) {
    const r = row.trim();
    const h = r.match(/^!\s*colspan="6"\s*\|\s*(.*)$/m);
    if (h && !/Nom/.test(r.split('\n')[0])) { const lab = strip(h[1]); const m = posMap.find(([re]) => re.test(lab)); pos = m ? m[1] : lab; continue; }
    if (!r.startsWith('|') || r.startsWith('|+') || r.startsWith('{|')) continue;
    const cells = r.replace(/\n\|(?!\|)/g,' || ').replace(/^\|/,'').split('||').map(c=>c.trim());
    if (cells.length < 5) continue;
    const nameL = link(cells[0]); const lien = cells[0].match(/\{\{Lien\|[^}]*?trad=([^|}]+)/); const name = nameL ? nameL.label : (lien ? lien[1].trim() : strip(cells[0]));
    const bd = cells[1].match(/\{\{date\|(\d+)\|(\d+)\|(\d{4})/);
    const nat = [...cells[2].matchAll(/\{\{([A-Z]{3})(?:-d)?\}\}/g)].map(m=>m[1]);
    const caps = cells[3].match(/(\d+)\s*\((\d+)\)/);
    const sel = cells[3].match(/^\D*?(\d+)\s*$/);
    const prev = cells[4]; const loan = /prêt/i.test(prev) || /prêt/i.test(cells[0]); const formed = /Formé au club/i.test(prev);
    const prevName = formed ? null : strip(prev.replace(/\{\{[^{}]*-d\}\}/g,'').replace(/\{\{prêt\}\}/gi,''));
    const arr = (cells[5]||'').match(/(\d{4})/);
    players.push({ name, wiki: nameL && nameL.target, pos, birth: bd ? `${bd[3]}-${bd[2].padStart(2,'0')}-${bd[1].padStart(2,'0')}` : null, nat, caps: caps ? +caps[1] : (sel ? +sel[1] : null), capPts: caps ? +caps[2] : null, prevClub: prevName || null, formed, loan, arrival: arr ? +arr[1] : null });
  }
  out[slug] = players;
  const byPos = {}; players.forEach(p => byPos[p.pos] = (byPos[p.pos]||0)+1);
  console.log(slug, players.length, 'wiki:', players.filter(p=>p.wiki).length, JSON.stringify(byPos));
}
fs.writeFileSync('squads.json', JSON.stringify(out, null, 1));
