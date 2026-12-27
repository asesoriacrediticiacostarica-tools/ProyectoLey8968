// Pequeño servidor local para el bot — sirve static/ y rutea /api/* a las funciones.
// En Vercel se usa /api/chat.js directamente (funciones). Este server.js es solo para desarrollo local.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { localAnswer, SPECIALISTS_DISCLAIMER, LOCAL_FAQ } from "./knowledge.js";
import { validatePayload, classify, persistToSupabase, FORM_FIELDS } from "./intake.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj, null, 2);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.write(body);
  res.end();
}

function sendStatic(res, filePath) {
  return new Promise((resolve) => {
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("No encontrado");
        return resolve();
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
      res.end(data);
      resolve();
    });
  });
}

async function handleApiChat(req, res, rawBody) {
  let body = {};
  try { body = JSON.parse(rawBody || "{}"); } catch (_) { return sendJson(res, 400, { error: "Payload JSON inválido" }); }

  if (body.action === "intake") {
    const validation = validatePayload(body.data || {});
    if (!validation.valid) return sendJson(res, 400, { ok: false, action: "intake", errors: validation.errors });
    const classification = classify(body.data);
    const persisted = await persistToSupabase({ ...body.data, ...classification }, {
      SUPABASE_URL: process.env.SUPABASE_URL,
      SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
    });
    return sendJson(res, 200, {
      ok: true,
      action: "intake",
      message: persisted.created
        ? "Listo — registramos su caso. Un asesor legal lo contactará en breve."
        : "Recibido localmente (Supabase no configurado). Le pedimos confirmar por teléfono +506 6335-9593.",
      classification,
      persistence: persisted,
      disclaimer: SPECIALISTS_DISCLAIMER,
    });
  }

  const message = (body.message || "").trim();
  if (!message) return sendJson(res, 400, { error: "message requerido" });

  const fb = localAnswer(message);
  return sendJson(res, 200, {
    ok: true,
    action: "chat",
    answer: fb.answer,
    source: fb.matched ? "local-knowledge" : "local-fallback",
    llm_used: false,
    disclaimer: SPECIALISTS_DISCLAIMER,
    form: FORM_FIELDS,
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const pathname = url.pathname;

  if (pathname === "/api/chat") {
    if (req.method !== "POST") { res.writeHead(405); res.end("method not allowed"); return; }
    let raw = "";
    for await (const chunk of req) raw += chunk;
    return handleApiChat(req, res, raw);
  }

  if (pathname === "/api/health") {
    return sendJson(res, 200, { ok: true, service: "herramientas-bot", local: true, llm: Boolean(process.env.LLM_BASE_URL && process.env.LLM_API_KEY) });
  }

  let relPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.join(ROOT, "static", relPath);
  if (filePath.startsWith(path.join(ROOT, "static")) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return sendStatic(res, filePath);
  }
  // fallback to index.html
  return sendStatic(res, path.join(ROOT, "static", "index.html"));
});

server.listen(PORT, () => {
  console.log(`[herramientas-bot] local server running at http://localhost:${PORT}`);
});
