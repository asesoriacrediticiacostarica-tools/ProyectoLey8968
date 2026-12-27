# KPIs — Por hora y por día

**Autoridad:** el supervisor usa estos KPIs para gobernar el ecosistema (WordPress, bot,
lead tracking). Los objetivos son orientativos. Roman puede ajustar los objetivos; el
supervisor NO puede cambiar los objetivos reales. Estos KPIs existen para **educar y
prometer resultados honestos** — si un KPI no se cumple, se escala a Roman.

---

## KPI por hora

| KPI | Cómo se calcula | Target/hora |
|---|---|---|
| `wp_posts_published_h` | qty de posts creados en estado `publish` en la última hora | ≥ 1 (objetivo) |
| `bot_interactions_h` | cantidad de llamadas a `/api/chat` (chat o intake) en la última hora | ≥ 2 |
| `bot_errors_h` | cantidad de llamadas que devolvían `error` o `ok:false` | ≤ 0 (objetivo 0) |
| `lead_intake_h` | qty de casos nuevos con `action:"intake"` y `valid:true` | ≥ 1 |
| `rag_fallback_h` | qty de respuestas del bot que caen en `local-fallback-after-llm-error` o `local-fallback+rag` | ≤ 30% de interacciones |

## KPI por día

| KPI | Target/día | Reglas |
|---|---|---|
| `wp_posts_published_d` | ≥ 5 (objetivo 7) | solo si el contenido es verificado legalmente |
| `wp_posts_ready_for_publish` | ≥ 10 (espera) | posts listos en `draft` que pueden pasar a publish |
| `new_cases_intake_d` | ≥ 5 | de los intake de Supabase (no duplicados) |
| `old_cases_repaired_d` | ≥ 3 | casos antiguos (>90 días sin contacto) que se re-contactan o marcan como cerrados |
| `leads_reaches_d` | ≥ 10 | teléfonos/emails contactados (siempre con consentimiento) |
| `conversations_handled_d` | ≥ 20 | interacciones chat en el bot |
| `total_emails_sent_d` | ≤ 500 | Gmail free (sin domingos/festivos) |
| `total_whatsapp_sent_d` | ≤ 300 | Brevo ceiling |
| `escalations_to_human_d` | < 5% de interacciones | los bots escalan a humano |
| `errors_total_d` | < 1% de llamadas | cero errores máximos |

## Qué pasa si un KPI cae

- KPI alcanzado → se reporta "ok" en `supervisor/violations.log` con timestamp.
- KPI no alcanzado por 2 ciclos consecutivos → se escala a Roman con una propuesta de
  mejora priorizada.
- KPI de error (`errors_total_d > 1%` o `bot_errors_h > 0`) → **bloqueo inmediato** del
  módulo responsable; se avisa a Roman; no se continúa con publicaciones hasta
  resolver.

## Métricas que NO se miden (y para qué)

- Usuarios o visitantes no autenticados — no se miden (privacidad/PII).
- Cuotas de facturación — no se publican en público.
- IDs personales de clientes — se reportan solo a Roman.
