// Lógica de intake: validación, clasificación, persistencia Supabase (opcional).
// Si SUPABASE_URL/SUPABASE_ANON_KEY no están, el bot responde con el payload y un aviso — nunca inventa éxito.

export const FORM_FIELDS = [
  { key: "full_name", label: "Nombre completo", required: true, type: "text", placeholder: "Juan Pérez" },
  { key: "cedula", label: "Cédula", required: true, type: "text", placeholder: "1-2345-6789" },
  { key: "phone", label: "Teléfono / WhatsApp", required: true, type: "text", placeholder: "+506 6000-0000" },
  { key: "email", label: "Correo (opcional)", required: false, type: "email", placeholder: "correo@correo.com" },
  { key: "business_type", label: "Perfil", required: true, type: "select", options: ["asalariado", "independiente", "negocio"] },
  { key: "income_source", label: "Fuente de ingresos principal", required: true, type: "select", options: ["colilla_sueldo", "facturacion_servicios", "inversion", "otros"] },
  { key: "main_goal", label: "Objetivo principal", required: true, type: "select", options: ["limpieza_credito", "financiamiento_real", "ambos"] },
  { key: "notes", label: "Notas (opcional)", required: false, type: "textarea", placeholder: "Contexto del caso..." },
];

export function validatePayload(p) {
  const errors = [];
  if (!p || typeof p !== "object") return { valid: false, errors: ["payload inválido"] };
  if (!String(p.full_name || "").trim()) errors.push("Nombre completo requerido");
  if (!String(p.cedula || "").trim()) errors.push("Cédula requerida");
  if (!String(p.phone || "").trim()) errors.push("Teléfono requerido");
  if (p.email && p.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email.trim()))
    errors.push("Correo inválido");
  return { valid: errors.length === 0, errors };
}

export function classify(payload) {
  const goals = Array.isArray(payload.main_goal) ? payload.main_goal : [payload.main_goal];
  return {
    business_type: payload.business_type || "unknown",
    income_source: payload.income_source || "unknown",
    goal_category: payload.main_goal || "unknown",
    is_leading: goals.includes("limpieza_credito") || goals.includes("ambos"),
    is_credit: goals.includes("financiamiento_real") || goals.includes("ambos"),
  };
}

export async function persistToSupabase(record, env) {
  const url = env.SUPABASE_URL;
  const key = env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    return { created: false, reason: "supabase_env_missing", record };
  }
  const endpoint = `${url.replace(/\/$/, "")}/rest/v1/case_submissions`;
  const body = {
    full_name: record.full_name,
    cedula: record.cedula,
    phone: record.phone,
    email: record.email || null,
    business_type: record.business_type,
    income_source: record.income_source,
    main_goal: record.main_goal,
    notes: record.notes || null,
    status: "pending_review",
  };
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      return { created: false, reason: "supabase_error", status: res.status, details: text.slice(0, 500) };
    }
    const rows = await res.json();
    return { created: true, reason: "ok", row: Array.isArray(rows) ? rows[0] : rows };
  } catch (err) {
    return { created: false, reason: "fetch_failed", details: String(err && err.message ? err.message : err).slice(0, 500) };
  }
}
