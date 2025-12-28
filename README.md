# AI Invoice Memory Demo

Small Express + EJS demo that processes invoice text, recalls vendor-specific patterns from SQLite, auto-fills fields, decides auto-approve vs. human review, and records an audit log.

## Features
- Form-based invoice submission with server-side rendering (EJS).
- Vendor memories recalled from SQLite and conditionally applied to normalize invoices.
- Rule-based decision engine that flags missing fields or low-confidence memories.
- Full audit logging for recall/apply/decide/learn steps.
- Simple reinforcement of vendor memories when outcomes are known.

## Project layout
- [src/server.ts](src/server.ts): Express setup, view engine, route mount.
- [src/routes/invoice.routes.ts](src/routes/invoice.routes.ts): GET form, POST processing endpoint.
- [src/services/invoice.service.ts](src/services/invoice.service.ts): Orchestrates recall → apply → decide and returns audit info.
- Engine
  - [src/engine/recall.ts](src/engine/recall.ts): Fetches vendor memories from SQLite and logs audit.
  - [src/engine/apply.ts](src/engine/apply.ts): Applies or suggests corrections based on pattern confidence.
  - [src/engine/decide.ts](src/engine/decide.ts): Simple rule engine to pick AUTO_APPROVE vs HUMAN_REVIEW.
  - [src/engine/learn.ts](src/engine/learn.ts): Adjusts memory confidence from outcomes.
- Data + audit
  - [src/db/db.ts](src/db/db.ts): Initializes SQLite DB and schema.
  - [src/db/audit.ts](src/db/audit.ts): Insert/read audit events.
  - [src/db/schema.sql](src/db/schema.sql): Tables for vendor_memory and resolution_memory.
- Views: [src/views/index.ejs](src/views/index.ejs) (input form), [src/views/result.ejs](src/views/result.ejs) (result page).
- Types: [src/types/invoice.ts](src/types/invoice.ts), [src/engine/types.ts](src/engine/types.ts).

## Prerequisites
- Node.js 18+.
- Build tools for `better-sqlite3` native module (Windows: Build Tools for Visual Studio; macOS: Xcode CLT; Linux: build-essential + Python).

## Setup
```bash
npm install
```
This creates/updates `memory.db` in the project root on first run.

## Run (dev)
```bash
npx ts-node src/server.ts
```
Open http://localhost:3000 and submit the form.

## Data flow
1) User submits vendor, invoice number, and raw text from the form.
2) Service layer calls recall/apply/decide:
   - Recall: load vendor memories and log fetch.
   - Apply: auto-fill `serviceDate` if pattern match with confidence ≥ 0.6; otherwise propose corrections.
   - Decide: require invoice number and service date; flag low-confidence memories; return AUTO_APPROVE or HUMAN_REVIEW.
3) Result page shows normalized invoice, decision + reasons, applied memories, and audit trail.

## Database
- Default DB file: `memory.db` (SQLite) next to package.json.
- Schema auto-applied from [src/db/schema.sql](src/db/schema.sql); audit table created in [src/db/db.ts](src/db/db.ts).
- Seed vendor memories by inserting rows into `vendor_memory`, e.g. with `sqlite3` CLI or DB browser.

## Learning loop (optional)
Call `learn(db, memoryId, wasApproved)` from [src/engine/learn.ts](src/engine/learn.ts) after a human decision to reinforce or penalize a memory (updates confidence and counts, logs audit).

## Testing
No automated tests are wired yet; `npm test` is a placeholder.

## Troubleshooting
- `better-sqlite3` build errors: install native build tools for your OS and ensure Python 3 is available.
- Port conflicts: change `PORT` in [src/server.ts](src/server.ts).
- Empty results: ensure you have vendor rows in `vendor_memory` for the vendor you submit.
