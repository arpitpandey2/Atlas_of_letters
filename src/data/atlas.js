// Turns the plain-text writer files in ./writers into the data every page uses.
// This file has no Astro or browser code in it, so the check script can run it too.
import { ERAS, ERA } from './eras.js';
import { LANGUAGES, LANGUAGE } from './languages.js';

export const THIS_YEAR = new Date().getFullYear();

const KEYS = new Set([
  'name', 'native', 'span', 'when', 'place', 'nation', 'era', 'as', 'school', 'intro', 'bio',
  'events', 'works', 'start', 'themes', 'style', 'world', 'legacy', 'after', 'before', 'fact',
  'quote', 'prize',
]);
const REQUIRED = ['name', 'span', 'era', 'intro', 'bio', 'works'];

const list = (s, sep = ',') => (s ? s.split(sep).map((x) => x.trim()).filter(Boolean) : []);

function yearToken(tok) {
  if (!tok || tok === '-' || tok === '?') return null;
  const circa = tok.startsWith('~');
  const y = parseInt(circa ? tok.slice(1) : tok, 10);
  return Number.isFinite(y) ? { y, circa } : null;
}

export function formatSpan(b, d) {
  const yr = (t, suffix = '') => `${t.circa ? 'c. ' : ''}${Math.abs(t.y)}${suffix}`;
  if (!b) return '';
  if (!d) return b.y > 1900 ? `born ${b.y}` : yr(b, b.y < 0 ? ' BCE' : '');
  if (b.y < 0 && d.y < 0) return `${yr(b)} – ${yr(d, ' BCE')}`;
  if (b.y < 0) return `${yr(b, ' BCE')} – ${yr(d, ' CE')}`;
  return `${yr(b)} – ${yr(d)}`;
}

const prettyYear = (s) => s.replace(/^c\./, 'c. ').replace(/BCE$/, ' BCE').replace(/-/g, '–');

export function parseFile(text, lang, problems = []) {
  const out = [];
  let cur = null;
  let last = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('== ')) {
      cur = { id: line.slice(3).trim(), lang, raw: {} };
      out.push(cur);
      last = null;
      continue;
    }
    if (!cur) continue;
    const m = line.match(/^([a-z]+):\s*(.*)$/);
    if (m && KEYS.has(m[1])) {
      if (cur.raw[m[1]] !== undefined) problems.push(`${cur.id}: "${m[1]}" appears twice`);
      cur.raw[m[1]] = m[2];
      last = m[1];
    } else if (last) {
      cur.raw[last] += ' ' + line;
    } else {
      problems.push(`${cur.id}: could not read line "${line.slice(0, 40)}"`);
    }
  }
  return out;
}

function shape(entry, problems) {
  const r = entry.raw;
  for (const k of REQUIRED) if (!r[k]) problems.push(`${entry.id}: missing "${k}"`);
  if (!ERA[r.era]) problems.push(`${entry.id}: unknown era "${r.era}"`);
  if (!LANGUAGE[entry.lang]) problems.push(`${entry.id}: unknown language "${entry.lang}"`);

  const [bTok, dTok] = (r.span || '').split(/\s+/);
  const b = yearToken(bTok);
  const d = yearToken(dTok);
  if (!b) problems.push(`${entry.id}: could not read span "${r.span}"`);
  const living = !d && !!b && b.y > 1900;
  const [bornPlace = '', diedPlace = ''] = (r.place || '').split('>').map((s) => s.trim());

  const works = list(r.works, '|').map((item) => {
    const [left, note = ''] = item.split('::').map((s) => s.trim());
    const m = left.match(/^(.*?)\s*\(([^()]*)\)$/);
    if (!m) problems.push(`${entry.id}: work "${left}" needs a year in brackets`);
    return { title: m ? m[1] : left, year: m ? m[2] : '', note };
  });
  const events = list(r.events, '|').map((item) => {
    const i = item.indexOf(' ');
    return { year: prettyYear(item.slice(0, i)), text: item.slice(i + 1) };
  });
  const [startTitle = '', startWhy = ''] = (r.start || '').split('::').map((s) => s.trim());
  let quote = null;
  if (r.quote) {
    const [text, source = ''] = r.quote.split('::').map((s) => s.trim());
    quote = { text, source };
  }

  return {
    id: entry.id,
    lang: entry.lang,
    era: r.era,
    name: r.name || entry.id,
    native: r.native || '',
    born: b ? b.y : null,
    died: d ? d.y : null,
    end: d ? d.y : living ? THIS_YEAR : b ? b.y + 60 : null,
    living,
    years: r.when || formatSpan(b, d),
    bornPlace,
    diedPlace,
    nation: r.nation || '',
    roles: list(r.as).map((x) => x.charAt(0).toUpperCase() + x.slice(1)),
    school: r.school || '',
    intro: r.intro || '',
    bio: list(r.bio, '//'),
    events,
    works,
    start: startTitle ? { title: startTitle, why: startWhy } : null,
    themes: list(r.themes),
    style: r.style || '',
    world: r.world || '',
    legacy: r.legacy || '',
    afterRaw: list(r.after),
    beforeRaw: list(r.before),
    fact: r.fact || '',
    quote,
    prize: r.prize || '',
  };
}

const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// files: { 'russian': '...text...', 'english-2': '...text...' }
export function buildAtlas(files) {
  const problems = [];
  let writers = [];
  for (const [base, text] of Object.entries(files).sort()) {
    const lang = base.replace(/-\d+$/, '');
    for (const entry of parseFile(text, lang, problems)) writers.push(shape(entry, problems));
  }

  const byId = {};
  for (const w of writers) {
    if (byId[w.id]) problems.push(`${w.id}: this id is used twice`);
    if (w.id !== slug(w.id)) problems.push(`${w.id}: ids should be lowercase letters, numbers and hyphens`);
    byId[w.id] = w;
  }

  // Connections: a lowercase word is treated as the id of another writer in the atlas.
  const resolve = (w, token) => {
    const hit = byId[token] || byId[slug(token)];
    if (hit) return { id: hit.id, name: hit.name };
    if (/^[a-z0-9-]+$/.test(token)) problems.push(`${w.id}: connection "${token}" looks like an id but no such writer exists`);
    return { id: null, name: token };
  };
  for (const w of writers) {
    w.after = w.afterRaw.map((t) => resolve(w, t));
    w.before = w.beforeRaw.map((t) => resolve(w, t));
  }
  // Make links two-way: if A says it shaped B, B's page also lists A.
  const add = (arr, w) => { if (!arr.some((x) => x.id === w.id)) arr.push({ id: w.id, name: w.name }); };
  for (const w of writers) {
    for (const x of w.before) if (x.id && x.id !== w.id) add(byId[x.id].after, w);
    for (const x of w.after) if (x.id && x.id !== w.id) add(byId[x.id].before, w);
  }

  writers.sort((a, b) => (a.born ?? 0) - (b.born ?? 0) || a.id.localeCompare(b.id));
  writers.forEach((w, i) => { w.index = i + 1; });

  // People alive at the same time, split into "same language" and "elsewhere".
  for (const w of writers) {
    const near = [];
    for (const o of writers) {
      if (o === w || w.born == null || o.born == null) continue;
      const overlap = Math.min(w.end, o.end) - Math.max(w.born, o.born);
      if (overlap >= 15) near.push({ o, overlap });
    }
    near.sort((a, b) => b.overlap - a.overlap);
    w.peersSame = near.filter((n) => n.o.lang === w.lang).slice(0, 6).map((n) => n.o.id);
    w.peersElse = near.filter((n) => n.o.lang !== w.lang).slice(0, 8).map((n) => n.o.id);
  }
  writers.forEach((w, i) => {
    w.prev = writers[i - 1]?.id || null;
    w.next = writers[i + 1]?.id || null;
  });

  const byEra = Object.fromEntries(ERAS.map((e) => [e.id, writers.filter((w) => w.era === e.id)]));
  const byLang = Object.fromEntries(LANGUAGES.map((l) => [l.id, writers.filter((w) => w.lang === l.id)]));
  const alpha = [...writers].sort((a, b) => a.id.localeCompare(b.id));

  return { writers, byId, byEra, byLang, alpha, problems };
}
