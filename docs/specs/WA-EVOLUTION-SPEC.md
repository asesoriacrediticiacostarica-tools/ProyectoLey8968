# WhatsApp / Evolution API — Architecture Spec (Asesoría Crediticia)

**Goal:** document the fresh WhatsApp bot for Asesoría Crediticia, own infra, own credentials, anti-ban rules, and the `[ITERATION_ID]` format. No credentials committed. No Fresas's infra reused. (See XRAY_INFORME_TECNICO.md for reference architecture — do NOT copy credentials.)

## Identity
- **Bot name:** `Asesoría Crediticia — Bot` (public persona).
- **Agent identity:** "Libre albedrío total" (per XRAY — same operational shape, new identity).
- **Persona:** non-lawyer, non-legal-firm persona; cites Ley 8968 and 4-year rule; never promises a credit "aprobado" guarantee.

## Format
- Every message carries an `[ITERATION_ID]` prefix (e.g., `[CR-LEG-20260101-0014#1]`).
- Every message logs: timestamp, channel, iteration_id, classification (ARCO / Derecho al Olvido / CIC / Paso a paso / Contacto).
- Memory brain (TSV): `timestamp|contexto|regla|impact_score` — regenerate graph on each tick.

## Anti-ban / anti-spam
- **Anti-ban rules:**
  - 1:1 real conversation (no bulk send).
  - Cooldown 24h per contact after each exchange (warm-up).
  - Warm-up 3-toque sequence: TOQUE 1 (introduce) → TOQUE 2 (question) → TOQUE 3 (case-id + ask for interest). WARM-UP TOKENS.
  - 8-20 messages per session per contact — not more.
  - Unsubscribe: instant bajas on `BAJA`/`STOP`/`PAUSA`; honor immediately.
  - Geography: CR AJ / HE / SJ (Costa Rica).
- **Limits:**
  - Brevo email: 300/día (ceiling).
  - WhatsApp: 40/day cap (user-set).
  - YouTube quota: 100/día.

## Crons
- Poller `*/20` — scan inbound messages every 20 min.
- Sequence `3-toques` `8am` — warm-up sequence.
- Correo queue `24/7` — outbound email polling/send.
- Receptor — inbound webhook endpoint.
- Evening digest — last-message + alerts.

## Webhook / QR flow
- `webhook.url` is **mandatory** — Evolution API must receive all incoming messages.
- QR flow: `GET /instance/connect/{i}` → QR code → user scans.
- Instance: `Asesoría Crediticia`.

## Credentials
- **DO NOT reuse Fresas's credentials** (different business).
- Fresca: inspect XRAY_INFORME_TECNICO.md for architecture only; never copy env values.
- Asesoría Crediticia: OWN Evolution API credentials + OWN WhatsApp number.
- Asesoría Crediticia: OWN Supabase project for `case_submissions` (existing, ref hqgptlipvgrpkumdkmqa).
- Asesoría Crediticia: OWN Vercel deployment.

## Workflow
1. Setup Evolution API → 2. Setup webhook → 3. Warm-up tests → 4. Single-iteration test → 5. Crons → 6. Smoke test.
