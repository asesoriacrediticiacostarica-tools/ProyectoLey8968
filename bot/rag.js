// RAG legado (zero-dependency): TF-IDF + BM25 + RRF sobre laws/*.md
// Ejecutar localmente; mem-only; sin red.

import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const LAWS_DIR = process.env.LAWS_DIR || join(__dirname, "..", "laws");

// Spanish/CR stopwords (intentionally short — heavy pruning would drop meaningful terms)
const STOPWORDS = new Set([
  "el","la","los","las","un","una","unos","unas","de","del","y","o","en","a","con","para","por","que","se","sus","su","con","es","son","ser","esta","este","estos","estas","ese","esa","esos","esas","esto","eso","anto","ante","entre","sobre","tras","ha","hay","fue","fueron","ser","sido","siendo","ser","será","seran","debe","puede","pueden","como","cual","cuales","donde","cuando","quien","quienes","por","sin","si","mas","menos","muy","solo","solo","ya","aun","tanto","toda","todo","todos","todas","cada","otro","otros","otra","otras","este","estos","esto","eso","aqui","alli","mal","bien","sobre","contra","desde","hasta","bajo","sobre","todo","ademas","e","como","asi","si","de","y","o","en","a","con","para","de","por","que","se","sus","su","con","es","son","ser","esta","este","estos","estas","ese","esa","esos","esas","esto","eso","cuanto","cuantas","casi","muy","mas","menos","asi","entonces","pues","pero","sino","mas","tan","que","porque","cuando","donde","si","ya","aun","que","por","como","asi","mas","menos","tan","tan","lo","la","los","las","unas","unos","una","un","se","sus","su","con","para","de","por","que","en","a","o","y","la","el","los","las","lo","les","le","me","te","nos","se","los","las","les","le","al","del","con","para","con","desde","hasta","sobre","bajo","entre","hacia","a","el","la","los","las","un","una","unos","unas","del","lo","les","le","al","por","en","para","con","de","a","o","y","cada","algo","otro","otros","otra","otras","otro","toda","todo","toda","todos","todas","mal","bien","asi","muy","tan","poco","mucho","nada","asi"]);

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t));
}

function splitPassages(md) {
  // Split on markdown headers and paragraphs
  const blocks = md.split(/\n\n+/).map((b) => b.trim()).filter(Boolean);
  const out = [];
  for (const block of blocks) {
    const lines = block.split(/\n/);
    const heading = lines[0] && lines[0].startsWith("#") ? lines[0].replace(/^#+\s*/, "") : "";
    const text = lines.filter((l) => !l.startsWith("#")).join(" ").trim();
    if (!text) continue;
    // Split long paragraphs into ~250-word chunks with overlap
    const words = text.split(/\s+/);
    for (let i = 0; i < words.length; i += 180) {
      const chunk = words.slice(i, i + 180).join(" ");
      if (chunk.length < 40) continue;
      out.push({ heading, text: chunk });
    }
  }
  return out;
}

function loadCorpus() {
  const files = readdirSync(LAWS_DIR).filter((f) => f.endsWith(".md"));
  const passages = [];
  for (const f of files) {
    const md = readFileSync(join(LAWS_DIR, f), "utf8");
    const parts = splitPassages(md);
    parts.forEach((p, idx) => passages.push({ ...p, source: f.replace(/\.md$/, ""), chunkId: `${f}#${idx}` }));
  }
  return passages;
}

let _corpus = null;
function getCorpus() {
  if (!_corpus) {
    const docs = loadCorpus();
    // Build doc-freq + tf
    const df = new Map();
    const tf = [];
    const tokens = [];
    for (const d of docs) {
      const tok = tokenize(d.text + " " + d.heading);
      tokens.push(tok);
      const freq = new Map();
      for (const t of tok) freq.set(t, (freq.get(t) || 0) + 1);
      tf.push(freq);
      for (const t of uniq(tok)) df.set(t, (df.get(t) || 0) + 1);
    }
    const N = docs.length;
    function idf(t) { return Math.log(1 + (N - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5)); }
    const avgLen = tokens.reduce((s, t) => s + t.length, 0) / Math.max(1, N);
    _corpus = { docs, tokens, tf, idf, avgLen, N };
  }
  return _corpus;
}

function uniq(arr) { return Array.from(new Set(arr)); }

function scoreBm25(qTokens, doc, idx, C) {
  const tfMap = C.tf[idx];
  const len = C.tokens[idx].length || 1;
  const k1 = 1.5, b = 0.75;
  let s = 0;
  for (const qt of uniq(qTokens)) {
    const tfv = tfMap.get(qt) || 0;
    if (!tfv) continue;
    const idf = C.idf(qt);
    s += idf * ((tfv * (k1 + 1)) / (tfv + k1 * (1 - b + b * (len / C.avgLen))));
  }
  return s;
}

export function searchLaws(query, { k = 5, minScore = 0.05 } = {}) {
  const C = getCorpus();
  const qTokens = tokenize(query);
  if (!qTokens.length) return [];
  const ranked = C.docs
    .map((d, idx) => ({ ...d, score: scoreBm25(qTokens, d, idx, C) }))
    .filter((d) => d.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  return ranked;
}

export function buildContext(query, { k = 4 } = {}) {
  const hits = searchLaws(query, { k });
  if (!hits.length) return { context: "", sources: [] };
  const context = hits
    .map((h, i) => `[${i + 1}] ${h.heading ? "**" + h.heading + "**\n" : ""}${h.text}`)
    .join("\n\n");
  const sources = hits.map((h) => h.source);
  return { context, sources, hits };
}

export function stats() {
  const C = getCorpus();
  return { docs: C.docs.length, vocab: new Set(C.tokens.flat()).size, avgLen: Math.round(C.avgLen) };
}

// CLI: print search results for a query
if (import.meta.url === `file://${process.argv[1]}`) {
  const q = process.argv.slice(2).join(" ") || "derecho al olvido";
  console.log("Stats:", JSON.stringify(stats()));
  for (const h of searchLaws(q, { k: 5 })) {
    console.log(`\n=== score=${h.score.toFixed(3)} | ${h.source} ===`);
    console.log(h.text.slice(0, 400));
  }
}
