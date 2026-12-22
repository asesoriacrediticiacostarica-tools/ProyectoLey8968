# Herramientas — Asesoría Crediticia y Financiera Costa Rica

**Inventario de APIs gratuitas de Costa Rica + Bot Especialista en Leyes**

Proyecto: [Asesoría Crediticia y Financiera Costa Rica](https://sites.google.com/site/asesoriacrediticiacostarica) — Andrey Rojas Matamoros · +506 6335-9593 · consultorcomercialcr@gmail.com

> Nota de creación: este repositorio vive en la cuenta de GitHub de la asesoría.

> ⚠️ Repo nuevo "herramientas": **no pudo crearse automáticamente** — el PAT de GitHub
> (`gh`) que autenticamos no tiene permiso `createRepository` (ver `docs/free-apis-inventory.md`
> y issue de acceso). Mientras el PAT no se reconecte con ese permiso, todo el contenido
> vive en este repositorio. **Acción pendiente: re-autenticar GitHub con `repo` scope y
> luego ejecutar `gh repo create herramientas --public --source . --push`.**

## Qué hay aquí

| Ruta | Contenido |
| --- | --- |
| `bot/` | **Bot Especialista en Leyes** — app estática + función de chat con LLM gratuito y formulario de casos (Supabase). Despliegue en Vercel. |
| `docs/free-apis-inventory.md` | Inventario de APIs y datos abiertos de Costa Rica: LeyReal, SUGEF, CIC, Poder Judicial, SINALEVI, Registro Nacional, CCSS, BCCR, MEIC/IGEFi, Prodhab. |
| `docs/ley-8968-resumen.md` | Resumen práctico de la Ley N° 8968 (datos personales) — derechos ARCO, Prodhab, sanciones. |
| `docs/faq-y-tramites.md` | Trámites step-by-step y ejemplos de casos con citas de ley, para que ciudadanos sin abogado puedan defenderse. |
| `business-plan/business-plan.md` | Plan de negocio: oferta dual, precios, funnel, KPIs, riesgos y hoja de ruta. |
| `docs/ley-8968-resumen.md` | Mapa de artículos de la Ley 8968 — lo cita el bot. |
| `docs/faq-y-tramites.md` | FAQ y pasos step-by-step con citas de ley. |
| `docs/free-apis-inventory.md` | Inventario completo de APIs gratuitas y semi-profesionales de Costa Rica. |
| `docs/supabase-migration.sql` | Mirror del migration de Supabase (`case_submissions`, RLS). |


## Bot Especialista en Leyes (bot/)

**Qué hace:** responde preguntas sobre leyes y trámites de Costa Rica, con citas.
**Cómo funciona:**

1. Carga el conocimiento local embebido (ley 8968, Art. 984 Código de Comercio —
   4 años, Voto 2005-8895, CIC/SUGEF, Prodhab, trámites step-by-step, Nexus.PJ) +
   un módulo RAG (TF-IDF + BM25 sobre laws/*.md).
2. Llama a un LLM gratuito (OpenRouter / Groq / Nvidia NIM) vía API compatible con OpenAI,
   con un prompt de grounding que obliga a citar fuentes y a no inventar salidas.
3. Si no hay key configurada, responde desde la base de conocimiento local (modo sin-LLM).
4. El formulario de casos envía electrónicamente al backend (Supabase) para seguimiento por WhatsApp/email.

**Configuración rápida:**

- Variables de entorno (Vercel, ya configuradas en `herramientas-bot`):
  - `SUPABASE_URL` → `https://hqgptlipvgrpkumdkmqa.supabase.co`
  - `SUPABASE_ANON_KEY` → publishable anon key (tabla con RLS `anon insert-only`)
  - `LLM_BASE_URL` / `LLM_API_KEY` / `LLM_MODEL` → opcionales; si falta el LLM, el bot usa el modo local.
  - Opcional: `OPENAI_API_KEY` / `GROQ_API_KEY` (no usados por default; queda como fallback manual).

## Bot en vivo

- Vercel: proyecto `herramientas-bot` (Hobby, team `alianzasestrategicascr-8052`).
- Supabase: proyecto `herramientas-bot` ref `hqgptlipvgrpkumdkmqa` (org `ulbpjtfmmdzdntldpnfm`).
- Tabla `public.case_submissions` — RLS activo, `anon insert-only` (lectura solo con `service_role`).
- Local: `cd bot && npm run dev` (Express-free, node) o `node server.js`.

## Despliegue

1. `git push origin arena/1dc250ca-proyectoley8968` (branch activa).
2. Vercel project `herramientas-bot` → root_directory `bot` → GitHub repo `asesoriacrediticiacostarica-tools/ProyectoLey8968`.
3. Variables de entorno ya en Vercel (ver encima).
4. El front sirve en `https://herramientas-bot.vercel.app`.

## Leyes y fuentes (resumen)

- **Ley N° 8968** (Protección de datos personales): acceso, rectificación, supresión (ARCO), Prodhab (art. 15-34), 5 días hábiles de respuesta, 5-20 salarios base de multas por faltas graves.
- **Art. 984 Código de Comercio**: prescripción ordinaria de 4 años.
- **Voto 2005-8895 (Sala IV, 5-jul-2005)**: plazo razonable de información crediticia = 4 años. Ratificado por Voto 16036-2006, Sentencia 07937 (17-jun-2011), Sentencia 14775 (18-sep-2009).
- **Decreto 37554 (Art. 11)**: 10 años máximo de conservación de datos que afecten al titular.
- **Sistema financiero nacional**: SUGEF (regulación 7-06, Reporte CIC), CIC.
- **Ley de Cobro Judicial**: levantamiento de embargos y archivo de CJ.
