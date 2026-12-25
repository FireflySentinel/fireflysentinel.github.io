// Builds math/bb6/data.json for the BB(6) Live Tracker.
import { readFile, writeFile } from 'node:fs/promises';

const TOKEN = process.env.GITHUB_TOKEN;
const UA = { 'User-Agent': 'bb6-live-tracker' };
const OUT = new URL('./data.json', import.meta.url);
const BUSYCOQ = 'ccz181078/busycoq';
const CRYPTIDS = 'google-deepmind/cryptids';
const CLASS_NAMES = {
  SegmentedReduction: 'Segmented', StackReduction: 'Stack', FixedArityReduction: 'Fixed-arity (Collatz-like)',
  OneSidedWordStackReduction: 'One-sided word stack', OdometerReduction: 'Odometer', WordRunReduction: 'Word run',
  TransducerReduction: 'Transducer',
};
const ORDER = ['Segmented', 'Stack', 'Fixed-arity (Collatz-like)', 'One-sided word stack', 'Odometer', 'Word run', 'Transducer'];
const MONTHS = { January: 1, February: 2, March: 3, April: 4, May: 5, June: 6, July: 7, August: 8, September: 9, October: 10, November: 11, December: 12 };

async function get(url, accept) {
  const headers = { ...UA, Accept: accept || 'application/vnd.github+json' };
  if (TOKEN && url.startsWith('https://api.github.com/')) headers.Authorization = 'Bearer ' + TOKEN;
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(url + ' -> ' + r.status);
  return r;
}
const ghJson = async p => (await get('https://api.github.com/' + p)).json();
const ghRaw = async (repo, path, ref) => (await get('https://api.github.com/repos/' + repo + '/contents/' + path + '?ref=' + ref, 'application/vnd.github.raw')).text();
const hhh = m => m.split('---').join('HHH');

function parseDate(text) {
  const parts = text.split('(')[0].split(',').join(' ').split(' ').filter(Boolean);
  const mo = MONTHS[parts[0]];
  let day = parts[1] || '';
  for (const suf of ['st', 'nd', 'rd', 'th']) if (day.endsWith(suf)) day = day.slice(0, -suf.length);
  const yr = parts[2];
  if (!mo || !yr || !day) return null;
  return yr + '-' + String(mo).padStart(2, '0') + '-' + String(day).padStart(2, '0');
}

async function holdoutLists() {
  const api = 'https://wiki.bbchallenge.org/w/api.php?action=query&prop=revisions&titles=Holdouts%20lists&rvprop=content&rvslots=main&format=json';
  const j = await (await get(api)).json();
  const page = Object.values(j.query.pages)[0].revisions[0].slots.main['*'];
  const s = page.indexOf('=== BB(6) ===');
  const e = page.indexOf('\n===', s + 10);
  const sec = page.slice(s, e > 0 ? e : undefined);
  const rows = [];
  for (const r of sec.split('\n|-').slice(1)) {
    const cells = r.split('\n').map(x => x.trim()).filter(x => x.startsWith('|')).map(x => x.slice(1).trim());
    if (cells.length < 3) continue;
    let dateText = cells[0];
    const b = dateText.indexOf('[');
    if (b >= 0) dateText = dateText.slice(dateText.indexOf(' ', b) + 1, dateText.indexOf(']', b));
    const d = parseDate(dateText);
    const n = Number(cells[2].split(',').join(''));
    let url = null;
    const f = cells[3] || '';
    const a = f.indexOf('https://');
    if (a >= 0) { let z = a; while (z < f.length && f[z] !== ' ' && f[z] !== ']') z++; url = f.slice(a, z); }
    if (d && Number.isFinite(n)) rows.push({ d, n, url: url && url.includes('/images/') && url.endsWith('.txt') ? url : null });
  }
  rows.sort((x, y) => (x.d < y.d ? -1 : 1));
  return rows;
}

async function machinesFrom(url) {
  const t = await (await get(url)).text();
  const out = [];
  for (const line of t.split('\n')) {
    const tok = line.trim().split(' ').filter(x => x.includes('_'));
    if (tok.length) out.push(tok[tok.length - 1]);
  }
  return out;
}

async function deepmindClasses() {
  const tree = await ghJson('repos/' + CRYPTIDS + '/git/trees/main?recursive=1');
  const cls = {};
  for (const { path } of tree.tree) {
    const p = path.split('/');
    if (p[0] !== 'BusyBeaver' || p[1] !== 'BB6' || p[2] !== 'Accelerations' || p.length !== 5) continue;
    const fn = p[4];
    if (!fn.startsWith('M_') || !fn.endsWith('.lean')) continue;
    cls[fn.slice(2, -5).split('HHH').join('---')] = CLASS_NAMES[p[3]] || p[3].split('Reduction').join('');
  }
  return cls;
}

async function deepmindDefs() {
  const md = await ghRaw(CRYPTIDS, 'BusyBeaver/BB6/Accelerations/README.md', 'main');
  const defs = {};
  for (const line of md.split('\n')) {
    if (!line.startsWith('| [`')) continue;
    const cells = line.split('|').map(x => x.trim());
    const dir = cells[1].slice(cells[1].indexOf('[`') + 2, cells[1].indexOf('/`]'));
    const def = cells[2].split(' (`')[0].split('`').join('').trim();
    if (dir && def) defs[CLASS_NAMES[dir] || dir.split('Reduction').join('')] = def;
  }
  return defs;
}

async function resolvedSince(machines, since) {
  const when = {};
  const iso = since + 'T00:00:00Z';
  const prs = [];
  for (let page = 1; page <= 5; page++) {
    const batch = await ghJson('repos/' + BUSYCOQ + '/pulls?state=closed&base=BB6&sort=updated&direction=desc&per_page=100&page=' + page);
    for (const p of batch) if (p.merged_at && p.merged_at >= iso) prs.push(p);
    if (batch.length < 100) break;
  }
  for (const p of prs) {
    const files = (await ghJson('repos/' + BUSYCOQ + '/pulls/' + p.number + '/files?per_page=100')).map(f => f.filename);
    const text = (p.title || '') + '\n' + (p.body || '') + '\n' + files.join('\n');
    const day = p.merged_at.slice(0, 10);
    for (const m of machines) if (text.includes(m) || text.includes(hhh(m))) if (!when[m] || day < when[m]) when[m] = day;
  }
  const commits = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await ghJson('repos/' + BUSYCOQ + '/commits?sha=BB6&since=' + iso + '&per_page=100&page=' + page);
    commits.push(...batch);
    if (batch.length < 100) break;
  }
  if (commits.length) {
    const oldest = await ghJson('repos/' + BUSYCOQ + '/commits/' + commits[commits.length - 1].sha);
    const base = oldest.parents[0].sha;
    const cmp = await ghJson('repos/' + BUSYCOQ + '/compare/' + base + '...BB6');
    for (const f of cmp.files) {
      if (!f.filename.endsWith('.v') || f.status === 'removed') continue;
      const body = await ghRaw(BUSYCOQ, f.filename, 'BB6');
      const hit = machines.filter(m => !when[m] && (body.includes(m) || body.includes(hhh(m)) || f.filename.includes(hhh(m))));
      if (!hit.length) continue;
      const hist = await ghJson('repos/' + BUSYCOQ + '/commits?sha=BB6&since=' + iso + '&path=' + encodeURIComponent(f.filename) + '&per_page=100');
      const day = hist.length ? hist[hist.length - 1].commit.committer.date.slice(0, 10) : null;
      for (const m of hit) if (day && (!when[m] || day < when[m])) when[m] = day;
    }
  }
  return when;
}

function fill(html, open, close, value) {
  const a = html.indexOf(open);
  if (a < 0) throw new Error('marker not found: ' + open);
  const b = html.indexOf(close, a + open.length);
  return html.slice(0, a + open.length) + value + html.slice(b);
}
function longDate(d) {
  const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const x = new Date(d + 'T00:00:00Z');
  return M[x.getUTCMonth()] + ' ' + x.getUTCDate() + ', ' + x.getUTCFullYear();
}

const lists = await holdoutLists();
const latest = [...lists].reverse().find(r => r.url);
if (!latest) throw new Error('no BB(6) holdout list file found');
const machines = await machinesFrom(latest.url);
if (machines.length !== latest.n) console.warn('list has', machines.length, 'machines, table says', latest.n);
const cls = await deepmindClasses();
const when = await resolvedSince(machines, latest.d);
const today = new Date().toISOString().slice(0, 10);
const data = {
  updated: today,
  listDate: latest.d,
  order: ORDER.concat(['Unclassified']),
  machines: machines.map(m => ({ m, s: when[m] ? 1 : 0, b: cls[m] || 'Unclassified', d: when[m] || null })),
  tl: lists.map(r => ({ d: r.d, n: r.n })),
  defs: await deepmindDefs(),
};
data.undecided = data.machines.filter(x => !x.s).length;
data.derived = { d: today, n: data.undecided };
await writeFile(OUT, JSON.stringify(data) + '\n');
const PAGE = new URL('./index.html', import.meta.url);
let html = await readFile(PAGE, 'utf8');
html = fill(html, '<span class="n" id="hn">', '</span>', String(data.undecided));
html = fill(html, '<div class="upd" id="upd">', '</div>', 'Last updated ' + longDate(data.updated));
await writeFile(PAGE, html);
const MAP = new URL('../../sitemap.xml', import.meta.url);
let map = await readFile(MAP, 'utf8');
map = fill(map, '<loc>https://fireflysentinel.github.io/math/bb6/</loc><lastmod>', '</lastmod>', data.updated);
await writeFile(MAP, map);
console.log('list', latest.d, latest.n, 'resolved', machines.length - data.undecided, 'undecided', data.undecided);
