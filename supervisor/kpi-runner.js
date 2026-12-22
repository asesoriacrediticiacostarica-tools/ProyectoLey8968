#!/usr/bin/env node
// supervisor/kpi-runner.js — computes per-hour and per-day KPIs.
// Reads: supabase row counts (when available), wordpress list_posts (when called),
//        bot request logs (files). Prints a JSON report.
// Roman-only: this script NEVER auto-tunes itself, never changes RULES_INVIOLABLES,
// never sends messages, never publishes content. It only READS and reports.
//
// Usage:
//   node supervisor/kpi-runner.js
//   node supervisor/kpi-runner.js --csv
//   node supervisor/kpi-runner.js --hourly
//   node supervisor/kpi-runner.js --daily

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const args = process.argv.slice(2);
const MODE = args.includes("--hourly") ? "hourly" : args.includes("--daily") ? "daily" : "both";
const CSV = args.includes("--csv");

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (_) {
    return null;
  }
}

function fileCount(dir, ext) {
  if (!existsSync(dir)) return 0;
  return readdirSync(dir).filter((f) => f.endsWith(ext)).length;
}

function listMdFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith(".md"));
}

const report = {
  generated_at: new Date().toISOString(),
  mode: MODE,
  sources: {
    laws_doc_count: listMdFiles(join(ROOT, "laws")).length,
    supervisor_doc_count: listMdFiles(join(ROOT, "supervisor")).length,
    spec_doc_count: listMdFiles(join(ROOT, "docs", "specs")).length,
    cases_count: (readJson(join(ROOT, "docs", "supabase-migration.sql")) ? 1 : 0), // migration file present = intake ready
  },
  hourly: {
    note: "Estos KPIs dependen de fuentes externos (WordPress API, Supabase, logs del bot). El runner local reporta solo lo que puede leer.",
    wp_posts_published_h: null,
    bot_interactions_h: null,
    bot_errors_h: null,
    lead_intake_h: null,
    rag_fallback_h: null,
  },
  daily: {
    note: "Objetivo: ≥ 5 posts/día, ≥ 5 intake nuevos/día, ≥ 3 casos reparados/día (casos antiguos), ≥ 20 interacciones/día.",
    wp_posts_published_d: null,
    new_cases_intake_d: null,
    old_cases_repaired_d: null,
    leads_reaches_d: null,
    conversations_handled_d: null,
    escalations_to_human_d: null,
    errors_total_d: null,
  },
  actions_requiring_roman: [
    "WordPress API directo: ejecutar con connector wordpress.list_posts para llenar con conteos reales (no ficticios)",
    "Supabase: llenar conteos con connector supabase.query o supabase.list_rows sobre la tabla case_submissions",
    "Logs del bot: llenar con lectura de logs o request counts (acción humana o cron a medianoche)",
  ],
};

if (CSV) {
  console.log("key,value");
  console.log(`law_docs_count,${report.sources.laws_doc_count}`);
  console.log(`spec_docs_count,${report.sources.spec_doc_count}`);
  console.log(`supervisor_docs_count,${report.sources.supervisor_doc_count}`);
} else {
  console.log(JSON.stringify(report, null, 2));
}
