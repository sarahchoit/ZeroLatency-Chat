# Astral Ledger

Astral Ledger is a personal *ZeroLatency-Chat* inspired journal that captures asynchronous bursts of thought, quick prompts, and status updates without waiting on collaborators. It is modeled as a solo developer's creative flow toolstack.

## Highlights

- lightweight CLI to capture micro-logs about experiments, readings, or sketches
- a flexible prompt library to nudge future iteration ideas
- chronological ledger export so each writing session can be reviewed later
- small helper scripts that simulate a dev trying to keep momentum on spare evenings

## Development Sketch

1. Capture a short write-up with `ledger log "note"`.
2. Review `ledger timeline` to see a reversed stream of entries with tags.
3. Export collections with `ledger export --today` for quick sharing.
4. Store drafts in `notes/` and version them manually as if each commit is a new thought.

## CLI Reference

- `ledger log "<note>" [mood]` records a quick thought and routes the mood to a tag helper.
- `ledger timeline [count]` lists the most recent entries in reverse order.
- `ledger stats` prints a head count and latest snippet.
- `ledger prompt` shows two rotating prompts from the prompt bank.

## Local Setup

- This repo is intentionally simple: run `npm install` only if you want to run the tiny scripts.
- Scripts are written in vanilla Node.js for readability, mirroring a developer's early-stage MVP.
- Every script file includes comments so someone reading the history can trace the idea flow.
