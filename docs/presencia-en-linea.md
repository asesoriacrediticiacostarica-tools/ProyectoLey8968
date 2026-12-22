# Presencia en Línea — Asesoría Crediticia y Financiera Costa Rica

**Slogan principal:** "El Conocimiento es Poder"
**Creador:** Roman (Andrey Rojas Matamoros) — Costa Rica
**Fecha:** 2026-12-21
**CTA:** WhatsApp +506 6335-9593 (wa.me/50663359593) — consultoría de casos y donación voluntaria

---

## 1. Canales activos hoy

| Canal | Estado | Detalle |
|---|---|---|
| WordPress — SEO | ✅ Live | 29 posts publicados (ids 3 + 6–31), CTA WhatsApp +506 6335-9593 |
| Vercel — static site | ✅ Live | `bot/static/index.html` desplegado (READY) |
| Supabase — `case_submissions` | ✅ Live | Schema + intake vía `bot/api/chat.js` |
| GitHub — repo | 🔴 Bloqueado | Toggle OFF en Arena Connections. Requiere Roman: toggle ON + re-auth con scope `repo` |
| WhatsApp — Bot | 🟡 Espec (spec) | `docs/specs/WA-EVOLUTION-SPEC.md`. Requiere número + webhook + API key de Evolution API |
| Facebook/IG — brand | 🟡 Espec (spec) | `docs/specs/FACEBOOK-SETUP-SPEC.md`. Requiere credenciales y aprobación de Roman |
| Notion / Linear | 🟡 Pendiente de uso | No ejecutado aún; recomendado para calendario editorial y tasks |

---

## 2. Roadmap de presencia (priorizado)

### Fase 1 — SEO + Catálogo (esta semana)
- [x] 29 posts publicados en WordPress (categories: Ley 8968, Derecho al Olvido, CIC/SUGEF, Servicios y Contactos, Usura y Cobros).
- [ ] Lo que falta (~20 posts): incluir Ley 10658 garantías, Nexus.PJ en español, FAQs del usuario (CPA, Corretaje, Donaciones).
- [ ] Sitemap + google search console + robots.txt — pedir a Roman que confirme si tiene acceso a GSC.

### Fase 2 — Conversiones y Donaciones
- [ ] Página de "Donaciones" en Vercel (donación voluntaria para sostener la educación gratuita) — requiere Redes/Plataforma: DineroQR, Wise, Transferencia Bancaria, o Tarjeta. **Requiere confirmación de Roman.**
- [ ] Bot de WhatsApp (Evolution API) — para consuliar a quien llegue. Requiere número.
- [ ] Corretaje de préstamos — estrategia referida al portafolio de R16.

### Fase 3 — Presencia Social
- [ ] Facebook/IG — page + IG (posts: ley + CTA). Requiere credenciales. Ver `docs/specs/FACEBOOK-SETUP-SPEC.md`.
- [ ] Linear — registrar las tasks: (a) posts restantes, (b) specs, (c) WA, (d) Cron.
- [ ] Notion — calendario editorial + plan de donaciones.

### Fase 4 — Pagos + Embudo
- [ ] Landing "¿Le ayudó?" — con CTA a la asesoría.
- [ ] Captura de leads — opt-in "Contacto vía WhatsApp" (con consentimiento R10/R11).

---

## 3. Matriz de detección (Cerebro → portafolio)

El Cerebro cruza la consulta con tu negocio:

| Usuario pregunta por... | Bot educa gratis sobre... | Cerebro activa el CTA a... |
|---|---|---|
| Deudas viejas / cobros judiciales | Art. 984 C. Com. (4 años), interrupción, Ley 10658 | Revisión de caso + Supresión de datos (Ley 8968) una vez resuelto |
| Manchas en SUGEF / Equifax / TransUnion | Plazos de conservación (4 años) + ARCO | Gestión profesional de borrado de datos + auditoría de reporte crediticio |
| Necesita dinero / no le prestan / deuda alta | Tasas de usura (Ley 9859) + refundición | Corretaje de préstamos y tarjetas de crédito + CPA (Certificación de Ingresos) |
| Compra de casa, lote, carro o garantía | Requisitos bancarios + valoración de garantías | Peritajes, avalúos y CPA al mejor precio del mercado |
| Estudio de leyes / jurisprudencia | Artículos, votos de Sala Constitucional y razonamiento jurídico | Donación para sostener el motor de investigación gratuita |

---

## 4. Marketing copy — frases listas para WhatsApp y posts

- **Opción A (alivio rápido):**
  > "¿Deudas viejas, manchas en SUGEF o cobros abusivos? Consulta gratis al instante.
  > Soy el asistente virtual de Asesoría Crediticia y Financiera Costa Rica. Pregúntame sobre prescripción de deudas (Art. 984), eliminación de datos (Ley 8968), topes de usura y fallos de la Sala Constitucional.
  > Sin registro y 100% gratuito.
  > **Nota:** Brindo orientación informativa basada en la ley costarricense. Para llevar tu caso legal formalmente, contacta Andrey Matamoros: wa.me/50663359593
  > El Conocimiento es Poder."

- **Opción B (autoridad y precisión):**
  > "Tu guía legal inteligente sobre crédito y deudas en Costa Rica — Gratis y sin registro.
  > Consulta en segundos criterios de Nexus.PJ, reportes CIC/SUGEF, Ley de Usura (9859) y derechos ARCO (Ley 8968) con el asistente de Asesoría Crediticia y Financiera Costa Rica.
  > Educación legal abierta para defender tus derechos. Si requieres representación o trámite formal, agenda con Andrey Matamoros: wa.me/50663359593
  > El Conocimiento es Poder."

- **Opción C (educación / examen) — para estudiantes de Derecho:**
  > "Estudias Derecho en Costa Rica y necesitas preparar el Examen de Incorporación o el Grado? Ten tu rama de academia conectada.
  > Norma aplicable → Jurisprudencia → Análisis → Pregunta de comprobación.
  > 100% gratuito, sin registro, con la voz de tu guía legal local.
  > Dona para hacer crecer la rama de academia. El Conocimiento es Poder."

---

## 5. Donaciones — estrategia (R16)

**Por qué es importante:** sin dinero, el proyecto no funciona. La educación gratuita financia los servicios de pago → el motor.

**Canales de donación (a activar con Roman):**
- ✅ WhatsApp (+506 6335-9593) — "¿Necesitas ayuda? Doná gratis o contrá las asesorías."
- ⬜ DineroQR — Costa Rica (requiere QR de Roman)
- ⬜ Procesador de pagos (Stripe, PayPal, Wise) — Costa Rica: requiere empresa
- ⬜ Página de "Apoya el proyecto" — en Vercel con banner claro

**Promesa (R2 explícito):** la donación no se menciona como requisito para obtener el contenido educativo; el usuario siempre decide antes de pagar nada.

**No hagamos promesas sin verificar:** no se acepta donación para "alivio" garantizado.

---

## 6. Cerebro — 3 responsabilidades

1. **Auditoría post-chat:** al final de cada chat, clasificar el resultado, verificar cumplimiento de R1–R12, detectar fugas de conversión (intención comercial no ofreció el CTA).
2. **Radar tecnológico:** investigación periódica de GitHub repos + HF models (open-source, ligero, español), reporte ejecutivo antes de instalar.
3. **Bucle de retroalimentación:** anonimizar, extraer duda sin resolver + objeción que bloqueó conversión + qué optimizar. Guardar en feedback loop.

## 7. Qué necesito de Roman (para completar la presencia)

- [ ] **GitHub**: toggle ON + re-auth con scope `repo` (1 comando).
- [ ] **WhatsApp Number**: número + Evolution API webhook URL + API key.
- [ ] **Facebook/IG**: credenciales + aprobación para publicación inicial.
- [ ] **Donaciones**: ¿Cuál plataforma (DineroQR, Binance, transferencia)?
- [ ] **Leads autorizados (R11)**: Roman entregará la lista autorizada — sin ella NO contacto.
- [ ] **Cron supervisor**: dónde corre el runner (Vercel cron / cron-job).
