# Fine-tuning — Experiment Design (parallel with RAG)

**Goal:** measure whether fine-tuning a small open model beats the zero-dependency RAG baseline (TF-IDF + BM25 + RRF) on the same Asesoría Crediticia Costa Rica knowledge corpus.

**Status:** design only. No GPU training spend, no model files committed. User has not provisioned GPU/dataset to train on.

## Baseline (RAG, already deployed)
- Stack: zero-dep TF-IDF + BM25 + RRF.
- Source: `laws/*.md` (Ley 8968, derecho al olvido crediticio, Nexus.PJ, CIC/SUGEF, servicios).
- Strengths: ground-truth citations, Spanish tokenization with stopwords, transparent scores.
- Weakness: vocabulary mismatch; misses semantic nuance; no generative fluency.

## Parallel experiment (fine-tune) — design
- **Dataset:**
  - ~300-500 instruction pairs (question → grounded answer from laws/*.md).
  - Format: `{instruction, input, output}` (alpaca-style).
  - Sources: verified laws, Blueprint, Guiones, Manual, XRAY Informe.
  - DO NOT fine-tune on: unverified drafts, 4,000-client data, anything not user-confirmed.
- **Model:** open, small, LoRA-friendly — e.g., `Qwen2.5-1.5B-Instruct`, `Llama-3.2-1B`, or `Mistral-7B-Instruct` (if compute allows).
- **Method:** QLoRA (4-bit NF4 base, bf16 adapter) — no GPU needed on cloud Colab.
- **Eval harness:** hold-out 10% of dataset; compare per-question answer correctness vs RAG baseline (judge by a reference LLM: is answer grounded? does it cite a source? does it hedge?).
- **Cost target:** $0 — free Colab (no GPU charge), no paid API calls.

## Metrics (compared head-to-head)
| Metric | RAG | Fine-tune |
| --- | --- | --- |
| Groundedness (%) | measure | measure |
| Citation accuracy | measure | measure |
| Hallucinations (count) | measure | measure |
| Pro-LLM quality (1-5) | measure | measure |
| Response time | measure | measure |

## When this is ready to execute
- The 4,000-client DB is in hand (user said "Yo te la dare en su momento cuando estenos listo") → real data → real fine-tune.
- Otherwise: this document is the spec. User approves the dataset size + model choice.
- DO NOT fine-tune on fabricated case data.

## Honest limitation
Fine-tuning on a 300-500 pair corpus will NOT produce a lawyer. It will produce a safer chatbot for LEY 8968/derecho al olvido Q&A. For real legal advice, a human must sign off.
