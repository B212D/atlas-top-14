export const UA = { 'User-Agent': 'Top14AtlasBot/1.0 (https://github.com/; bruno312design@gmail.com)' };
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export async function api(params, host = 'fr.wikipedia.org') {
  const u = `https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: '2', ...params });
  for (let i = 0; i < 5; i++) {
    try { const r = await fetch(u, { headers: UA }); if (r.ok) return await r.json(); } catch (e) {}
    await sleep(1500 * (i + 1));
  }
  throw new Error('api fail ' + u.slice(0, 120));
}
export function splitTop(s, sep = '|') {
  const out = []; let d = 0, cur = '';
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    if (two === '{{' || two === '[[') { d++; cur += two; i++; continue; }
    if (two === '}}' || two === ']]') { d--; cur += two; i++; continue; }
    if (s[i] === sep && d === 0) { out.push(cur); cur = ''; continue; }
    cur += s[i];
  }
  out.push(cur); return out;
}
export function extractTemplate(text, nameRe) {
  const m = text.match(nameRe); if (!m) return null;
  let i = m.index, d = 0, j = i;
  for (; j < text.length; j++) {
    const two = text.slice(j, j + 2);
    if (two === '{{') { d++; j++; } else if (two === '}}') { d--; j++; if (d === 0) { j++; break; } }
  }
  return { start: i, end: j, body: text.slice(i + 2, j - 2) };
}
const MONTHS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
export function clean(s) {
  if (!s) return '';
  s = s.replace(/<ref[^>/]*\/>/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  for (let k = 0; k < 8; k++) {
    const before = s;
    s = s.replace(/\{\{([^{}]*)\}\}/g, (_, inner) => {
      const p = inner.split('|').map(x => x.trim()); const n = p[0].toLowerCase();
      if (n === 'date') { const d = p[1], m = +p[2], y = p[3]; if (d && m && y && /^\d+$/.test(d)) return `${d === '1' ? '1er' : d} ${MONTHS[m - 1] || ''} ${y}`; return p.slice(1, 4).join(' '); }
      if (['nobr', 'unité', 'formatnum', 'abréviation', 'abbr', 'lang', 'nowrap', 'petit', 'small'].includes(n)) return (p[1] || '').replace(/^[a-z]+=/, '');
      if (/ rugby$/i.test(p[0])) return p[0].replace(/ rugby$/i, ''); if (n === 'xv') return 'XV'; if (/^\d+(er|re|e|ème)$/.test(n)) return p[0];
      if (n === 'n°') return 'n°' + (p[1] || '');
      if (n === ',' || n === 'unité' ) return '';
      return '';
    });
    if (s === before) break;
  }
  return s.replace(/\[\[(?:Fichier|File|Image):[^\]]*\]\]/gi, '').replace(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g, '$1').replace(/\[https?:[^\s\]]+\s+([^\]]+)\]/g, '$1').replace(/\[https?:[^\]]+\]/g, '')
    .replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/'''?/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/\s+([.,;:)])/g, '$1').replace(/\(\s+/g,'(').trim();
}
export function slugify(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
