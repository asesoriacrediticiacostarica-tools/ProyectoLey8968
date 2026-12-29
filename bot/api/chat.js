// /api/chat — function: POST { message, context? }
// Modo LOCAL: usa knowledge.js sin LLM (siempre disponible).
// Modo LLM: si LLM_BASE_URL + LLM_API_KEY están definidos en env, consulta el LLM con prompt legalmente acotado.
// Modo intake: si action === "intake", valida + persiste a Supabase.

import { localAnswer, SPECIALISTS_DISCLAIMER } from "../knowledge.js";
import { routeSpecialist, getGreeting } from "../specialists/index.js";
import { validatePayload, classify, persistToSupabase, FORM_FIELDS } from "../intake.js";
import { buildContext, searchLaws } from "../rag.js";

export const config = { runtime: "nodejs" };

const LLM_SYSTEM_PROMPT = `Eres el asistente legal de "Asesoría Crediticia y Financiera Costa Rica". Responde en español (Costa Rica).
SOLO puedes hablar de: Ley 8968 / datos personales / ARCO / Prodhab; Art. 984 Código de Comercio (4 años, Derecho al Olvido) y Sala Constitucional (Voto 2005-8895, 16036-2006, 07937, 14775); CIC/SUGEF; usura H2-2026; Nexus.PJ y datos abiertos nacionales; el servicio (₡50,000 diagnóstico / ₡100,000 paquete integral / ₡150,000 acompañamiento avanzado — procesamos financieramente / CPA incluido).
NUNCA afirmes que eres abogado. NUNCA des asesoría legal formal. NUNCA prometas supresión garantizada. NUNCA prometas aprobación de crédito. NUNCA inventes cifras o citas. Si no sabes, di "no lo sé". Cierra siempre con: "${SPECIALISTS_DISCLAIMER}"`;

function extractText(content) {
  if (!content) return "";
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((c) => (typeof c === "string" ? c : c && c.text ? c.text : c && c.type === "text" ? c.text : ""))
      .filter(Boolean)
      .join("\n");
  }
  if (typeof content === "object" && content.text) return content.text;
  return "";
}

async function callLLM({ baseUrl, apiKey, model, messages, maxTokens }) {
  const endpoint = `${baseUrl.replace(/\/$/, "")}/chat/completions`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model, messages, max_tokens: maxTokens || 600, temperature: 0.2 }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`LLM ${res.status}: ${text.slice(0, 300)}`);
  }
  const data = await res.json();
  const choice = data && data.choices && data.choices[0];
  const text = choice && choice.message ? (typeof choice.message.content === "string" ? choice.message.content : extractText(choice.message.content)) : "";
  return { text, provider: "llm" };
}

export default async function handler(req, res) {
  if (req.method && req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido" });
  }
  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  } catch (_) {
    return res.status(400).json({ error: "Payload JSON inválido" });
  }

  try {
    // intake mode
    if (body.action === "intake") {
      const validation = validatePayload(body.data || {});
      if (!validation.valid) {
        return res.status(400).json({ ok: false, action: "intake", errors: validation.errors });
      }
      const payload = body.data;
      const classification = classify(payload);
      const persisted = await persistToSupabase(
        { ...payload, ...classification },
        { SUPABASE_URL: process.env.SUPABASE_URL, SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY }
      );
      return res.status(200).json({
        ok: true,
        action: "intake",
        message: persisted.created
          ? "Listo — registramos su caso. Un asesor legal lo contactará en breve."
          : `Recibido localmente (Supabase no configurado — ${persisted.reason || "supabase_error"}${persisted.status ? `, HTTP ${persisted.status}` : ""}). Le pedimos confirmar por teléfono +506 6335-9593.`,
        classification,
        persistence: persisted,
        disclaimer: SPECIALISTS_DISCLAIMER,
      });
    }

    // chat mode
    const message = (body.message || "").trim();
    if (!message) return res.status(400).json({ error: "message requerido" });

    // ── Specialist routing ────────────────────────────────────────────
    // Si la query rutea a una rama legal específica (>2 palabras clave),
    // usamos la especialista. El especialista NO reemplaza el RAG ni al LLM;
    // solo añade: (1) saludo especialista, (2) pistas canónicas de la rama.
    const specialist = routeSpecialist(message);
    const specialistGreeting = getGreeting(specialist) || "";
    const specialistPrefix = specialistGreeting ? specialistGreeting + "\n\n" : "";

    const specialistFormatHint = specialist && specialist.responseFormat
      ? `\n[MODO ESPECIALISTA: ${specialist.slug}] ${specialist.label}\nDEBES estructurar tu respuesta en exactamente 4 bloques numerados: 1) Norma aplicable, 2) Jurisprudencia relevante (cita verificada; si no sabes la jurisprudencia, dilo explícitamente — NUNCA la inventes), 3) Análisis del caso, 4) Pregunta de comprobación para el estudiante — NO inventar votos ni sentencias.`
      : "";
    const ragCtx = buildContext(message, { k: 4 });
    const ragEvidence = ragCtx.hits && ragCtx.hits.length
      ? "\n\n[RAG relevante]\n" + ragCtx.hits.slice(0, 3).map((h, i) => `  ${i + 1}. ${h.source}: ${h.text.slice(0, 220)}...`).join("\n")
      : "";
    const ragContextForPrompt = ragCtx.context;

    const env = {
      LLM_BASE_URL: process.env.LLM_BASE_URL,
      LLM_API_KEY: process.env.LLM_API_KEY,
      LLM_MODEL: process.env.LLM_MODEL,
    };
    let llmUsed = false;
    let answer;
    let source;
    if (env.LLM_BASE_URL && env.LLM_API_KEY) {
      try {
        const llm = await callLLM({
          baseUrl: env.LLM_BASE_URL,
          apiKey: env.LLM_API_KEY,
          model: env.LLM_MODEL || "openrouter/free",
          maxTokens: 600,
          messages: [
            { role: "system", content: LLM_SYSTEM_PROMPT + (specialistFormatHint || "") + (ragContextForPrompt ? "\n\nCONTEXTO RECUPERADO (fuentes legales verificadas; no inventes cifras más allá de este contexto):\n" + ragContextForPrompt : "") },
            { role: "user", content: message },
          ],
        });
        answer = specialistPrefix + llm.text;
        source = "specialist+llm";
        llmUsed = true;
      } catch (err) {
        const fb = localAnswer(message);
        answer = specialistPrefix + fb.answer + "\n\n[LLM no disponible — citamos base local para garantizar respuesta.]";
        source = "specialist+local-fallback-after-llm-error";
      }
    } else {
      const fb = localAnswer(message);
      answer = specialistPrefix + fb.answer + ragEvidence;
      source = fb.matched ? "specialist+local-knowledge+rag" : "specialist+local-fallback+rag";
    }

    return res.status(200).json({
      ok: true,
      action: "chat",
      answer,
      source,
      llm_used: llmUsed,
      disclaimer: SPECIALISTS_DISCLAIMER,
      form: FORM_FIELDS,
    });
  } catch (err) {
    return res.status(500).json({ error: "Error interno", details: String(err && err.message ? err.message : err).slice(0, 500) });
  }
}
