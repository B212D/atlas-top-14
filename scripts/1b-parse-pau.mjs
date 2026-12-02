import fs from 'fs';
const t = fs.readFileSync('pau.txt','utf8').split('\n').slice(1733, 1860).join('\n');
const out = JSON.parse(fs.readFileSync('squads.json','utf8'));
const natMap = {'France':'FRA','Géorgie':'GEO','Espagne':'ESP','Tonga':'TGA','Argentine':'ARG','Maroc':'MAR','Afrique du Sud':'RSA','Nouvelle-Zélande':'NZL','Fidji':'FIJ','Samoa':'SAM','Australie':'AUS','Angleterre':'ENG','Écosse':'SCO','Irlande':'IRL','Pays de Galles':'WAL','Italie':'ITA','Roumanie':'ROU','Namibie':'NAM','États-Unis':'USA','Canada':'CAN','Japon':'JPN','Uruguay':'URU','Chili':'CHI','Portugal':'POR','Zimbabwe':'ZIM','Sénégal':'SEN','Côte d\'Ivoire':'CIV','Allemagne':'GER','Brésil':'BRA','Russie':'RUS','Belgique':'BEL','Pays-Bas':'NED','Hong Kong':'HKG','Paraguay':'PAR','Kenya':'KEN','Madagascar':'MAD','Cameroun':'CMR','Pologne':'POL','Suisse':'SUI'};
const posCodes = {}; const players = [];
for (const m of t.matchAll(/\{\{Reff joueur\s*\|([\s\S]*?)\}\}\s*(?=\n|$)/g)) {
  const raw = m[1].replace(/\n/g,''); const f = {};
  // split params at top-level pipes
  let depth=0, cur=''; const parts=[];
  for (const ch of raw+'|') { if (ch==='{'||ch==='[') depth++; if (ch==='}'||ch===']') depth--; if (ch==='|' && depth===0) { parts.push(cur); cur=''; } else cur+=ch; }
  for (const p of parts) { const k = p.indexOf('='); if (k>0) f[p.slice(0,k).trim()] = p.slice(k+1).trim(); }
  posCodes[f.pos] = (posCodes[f.pos]||0)+1;
  const name = `${f['prénom']} ${f.nom}`.replace(/\s+/g,' ').trim();
  const wiki = name + (f.dab ? ` (${f.dab})` : '');
  const prev = f['ancien club']||''; const formed = /Formé au club/i.test(prev); const loan = /prêt/i.test(prev)||/prêt/i.test(f.note||'');
  const pm = prev.match(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/); const pc = formed ? null : (pm ? pm[1].trim() : prev.replace(/\{\{[^{}]*\}\}|<[^>]+>|'''?/g,'').trim() || null);
  players.push({ name, wiki, pos: ({P:'Pilier',T:'Talonneur','2L':'Deuxième ligne','3L':'Troisième ligne',FL:'Troisième ligne',N8:'Troisième ligne',M:'Demi de mêlée',O:"Demi d'ouverture",C:'Centre',Ai:'Ailier',Ar:'Arrière'})[f.pos]||f.pos, birth: f.an ? `${f.an}-${String(f.mois).trim().padStart(2,'0')}-${String(f.jour).trim().padStart(2,'0')}` : null, nat: [natMap[f.nat] || f.nat], caps: null, capPts: null, prevClub: pc, formed, loan, arrival: null });
}
console.log(posCodes, players.length, players.slice(0,2));
const pmap = {P:'Pilier',T:'Talonneur'};
out.pau = players;
fs.writeFileSync('squads.json', JSON.stringify(out,null,1));
fs.writeFileSync('pau_players.json', JSON.stringify(players));
