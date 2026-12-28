# Inventario de APIs gratuitas de Costa Rica — Asesoría Crediticia y Financiera Costa Rica

Inventario operativo para el Bot Especialista en Leyes, el CRM y los dashboards.
**Leyenda:** ✅ gratuito sin clave · 🟡 gratuito con registro/aprobación · 🟠 pago mínimo/pendiente · ❌ no disponible públicamente.

> Advertencia: verificación en vivo se realiza vía LeyReal `status?number=N` (Free, sin key). El resto de datos debe consultarse directamente en fuente oficial; los endpoints de pago no se usan.

---

## 1. LeyReal API v1 (leyreal.dev) — **única API REST pública gratis**

Base: `https://leyreal.dev/api/v1`
- ✅ `GET /api/v1/norms/status?number=N` (sin key): devuelve el estado vivo de la norma (vigente, derogada, suspendida…). **Útil para el bot: validar que Ley 8968 sigue vigente.**
- 🟠 Pago: búsqueda por número, tema, detalle. PRO $20/mes (20k llamadas), PRO+ $49/mes (75k). Términos de servicio en `leyreal.dev`.

**Uso en el bot:** una llamada `?number=8968` al inicio de cualquier conversación legal. Si la respuesta dice "vigente", el bot puede citar el artículo. Si dice derogada/suspensible, el bot lo declara y reenvía a fuente oficial.

---

## 2. SUGEF — Reportes Sitio Web API v1.2 (www.sugef.fi.cr)

Base: `https://www.sugef.fi.cr/Bccr.Sugef.Reportes_SitioWeb.API/`
- ✅ Gratis (sin key en docs):
  - `/ListarCatalogoCuentasContables`
  - `/ListarEntidades`
  - `/ReporteEncajeMinimo`
  - `/ReporteInformacionCrediticia` (post-enero-2024 y hasta dic-2023)
  - `/ReporteFinancieroContable`
- Datos: reporte de encaje mínimo, catálogos de cuentas contables, información crediticia.

**Uso en bot:** el bot redacta cartas de apersonamiento/rectificación ante la entidad de reporte. La consulta individual del CIC (reporte de deudor) requiere identificación y firma digital del interesado; la asesoría NO recibe reportes CIC ni los almacena — solo pide al cliente que obtenga su propio reporte.

---

## 3. CIC — Centro de Información Crediticia (SUGEF / Reglamento 7-06, rev.10 eff. 2024-01-01)

- ✅ Gratuito presencial: oficina SUGEF, 8:30–16:30, con cédula.
- 🟡 Empresarial/digital: requiere firma digital (₡35k–54k, ~5% del trámite).
- Tipos de reporte: (a) dominio público, (b) entidad con autorización, (c) deudor.
- Correcciones: la entidad reportante debe corregir en **10 días hábiles** tras detectar error; SUGEF decide en 10 días hábiles tras la queja.

**Uso en bot:** guía step-by-step para pedir el reporte al deudor o entidad. El bot NO solicita reportes en nombre de clientes (dato sensible, requiere autorización expresa, ver Ley 8968).

---

## 4. Poder Judicial — Portal de Datos Abiertos (datosabiertospj.poder-judicial.go.cr)

- 🟠 Estado: portal **degradado** (503) desde mayo 2026; problema de issue #1304 (open-contracting). Azure Blob contiene datos 2016–2020 (archivos JSON completos) pero 2021+ 404.
- ⚠️ El bot NO debe citar estadísticas de PJ sin verificación; el default es remitir al portal oficial o a LeyReal.

---

## 5. SINALEVI / SCIJ — Consulta de Jurisprudencia (pgr.go.cr / pgrweb.go.cr)

- 🟡 Gratuita (web UI): búsqueda por materia, norma, número, fecha. Sin JSON API documentada públicamente.
- ⚠️ NO usar como fuente programática en el bot; solo como enlace a la consulta manual.

---

## 6. Otros SNR / datos públicos

| Fuente | Estado | Uso |
| --- | --- | --- |
| BCCR — Comparador de Productos Crediticios | Web pública | Benchmarking de tasas |
| BCCR — TBP / TED / tasas activas | Web + microdatos | Vigilar márgenes |
| MEIC — TITA H2-2026 (colones regular 36.48%, micro 51.51%; dólares regular 30.11%, micro 42.65%; otras monedas 7.27%) | Web pública | Umbrales de usura para el bot |
| Registro Nacional — RNP Digital | Web pública | Verificación de identidad |
| CCSS | Web pública | Datos de cotización |
| MEIC/IGEFi | Web pública | Estadísticas de crédito |
| Prodhab (Procuraduría de Protección de Datos y Hábitos) | Web pública | Saneamiento de bases de datos; inscripción requerido (art. 21 Ley 8968, canon $200/año) |

---

## 7. LLMs gratuitos para el bot

| Proveedor | Free tier | Endpoint | Notas |
| --- | --- | --- | --- |
| **OpenRouter** | Sí, varios modelos `:free` | `https://openrouter.ai/api/v1/chat/completions` | Requiere key en openrouter.ai (gratis). Es la opción default recomendada. |
| **Groq** | Sí, 600k tokens/día, alta velocidad | `https://api.groq.com/openai/v1/chat/completions` | Requiere key Groq (gratis). Bueno para latencia baja. |
| **Nvidia NIM** (build.nvidia.com) | Sí, catálogo abierto | `https://integrate.api.nvidia.com/v1/chat/completions` | Requiere key NIM (gratis). Bueno para modelos grandes. |
| **Google AI Studio** (Gemini) | Sí, 15 RPM, 1M tokens/día | `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions` | Requiere key (gratis). |

**Reglas:**
1. La key NUNCA se commitea. Se pone en `LLM_API_KEY` vía variables de entorno de Vercel o Supabase.
2. El bot siempre cae al modo LOCAL si la llamada falla o la key no está configurada.
3. El prompt tiene un bloque ANTI-INVENCIÓN y cita explícitas.

---

## 8. Agentes de seguimiento y persistencia

| Servicio | Free tier | Uso en el proyecto |
| --- | --- | --- |
| Supabase (Postgres + Edge Functions) | Free (500 MB, 2 proyectos) | Tabla `case_submissions` para el formulario de casos |
| Vercel (hosting) | Free (100 GB/mes, 5 min de build) | Hosting del bot estático + funciones /api |
| GitHub | Free (public repos, 500 MB de LFS) | Repo `herramientas` — código, prompts, legals |

---

## 9. Costos a vigilar (existencial para la asesoría)

- CIC presencial: gratis (presencial).
- CIC digital/firma digital: ₡35k–54k por trámite (≈5%).
- LeyReal: solo endpoint de estado gratis (20k+ llamadas: $20/mes).
- Vercel free: suficiente para el bot (< 100 GB/mes de tráfico).
- Supabase free: 500 MB. Aceptable para formulario de casos.

---

## 10. Lo que NO está disponible gratis hoy

- ❌ Consulta automática de reportes CIC individual (requiere firma digital y autorización expresa — Ley 8968 arts. 5 y 14).
- ❌ Estadísticas taxativas Poder Judicial JSON 2021+ (portal degradado).
- ❌ Consulta de bases de datos de Prodhab (portal administrativo, sin API).
- ❌ Consulta de registros públicos SINALEVI por API (solo web).
- ❌ Archivo inmutable de sentencias Sala IV histórico (Portal de Datos Abiertos, 503).

## 11. Fuente de truth para legal

- **LeyReal** — estado vigente de la ley.
- **Texto oficial** Ley 8968 — Cortes (Tribunal Supremo de Elección) — pgr.go.cr.
- **CIC/SUGEF** — información crediticia.
- **Sala IV / SINALEVI** — jurisprudencia.

El bot no alucina: si no puede citar, dice "no puedo confirmarlo".
