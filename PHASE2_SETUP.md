# Nurturely — Phase 2 setup (AI Parenting Assistant)

Phase 2 adds a real AI assistant behind the existing **Ask Nurturely** screen. The
frontend stays a Vite + React + TypeScript + Tailwind app; a new, separate
Node/Express/TypeScript backend in [`server/`](server) owns the AI calls and the
safety rules. Phase 1 screens are unchanged apart from refreshed copy.

> This is a prototype. It is **not** clinically validated and it does not
> diagnose, prescribe, or replace a paediatrician.

## Prerequisites

- Node.js 22+ (developed on 22.15.1)
- npm 10+
- An OpenAI API key — optional. Without one the backend runs in demo mode.

## Install

```bash
# frontend (repo root)
npm install

# backend
npm --prefix server install
```

## Configure

Both sides read from an untracked `.env` next to their own `.env.example`.

```bash
cp .env.example .env                 # frontend (optional)
cp server/.env.example server/.env   # backend
```

Backend keys (`server/.env`):

| Variable | Default | Notes |
| --- | --- | --- |
| `OPENAI_API_KEY` | *(empty)* | Empty = demo mode, no live AI calls. Never sent to the browser. |
| `OPENAI_MODEL` | `gpt-4o-mini` | Any current text-capable chat model. |
| `PORT` | `3001` | API port. |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Comma-separated CORS origins. |

The frontend only reads `VITE_API_BASE_URL` (default `http://localhost:3001`).
Never create a `VITE_OPENAI_API_KEY` — anything prefixed with `VITE_` is bundled
into the browser.

## Run both

Use two terminals:

```bash
# terminal 1 — API on http://localhost:3001
npm run server:dev

# terminal 2 — app on http://localhost:5173
npm run dev
```

Then open <http://localhost:5173> and go to **Ask Nurturely**. A suggested
question on the Home screen hands off straight into the chat.

## Answer modes

| Mode | When | Behaviour |
| --- | --- | --- |
| `ai` | `OPENAI_API_KEY` is set | Live model answer, validated before it reaches the UI. |
| `demo` | No key, or the key is unusable | Curated answers from a fixed library, matched by topic and continued across follow-ups. |

Demo answers are labelled **“Preconfigured answer · demo mode”** in the chat, so
they are never presented as live AI output.

## API

`POST /api/chat`

```jsonc
// request
{
  "message": "How do I burp my baby?",
  "conversationHistory": [ { "role": "user", "content": "…" }, { "role": "assistant", "content": "…" } ],
  "babyProfile": { "name": "Aarav", "ageInDays": 18, "feedingMethod": "Breastfed", "preferredLanguage": "Hinglish" }
}

// success
{ "success": true, "mode": "demo", "reply": "…", "suggestions": ["…"], "category": "feeding", "safetyLevel": "normal" }

// failure (never contains stack traces or provider internals)
{ "success": false, "error": { "code": "invalid_request", "message": "Please type a question before sending.", "retryable": false } }
```

`GET /health` reports `{ status, mode, model, uptimeSeconds }` and is handy for
checking which mode the server is in.

### Safety

- `safetyLevel` is `normal`, `caution` or `urgent`. A local detector sets a
  floor and the model can only raise it, never lower it.
- Urgent answers stay short, drop follow-up suggestions, and always pair an icon
  with explicit wording — urgency is never conveyed by colour alone.
- The system prompt forbids diagnosing, prescribing, inventing medical facts,
  recommending unverified remedies or unsafe sleep, and discouraging
  professional help.

## Scripts

| Command | Where | Purpose |
| --- | --- | --- |
| `npm run dev` | root | Frontend dev server. |
| `npm run build` | root | Type-check + production build. |
| `npm run typecheck` | root | Frontend type check only. |
| `npm run server:dev` | root | Backend with hot reload (`tsx watch`). |
| `npm run server:build` | root | Compile the backend to `server/dist`. |
| `npm run server:start` | root | Run the compiled backend. |
| `npm run server:typecheck` | root | Backend type check only. |
| `npm run server:test` | root | Backend unit tests (safety, demo answers, request schema). |

## Tests

```bash
npm run typecheck          # frontend
npm run build              # frontend production build
npm run server:typecheck   # backend
npm run server:build       # backend
npm run server:test        # 19 unit tests
```

The unit tests cover the safety detector (including educational questions such
as “What is a seizure?” staying non-urgent), the demo answer library, and
request/history validation.

## Troubleshooting

- **“I can’t reach Nurturely right now.”** — the API is not running, or
  `VITE_API_BASE_URL` points somewhere else. Start `npm run server:dev`.
- **Answers say “demo mode”.** — no usable `OPENAI_API_KEY` was found. Add one to
  `server/.env` and restart the API.
- **CORS error in the console.** — add your app origin to `CLIENT_ORIGIN` in
  `server/.env` (comma-separated).
- **Port already in use.** — change `PORT` in `server/.env`, then set
  `VITE_API_BASE_URL` in the frontend `.env` to match.
