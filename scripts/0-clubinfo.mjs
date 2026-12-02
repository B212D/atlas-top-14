import fs from 'fs';
import { splitTop, extractTemplate, clean } from './lib.mjs';
const slugs = ['toulouse','montpellier','stade-francais','pau','racing','la-rochelle','clermont','bordeaux','toulon','castres','lyon','bayonne','perpignan','vannes'];
const out = {};
for (const s of slugs) {
  const t = fs.readFileSync(s + '.txt', 'utf8');
  const ib = extractTemplate(t, /\{\{Infobox Club de rugby/i);
  const f = {};
  for (const p of splitTop(ib.body).slice(1)) { const k = p.indexOf('='); if (k > 0) f[p.slice(0, k).trim()] = p.slice(k + 1).trim(); }
  const g = k => clean((f[k] || '').replace(/<br\s*\/?>/gi, ' ; '));
  out[s] = { logo: (f['logo'] || '').replace(/<!--[\s\S]*?-->/g, '').trim(), nom: g('nom complet') || g('nom'), surnoms: g('surnoms'), fondation: g('date de fondation'), couleurs: g('couleurs'), stade: g('équipement sportif'), capacite: g('capacité'), siege: g('siège').slice(0, 80), president: g('président'), entraineur: g('entraîneur'), capé: g('joueur le plus capé'), buteur: g('meilleur buteur'), marqueur: g('meilleur marqueur'), palN: g('palmarès national'), palI: g('palmarès international'), site: g('site web') };
  console.log('## ' + s + ' ' + JSON.stringify(out[s]));
}
fs.writeFileSync('clubinfo.json', JSON.stringify(out, null, 1));
