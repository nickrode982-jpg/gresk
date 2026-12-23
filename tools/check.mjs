// Kontroll av innholdet: struktur + stavekontroll (gresk og norsk bokmål).
// Kjør: npm install && npm test
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import nspell from 'nspell';
import el from 'dictionary-el';
import nb from 'dictionary-nb';

const root = new URL('..', import.meta.url);
const ctx = {window: {}};
for (const f of ['data-ord.js', 'data-fraser.js', 'data-grammatikk.js']) {
  try { vm.runInNewContext(readFileSync(new URL(f, root), 'utf8'), ctx, {filename: f}); }
  catch (e) { if (e.code !== 'ENOENT') throw e; }
}
const {ORD = [], FRASER = [], GRAM = []} = ctx.window;
const rows = s => s.split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(c => c.trim()));

const errors = [], greek = [], norsk = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const GR = /[\u0370-\u03FF\u1F00-\u1FFF]/;
const LAT = /[A-Za-zÆØÅæøå]/;
const seen = new Map();

// Flervalgsoppgaver (grammatikk og spørsmål til tekster): «setning | riktig | feil; feil | norsk | forklaring».
function checkQ(at, text, min, spell, wrongsToo) { // feil alternativer i grammatikk er ofte feil former med vilje
  const qs = rows(text || '');
  if (qs.length < min) fail(at, `bare ${qs.length} oppgaver`);
  for (const r of qs) {
    const where = `${at} oppg: ${r[0]}`;
    if (r.length < 4 || r.length > 5) { fail(where, `${r.length} felt`); continue; }
    const [prompt, right, wrongs, no, why] = r, opts = [right, ...wrongs.split(';').map(s => s.trim())];
    if (opts.length < 3) fail(where, 'færre enn 3 alternativer');
    if (new Set(opts).size !== opts.length) fail(where, 'like alternativer');
    if (opts.some(o => !o)) fail(where, 'tomt alternativ');
    if (GR.test(prompt) && !/[?;]$/.test(prompt) && !prompt.includes('___')) fail(where, 'gresk setning uten ___');
    if (!spell) continue;
    greek.push([where, prompt.replace('___', right)]); if (wrongsToo) for (const o of opts.slice(1)) greek.push([where, o]);
    norsk.push([where, prompt]); if (no) norsk.push([where, no]); if (why) { norsk.push([where, why]); greek.push([where, why]); }
  }
}
for (const t of ORD) for (const r of rows(t.w)) {
  const where = `ord/${t.id}: ${r[0]}`;
  if (r.length === 3 && !r[2]) r.pop();
  if (r.length < 2 || r.length > 3) fail(where, `${r.length} felt`);
  if (!GR.test(r[0])) fail(where, 'gresk felt uten greske bokstaver');
  if (GR.test(r[1])) fail(where, 'norsk felt har greske bokstaver');
  if (seen.has(r[0])) fail(where, `dublett (også i ${seen.get(r[0])})`); else seen.set(r[0], t.id);
  greek.push([where, r[0]]); norsk.push([where, r[1]]);
  if (r[2]) { greek.push([where, r[2]]); norsk.push([where, r[2]]); }
}
for (const g of FRASER) for (const r of rows(g.w)) {
  const where = `fraser/${g.id}: ${r[0]}`;
  if (r.length === 3 && !r[2]) r.pop();
  if (r.length < 2 || r.length > 3) fail(where, `${r.length} felt`);
  if (!GR.test(r[0])) fail(where, 'gresk felt uten greske bokstaver');
  if (!g.text && seen.has(r[0])) fail(where, `dublett (også i ${seen.get(r[0])})`); else seen.set(r[0], g.id);
  greek.push([where, r[0]]); norsk.push([where, r[1]]);
  if (r[2]) { greek.push([where, r[2]]); norsk.push([where, r[2]]); }
}
for (const g of FRASER) {
  if (g.q) { if (!g.text || g.tale) fail(`fraser/${g.id}`, 'spørsmål passer bare til lesetekster'); checkQ(`fraser/${g.id}`, g.q, 3, true, true); }
  if (g.tale) for (const r of rows(g.w)) if (!r[2]) fail(`fraser/${g.id}: ${r[0]}`, 'snakkeoppgave uten oppgavetekst');
}
for (const u of GRAM) {
  const spell = u.id !== 'alfabet'; // alfabetkapitlet er enkeltbokstaver og uttaleskrift, kontrollert for hånd
  for (const r of rows(u.ex || '')) {
    const where = `gram/${u.id} eks: ${r[0]}`;
    if (r.length !== 2) fail(where, `${r.length} felt`);
    if (spell) { greek.push([where, r[0]]); norsk.push([where, r[1]]); }
  }
  checkQ(`gram/${u.id}`, u.q, 6, spell);
  if (spell) norsk.push([`gram/${u.id} tekst`, u.html.replace(/<[^>]+>/g, ' ')]);
  if (spell) greek.push([`gram/${u.id} tekst`, u.html.replace(/<[^>]+>/g, ' ')]);
}

// Stavekontroll. Ord i ok-listene er kontrollert for hånd (navn, lånord, sjeldne former som ordboka mangler).
const okEl = new Set(readFileSync(new URL('tools/ok-el.txt', root), 'utf8').split(/\s+/).filter(Boolean));
const okNb = new Set(readFileSync(new URL('tools/ok-nb.txt', root), 'utf8').split(/\s+/).filter(Boolean));
const spEl = nspell(el), spNb = nspell(nb);
const unknown = (list, re, sp, ok) => {
  const out = new Map();
  for (const [where, text] of list) for (const w of text.replace(/-[\u0370-\u03FF\u1F00-\u1FFF]+/g, '').match(re) || []) {
    if (w.length <= 2 || ok.has(w) || ok.has(w.toLowerCase()) || sp.correct(w) || sp.correct(w.toLowerCase())) continue;
    if (!out.has(w)) out.set(w, where);
  }
  return out;
};
// Et latinsk «o» eller «a» inni et gresk ord ser likt ut, men er feil (og leses feil av talesyntesen).
for (const [where, s] of greek) for (const w of s.split(/[^\p{L}]+/u)) if (GR.test(w) && LAT.test(w)) fail(where, `blandet gresk og latinsk skrift: ${w}`);
const badEl = unknown(greek, /[\u0370-\u03FF\u1F00-\u1FFF]+/g, spEl, okEl);
const badNb = unknown(norsk, /[A-Za-zÆØÅæøåéÉ]+(?:-[A-Za-zÆØÅæøå]+)*/g, spNb, okNb);
for (const [w, where] of badEl) fail(where, `gresk stavemåte? «${w}»`);
for (const [w, where] of badNb) fail(where, `norsk stavemåte? «${w}»`);

const count = (a, k) => a.reduce((n, x) => n + rows(x[k] || '').length, 0);
console.log(`Ord: ${count(ORD, 'w')} i ${ORD.length} temaer · Fraser/tekster: ${count(FRASER, 'w')} · Grammatikk: ${GRAM.length} kapitler, ${count(GRAM, 'q')} oppgaver`);
if (errors.length) { console.log(errors.join('\n')); console.log(`\n${errors.length} feil`); process.exit(1); }
console.log('Alt OK');
