// bot/specialists/index.js
// Specialist-bot registry — one bot per CR law branch.
// Each specialist:
//   - slug: unique identifier
//   - label: human-readable name (ES-CR)
//   - law: short citation (statute + year)
//   - corpusFiles: which laws/*.md files back it
//   - keywords: routing signals
//   - greeting: short intro
//   - disclaimer: law disclaimer reused by all
// Routing: pick the specialist whose keywords match the most words in the query.
// Fallback: the union (universal) specialist — Ley 8968 + Derecho al Olvido + CIC/SUGEF.

import { SPECIALISTS_DISCLAIMER } from "../knowledge.js";

export const SPECIALISTS = [
  {
    slug: "ley-8968",
    label: "Especialista en Ley 8968 (datos personales)",
    law: "Ley N° 8968 (2011)",
    corpusFiles: ["ley-8968.md"],
    keywords: ["ley 8968", "8968", "datos personales", "arco", "prodhab", "tratamiento de datos", "consentimiento", "derecho al olvido", "derechos personales", "limpiar", "eliminar mi", "equivocada", "reporte crediticio", "datos", "titular", "base de datos", "recopilación", "desasociar"],
    greeting: "Soy el especialista en Ley 8968 — protección de datos personales en Costa Rica. Puedo ayudarte con consentimiento, ARCO, Prodhab y derecho al olvido.",
    disclaimer: SPECIALISTS_DISCLAIMER,
  },
  {
    slug: "ley-7472",
    label: "Especialista en Ley 7472 (consumidor)",
    law: "Ley N° 7472 (1994), reformada por Ley 9859/10658",
    corpusFiles: ["ley-7472.md", "ley-9859.md", "ley-10658.md"],
    keywords: ["7472", "consumidor", "defensa del consumidor", "competencia", "usura", "tasa", "tasa de interés", "tasa maximal", "moratorio", "cargo por cobro", "gasto de cobro", "pago de gestión", "cobro", "crédito", "préstamo", "leasing"],
    greeting: "Soy el especialista en Ley 7472 — protección al consumidor, competencia y defensa del consumidor financiero.",
    disclaimer: SPECIALISTS_DISCLAIMER,
  },
  {
    slug: "ley-9859",
    label: "Especialista en Ley 9859 (usura)",
    law: "Ley N° 9859 (2020) — Ley de Usura Crediticia",
    corpusFiles: ["ley-9859.md", "codigo-penal.md"],
    keywords: ["9859", "usura", "tasa máxima", "tasas", "tope de usura", "robo", "usura crediticia", "crédito caro", "usura crediticia", "interés abusivo", "tasa fuera", "tasa mal", "bancarrota"],
    greeting: "Soy el especialista en Ley 9859 — usura crediticia en Costa Rica. Puedo ayudarte con topes de tasas, metodología BCCR y denuncias.",
    disclaimer: SPECIALISTS_DISCLAIMER,
  },
  {
    slug: "ley-10658",
    label: "Especialista en Ley 10658 (cobros por mora)",
    law: "Ley N° 10658 (2026) — Eliminación de abusos en cobros por mora",
    corpusFiles: ["ley-10658.md", "codigo-comercio.md"],
    keywords: ["10658", "mora", "moratorio", "vencimiento", "cobro abusivo", "cobros por mora", "interés moratorio", "5to día de atraso"],
    greeting: "Soy el especialista en Ley 10658 — eliminación de abusos en cobros por mora en Costa Rica (vigente noviembre 2026).",
    disclaimer: SPECIALISTS_DISCLAIMER,
  },
  {
    slug: "codigo-comercio",
    label: "Especialista en Código de Comercio (prescripción)",
    law: "Código de Comercio Ley 3284 Art. 984",
    corpusFiles: ["codigo-comercio.md", "derecho-al-olvido-crediticio.md"],
    keywords: ["prescripción", "prescripcion", "prescribo", "prescribio", "prescribido", "prescribir", "prescribir", "prescribirla", "984", "4 años", "4 año", "10 años", "codigo de comercio", "comerciar", "cobro judicial", "embargos", "embargo", "incobrabilidad", "deuda comercial", "deudas comerciales", "prescripción de deudas", "prescribir una", "prescribió", "prescribirse", "4 años de", "plazo de prescripción", "plazo de prescripción"],
    greeting: "Soy el especialista en Código de Comercio — prescripción de deudas (Art. 984), embargos, cobros judiciales y derecho al olvido.",
    disclaimer: SPECIALISTS_DISCLAIMER,
  },
  {
    slug: "codigo-penal",
    label: "Especialista en Código Penal (usura penal)",
    law: "Código Penal Ley 4573 Art. 243",
    corpusFiles: ["codigo-penal.md", "ley-9859.md"],
    keywords: ["penal", "243", "prisión", "pena", "delito", "usura penal", "cobro criminal", "ley penal", "privación de la libertad", "cárcel", "castiga", "castigo"],
    greeting: "Soy el especialista en Código Penal — usura penal (Art. 243), penas y medidas de protección.",
    disclaimer: SPECIALISTS_DISCLAIMER,
  },
  {
    slug: "academia-derecho-cr",
    label: "Especialista en Derecho Costarricense (academia)",
    law: "Examen de Incorporación / Grado — Colegio de Abogados",
    corpusFiles: ["codigo-comercio.md", "codigo-penal.md", "ley-8968.md", "ley-7472.md", "ley-9859.md", "ley-10658.md", "derecho-al-olvido-crediticio.md"],
    responseFormat: ["Norma aplicable", "Jurisprudencia relevante", "Análisis del caso", "Pregunta de comprobación para el estudiante"],
    keywords: ["derecho", "derecho costarricense", "abogado", "ley", "legislar", "jurisprudencia", "sala", "constitucion", "sala constitucional", "sala iv", "tribunal", "sentencia", "vota", "voto", "voto 2005", "2005-8895", "16036-2006", "07937", "14775", "jurisprudencia 2005", "examen", "incorporacion", "grader", "colegio de abogados", "abogacia", "derecho civil", "derecho penal", "derecho de trabajo", "derecho procesal", "derecho administrativo", "multidisciplinar", "simulador", "examen de", "aprender", "estudiar", "estudiante", "estudiantes", "guia legal", "casos y", "caso", "practica", "guia de", "capitulo", "analisis"],
    greeting: "Soy el especialista en Derecho Costarricense — para estudiantes de Derecho que preparan el Examen de Incorporación o el Grado. Te guío con normas, votos y análisis paso a paso. No reemplaza tu apelación formal ni tu abogado.",
    disclaimer: SPECIALISTS_DISCLAIMER,
  },
];

export function routeSpecialist(query) {
  const q = String(query || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (!q.trim()) return null;
  // Tokenize the query into words and stem them for partial match.
  const words = q.split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
  let best = null;
  let bestScore = 0;
  for (const sp of SPECIALISTS) {
    let score = 0;
    for (const kw of sp.keywords) {
      const kwNorm = kw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      // Exact substring match (multi-word keywords like "derecho al olvido")
      if (q.includes(kwNorm)) { score += 1; continue; }
      // Stem-aware match: any query word shares a prefix of >=4 chars
      // with any keyword (or any multi-word keyword token)
      const kwTokens = kwNorm.split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
      for (const kwTok of kwTokens) {
        if (kwTok.length < 5) continue; // too short to be meaningful
        for (const w of words) {
          if (w.length < 5) continue;
          if (w.startsWith(kwTok) || kwTok.startsWith(w)) { score += 1; break; }
          // Edit distance-lite: allow 1 substitution for stems >= 5 chars
          if (Math.abs(w.length - kwTok.length) <= 1 && levenshtein(w, kwTok) <= 1) { score += 1; break; }
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = sp;
    }
  }
  return best && bestScore >= 2 ? best : null;
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const row = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = row[0]; row[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[n];
}

export function getCorpusFiles(specialist) {
  if (!specialist) return [];
  return specialist.corpusFiles || [];
}

export function getGreeting(specialist) {
  return specialist ? specialist.greeting : null;
}
