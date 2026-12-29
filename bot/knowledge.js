// Base de conocimiento local del Bot Especialista en Leyes — Asesoría Crediticia y Financiera Costa Rica
// Solo datos verificables en fuentes oficiales. NUNCA inventar cifras o citas.
// Si la pregunta excede la base, el bot responde "no puedo verificar" y remite a fuente oficial.

export const SPECIALISTS_DISCLAIMER =
  "Soy un bot asistente de Asesoría Crediticia y Financiera Costa Rica — servicio de asesoría legal y crediticia. Si necesita asesoría legal, contacte a Andrey Rojas Matamoros (+506 6335-9593 o asesoriacrediticiacr@gmail.com).";

export const LAW_8968_SUMMARY = [
  "Ley N° 8968 (Protección de la Persona frente al Tratamiento de sus Datos Personales, 7/7/2011). Rige desde su publicación. Es la ley que regula la recolección, uso y cesión de datos personales.",
  "Art. 5: consentimiento informado revocable. 8 advertencias obligatorias (existencia de la base, finalidades, destinatarios, carácter obligatorio/facultativo, tratamiento, consecuencias de negativa, posibilidad de ejercer derechos ARCO, identidad y dirección del responsable).",
  "Art. 6: veracidad y exactitud. Datos que afecten al titular no deben conservarse más de 10 años desde la fecha de ocurrencia de los hechos registrados (Decreto 37554 Art. 11). En caso de conservación más allá del plazo → deben desasociarse de su titular.",
  "Art. 7 — Derechos ARCO (acceso, rectificación, cancelación/supresión, consentimiento de cesión). Respuesta GRATUITA y en 5 días hábiles.",
  "Art. 9 (datos de comportamiento crediticio): solo se pueden usar con fines públicos o consentimiento expreso.",
  "Art. 14: transferencia solo con consentimiento expreso válido.",
  "Art. 21: toda base con fines de distribución/difusión/comercialización debe inscribirse ante Prodhab (canon $200/año).",
  "Art. 24: cualquier persona con derecho subjetivo o interés legítimo puede denunciar ante Prodhab.",
  "Art. 25/26: 3 días hábiles para pronunciarse; acto final a más tardar 1 mes; reconsideración en 8 días.",
  "Art. 28-31: sanciones leves ≤5 salarios base; graves 5-20; gravísimas 15-30 + suspensión 1-6 meses.",
].join(" ");

export const CODIGO_COMERCIO_984 = [
  "Art. 984 del Código de Comercio: prescripción ordinaria de 4 AÑOS.",
  "Sala Constitucional (Sala IV) ha aplicado este plazo para determinar que la información crediticia negativa carece de efectos legales tras 4 AÑOS contados desde el vencimiento/cancelación/incobrabilidad del crédito.",
  "Voto 2005-8895 (5-jul-2005): plazo razonable para la vida de la información crediticia → 4 años, por aplicación analógica de la prescripción mercantil.",
  "Sentencia 16036-2006: dos situaciones — (a) cantidad declarada incobrable, (b) cantidad cancelada dentro de un proceso cobratorio.",
  "Sentencia 07937 (17-jun-2011): plazo 4 AÑOS basado en el art. 984 Código de Comercio; el plazo se cuenta desde la fecha de incobrabilidad o la cancelación efectiva.",
  "Sentencia 14775 (18-sep-2009): ratifica el derecho al olvido crediticio.",
  "Sentencia 11125 / 2011-011663 (19-ago-2011): usan el 4 años criterio.",
].join(" ");

export const VOTO_2005_8895 = [
  "Sala Constitucional, Voto 2005-8895 (5-jul-2005): plazo razonable de la información crediticia → 4 años, por aplicación analógica de la prescripción mercantil (art. 984 Código de Comercio).",
  "Está fundamentado en el principio de autodeterminación informativa.",
].join(" ");

export const DICTAMEN_2011_011663 = [
  "Atención: Voto 2011-011663 es UN DICTAMEN de hábeas corpus (Sala IV, 19-ago-2011) y NO es la fuente de derecho al olvido crediticio. NO citar como tal.",
  "La fuente correcta del derecho al olvido crediticio es: Voto 2005-8895 + Voto 16036-2006 + Voto 07937/14775/11125 (Sala IV) + Art. 984 Código de Comercio (4 años).",
].join(" ");

export const CIC_SUGEF_SUMMARY = [
  "SUGEF (Superintendencia General de Entidades Financieras): regula el Sistema Financiero Nacional.",
  "CIC (Centro de Información Crediticia): tiga tipos de reporte — público, entidades autorizadas, deudor.",
  "Correcciones: la entidad reportante debe corregir en 10 días hábiles tras detectar el error (art. 10-17, Reglamento 7-06).",
  "Consulta presencial gratis: SUGEF, 8:30-16:30, con cédula.",
  "CIC digital: requiere firma digital (₡35k-54k, ~5% del trámite).",
].join(" ");

export const USURA_H2_2026 = [
  "Límites de usura H2-2026 (MEIC/BCCR): colones regular 36.48% · colones micro 51.51% · dólares regular 30.11% · dólares micro 42.65% · otras monedas 7.27%.",
].join(" ");

export const PRODHAB_SUMMARY = [
  "Prodhab (Procuraduría de Protección de Datos y Derechos Humanos): órgano descentralizado especializado adscrito al Ministerio de Justicia.",
  "Inscripción obligatoria (Ley 8968 art. 21) para bases de datos con fines distribución/difusión/comercialización (canon $200/año).",
  "Denuncias: cualquier persona con derecho subjetivo o interés legítimo (art. 24).",
  "Trámite: 3 días hábiles para pronunciarse; acto final a más tardar 1 mes; reconsideración 8 días.",
].join(" ");

export const NEXUS_PJ = [
  "Nexus.PJ — Buscador Judicial (Poder Judicial de Costa Rica): herramienta gratuita, sin registro requerido, para búsquedas de jurisprudencia y sentencias.",
  "Encontrado en: nexuspj.poder-judicial.go.cr y www.poder-judicial.go.cr → Otros Servicios.",
  "Permite búsqueda libre + avanzada; sentencias de las Salas de la Corte; sentencias disciplinarias; boletines administrativos de la Secretaría de la Corte.",
  "Registrador: opcional con correo electrónico para favoritos y selección para archivo a cesta de selección.",
  "Para asesoría crediticia: buscar sentencias de Sala Constitucional sobre derecho al olvido crediticio (2005-8895, 16036-2006, 07937, 14775, 11125).",
].join(" ");

export const FREE_APIS_CR = [
  "Costa Rica ofrece APIs públicas libres para desarrolladores. Catálogo (fuente oficial): datosabiertos.gob.go.cr — 53 bases de datos nacionales.",
  "Nexus.PJ — buscador judicial de sentencias y resoluciones judiciales del Poder Judicial (sin clave de API; acceso libre).",
  "datosabiertos.gob.go.cr — portal nacional (CC BY 4.0, CC0, datos sin costo): indicadores demográficos, economía, salud, energía, educación, agricultura, obras públicas, telecomunicaciones, catastro, cargas ambientales, gobiernos locales.",
  "datosabiertospj.poder-judicial.go.cr — nuevo portal CKAN del PJ reemplazando ckanpj.azurewebsites.net (degradado desde 2026).",
  "OCDS (Open Contracting Data Standard): datos de contratación pública — 34,739 partes, 11,991 licitaciones, 2018-2026. Descarga JSON/Excel/CSV por año.",
  "Junar API (api.datosabiertos.presidencia.go.cr): API de datosabiertos.presidencia.go.cr con clave de API — datasets seleccionados via R package junr.",
  "OCP Data Registry: publicación de estándares CC BY 4.0 de OCDS en Costa Rica — 34,739 partes registradas.",
].join(" ");

export const LOCAL_FAQ = [
  {
    keywords: ["8968", "ley 8968", "ley", "proteccion", "datos personales", "arcos", "autodeterminacion"],
    answer: LAW_8968_SUMMARY,
  },
  {
    keywords: ["olvido", "derecho al olvido", "984", "caducidad", "4 años", "mancha negativa", "plazo"],
    answer: CODIGO_COMERCIO_984,
  },
  {
    keywords: ["8895", "2005", "sala constitucional", "derecho al olvido", "sala iv"],
    answer: VOTO_2005_8895,
  },
  {
    keywords: ["011663", "111663", "voto 2011", "sala iv", "habbeas corpus", "habeas", "denuncia"],
    answer: DICTAMEN_2011_011663,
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
    keywords: ["nexus", "pj", "poder judicial", "buscador", "sentencia", "jurisprudencia"],
    answer: NEXUS_PJ,
  },
  {
    keywords: ["datos abiertos", "open data", "api", "datos poder", "cr", "costa rica", "ocds", "junar"],
    answer: FREE_APIS_CR,
  },
  {
    keywords: ["diagnostico", "captura", "servicio", "cuanto", "precio", "costo", "paquete", "aviso"],
    answer:
      "Paquete Integral: ₡100,000. Diagnóstico inicial: ₡50,000. Acompañamiento avanzado: ₡150,000 — todos los paquetes de más de ₡100,000 los procesamos financieramente. CPA incluido. Asesoría No cobra comisión de éxito; no préstamos de dinero; contrato escrito firmado por ambas partes.",
  },
  {
    keywords: ["contacto", "telefono", "whatsapp", "correo", "email", "asesoria"],
    answer:
      "Asesoría Crediticia y Financiera Costa Rica — Andrey Rojas Matamoros. WhatsApp/Tel +506 6335-9593. Correo: asesoriacrediticiacr@gmail.com. Web: asesoriacrediticiacostarica.wordpress.com.",
  },
  {
    keywords: ["sugef", "cic", "reporte", "sugef cic"],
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
      "Pasos: (1) Filtro de viabilidad (asalariados con colilla / independientes con facturación). (2) Diagnóstico (₡50,000) — análisis Ley 8968 + Derecho al Olvido. (3) Ejecución (₡100,000) — cartas Ley 8968, CPA, acompañamiento hasta firma. (4) Acompañamiento avanzado (₡150,000) — procesamos financieramente.",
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
      "No tengo suficiente confianza para responder eso sin consultar fuente oficial. Puedo ayudar con: Ley 8968 (ARCO, Prodhab), Art. 984 Código de Comercio (Derecho al Olvido), Sala Constitucional Voto 2005-8895 y sentencias 16036-2006/07937/14775, CIC/SUGEF, usura H2-2026, Nexus.PJ y datos abiertos nacionales. Para trámites legales formales, contacte a un abogado o a la asesoría.\n\n" +
      SPECIALISTS_DISCLAIMER,
    source: "local-fallback",
    matched: false,
  };
}
