// Base de conocimiento local del Bot Especialista en Leyes — Asesoría Crediticia y Financiera Costa Rica
// Solo datos verificables en fuentes oficiales. NUNCA inventar cifras o citas.
// Si la pregunta excede la base, el bot responde "no puedo verificar" y remite a fuente oficial.

export const SPECIALISTS_DISCLAIMER =
  "Soy un bot asistente de Asesoría Crediticia y Financiera Costa Rica. No doy asesoría legal formal; esto no reemplaza a un abogado. Si necesita asesoría legal formal, contacte a Andrey Rojas Matamoros (+506 6335-9593 o consultorcomercialcr@gmail.com).";

export const LAW_8968_SUMMARY = [
  "Ley N° 8968 (Protección de la Persona frente al Tratamiento de sus Datos Personales, 7/7/2011). Rige desde su publicación.",
  "Derechos ARCO (art. 7): ACCESO gratuito (5 días hábiles), RECTIFICACIÓN, CANCELACIÓN, SUPRESIÓN.",
  "Art. 6: los datos no deben conservarse más de 10 años si afectan al titular; deben eliminarse si dejaron de ser pertinentes.",
  "Art. 5: consentimiento informado revocable; 8 puntos obligatorios a informar.",
  "Art. 9: datos de comportamiento crediticio son restringidos — solo se pueden usar con fines públicos o consentimiento expreso.",
  "Art. 14: transferencia solo con consentimiento expreso válido.",
  "Art. 21: toda base con fines de distribución/difusión/comercialización debe inscribirse ante Prodhab (canon $200/año).",
  "Art. 24: cualquier persona con derecho subjetivo o interés legítimo puede denunciar ante Prodhab.",
  "Art. 25/26: 3 días hábiles para pronunciarse; acto final a más tardar 1 mes; omisión = hechos ciertos; reconsideración en 8 días.",
  "Art. 28-31: sanciones leves ≤5 salarios base; graves 5-20; gravísimas 15-30 + suspensión 1-6 meses.",
  "Art. 30: faltas graves incluyen NEGAR EL ACCESO o la RECTIFICACIÓN/SUPRESIÓN.",
].join(" ");

export const CODIGO_COMERCIO_468 = [
  "Art. 468 del Código de Comercio: Derecho al Olvido. Toda mancha negativa (deuda, reporte negativo) CADUCA A LOS 4 AÑOS desde su fecha de vencimiento o de cierre de la relación.",
  "Después de 4 años, la información carece de efectos legales; debe eliminarse del reporte crediticio.",
].join(" ");

export const VOTO_2011_011663 = [
  "Voto 2011-011663 Sala IV (Suprema Corte de Justicia): prohibición del castigo financiero perpetuo.",
  "Una persona no puede quedar condenada permanentemente por un hecho o una deuda económica.",
].join(" ");

export const CIC_SUGEF_SUMMARY = [
  "SUGEF (Superintendencia General de Entidades Financieras): regula el Sistema Financiero Nacional.",
  "CIC (Centro de Información Crediticia): 3 tipos de reporte — dominio público, entidades con autorización, deudor.",
  "Correcciones: la entidad reportante debe corregir en 10 días hábiles tras detectar el error (art. 10-17, Reglamento 7-06).",
  "Consulta presencial gratis: SUGEF, 8:30-16:30, con cédula.",
  "CIC digital: requiere firma digital (₡35k-54k, ~5% del trámite).",
].join(" ");

export const USURA_H2_2026 = [
  "Límites de usura H2-2026 (MEIC/BCCR): colones regular 36.48% · colones micro 51.51% · dólares regular 30.11% · dólares micro 42.65% · otras monedas 7.27%.",
].join(" ");

export const PRODHAB_SUMMARY = [
  "Prodhab (Procuraduría de Protección de Datos y Hábitos): órgano de desconcentración máxima adscrito a MJ y P.",
  "Inscripción obligatoria (Ley 8968 art. 21) para bases de datos con fines distribución/difusión/comercialización (canon $200/año).",
  "Denuncias: cualquier persona con derecho subjetivo o interés legítimo (art. 24).",
  "Trámite: 3 días hábiles para pronunciarse; acto final a más tardar 1 mes; reconsideración 8 días.",
].join(" ");

export const LOCAL_FAQ = [
  {
    keywords: ["8968", "ley 8968", "ley", "proteccion", "datos personales", "arcos"],
    answer: LAW_8968_SUMMARY,
  },
  {
    keywords: ["olvido", "derecho al olvido", "468", "caducidad", "4 años", "mancha negativa"],
    answer: CODIGO_COMERCIO_468,
  },
  {
    keywords: ["2011", "0663", "voto", "sala iv", "penalizacion", "castigo", "deuda"],
    answer: VOTO_2011_011663,
  },
  {
    keywords: ["cic", "sugef", "reporte", "credito", "crediticia", "entidades", "informacion crediticia"],
    answer: CIC_SUGEF_SUMMARY,
  },
  {
    keywords: ["usura", "tasa", "maxima", "colones", "dolares", "porcentaje"],
    answer: USURA_H2_2026,
  },
  {
    keywords: ["prodhab", "procuraduria", "denuncia", "inscripcion", "base de datos", "registro"],
    answer: PRODHAB_SUMMARY,
  },
  {
    keywords: ["diagnostico", "captura", "servicio", "cuanto", "precio", "costo", "paquete"],
    answer:
      "Paquete Integral: ₡250,000. Diagnóstico inicial: ₡10,000. Financiamiento interés 15% (opcional). CPA incluido. Asesoría No cobra comisión de éxito; no préstamos de dinero; contrato escrito firmado por ambas partes.",
  },
  {
    keywords: ["contacto", "telefono", "whatsapp", "correo", "email", "asesoria"],
    answer:
      "Asesoría Crediticia y Financiera Costa Rica — Andrey Rojas Matamoros. WhatsApp/Tel +506 6335-9593. Correo: consultorcomercialcr@gmail.com. Web: sites.google.com/site/asesoriacrediticiacostarica.",
  },
  {
    keywords: ["sugef", "cic", "sugef cic", "sugefreporte"],
    answer:
      "Para pedir el Reporte CIC: (1) presencial SUGEF 8:30-16:30 con cédula (gratis), (2) reporte digital con firma digital (₡35k-54k, ~5%). La asesoría no recibe reportes CIC ni los almacena — el cliente debe obtener su propio reporte.",
  },
  {
    keywords: ["embarago", "embargos", "levantamiento", "cobro judicial", "cj"],
    answer:
      "Ley de Cobro Judicial: levantamiento de embargos. Proceso legal ejecutable según documentación del cliente. El bot solo explica el proceso; no administra abogados.",
  },
  {
    keywords: ["faq", "paso a paso", "como", "tramites", "proceso"],
    answer:
      "Pasos: (1) Filtro de viabilidad (asalariados con colilla / independientes con facturación). (2) Diagnóstico (₡10,000) — análisis Ley 8968 + Derecho al Olvido. (3) Ejecución (₡250,000) — cartas Ley 8968, CPA, acompañamiento hasta firma. En 22 días el cliente lleva las llaves.",
  },
];

export function localAnswer(question) {
  const q = String(question || "").toLowerCase();
  if (!q.trim()) {
    return {
      answer: SPECIALISTS_DISCLAIMER + " ¿Sobre qué tema legal o trámite desea información?",
      source: "local-fallback",
      matched: false,
    };
  }
  let best = null;
  let bestScore = 0;
  for (const item of LOCAL_FAQ) {
    let score = 0;
    for (const kw of item.keywords) {
      if (q.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  if (best && bestScore >= 2) {
    return {
      answer: best.answer + "\n\n— Fuente: " + best.keywords[0] + ". " + SPECIALISTS_DISCLAIMER,
      source: "local-knowledge",
      matched: true,
    };
  }
  return {
    answer:
      "No tengo suficiente confianza para responder eso sin consultar fuente oficial. Puedo ayudar con: Ley 8968 (ARCO, Prodhab), Código de Comercio art. 468 (Derecho al Olvido), Voto 2011-011663 (Sala IV), CIC/SUGEF, usura H2-2026. Para trámites legales formales, contacte a un abogado o a la asesoría.\n\n" +
      SPECIALISTS_DISCLAIMER,
    source: "local-fallback",
    matched: false,
  };
}
