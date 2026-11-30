# Nurturely — Docker setup

Run the whole Nurturely demo with one command. The frontend, the backend and the
reverse proxy all come up together — no need to start anything separately.

> This is a prototype. It is **not** clinically validated and does not replace a
> paediatrician.

## Prerequisites

- Docker Engine 24+ with the Compose v2 plugin (`docker compose`), or Docker Desktop.

## Start

```bash
docker compose up --build
```

Then open:

**<http://localhost:8080>**

The first run builds both images, so it takes a few minutes. Later runs are fast
(cached layers).

## Stop

```bash
docker compose down
```

Add `--rmi local` to also remove the built images, or `-v` to drop the network.

## Architecture

```
browser ──▶ http://localhost:8080 ──▶ [frontend] Nginx :80
                                          │  serves the built SPA
                                          │
                                          └─ /api/*  and  /health
                                                 │
                                                 ▼
                                        [backend] Express :3001
                                        (internal to the Compose network,
                                         never published to the host)
```

- **frontend** — multi-stage build. Stage 1 runs `npm ci` + `npm run build`
  (Vite) on `node:22-bookworm-slim`; stage 2 serves `dist/` with `nginx:1.27-alpine`.
- **backend** — multi-stage build. Stage 1 compiles TypeScript (`tsc`) on
  `node:22-bookworm-slim`; stage 2 runs `node dist/index.js` with production
  dependencies only.
- The browser only ever calls the frontend origin. Nginx forwards `/api/*` and
  `/health` to `http://backend:3001`, so **there is no CORS in the Docker setup**
  and nobody needs to know the backend port.
- Nginx keeps the original request path (no path rewriting), so
  `POST /api/chat` reaches `POST /api/chat` on the backend with its body,
  headers and response untouched.

### Why Debian slim and not Alpine for the build stages?

Vite 8 / Rolldown, `@tailwindcss/oxide` and `lightningcss` all ship prebuilt
native binaries, and the frontend uses TypeScript 7 whose compiler is a native
Go binary distributed as `@typescript/typescript-linux-x64`. Debian slim (glibc)
matches those `-gnu` builds and avoids musl surprises. The served image is still
the small `nginx:alpine`.

## OpenAI configuration (optional)

**The default submission works without any API key.** With no key the backend
runs in **demo mode**: it answers from a curated library, labelled in the chat as
"Preconfigured answer · demo mode".

To use a live model:

```bash
cp .env.example .env
# then edit .env and set:
#   OPENAI_API_KEY=sk-...
#   OPENAI_MODEL=gpt-4o-mini     # optional
docker compose up --build
```

Restarting with `docker compose up` (or `docker compose restart backend`) picks
up the new value.

| Variable | Default | Notes |
| --- | --- | --- |
| `OPENAI_API_KEY` | *(empty)* | Empty/missing ⇒ demo mode. Read only by the backend container. |
| `OPENAI_MODEL` | `gpt-4o-mini` | Any current text-capable chat model. |

The key is **never** exposed to the browser: it is not prefixed with `VITE_`, and
the frontend image is built without it.

`.env` is git-ignored and excluded from both Docker build contexts
(`.dockerignore`), so it cannot leak into an image. Only `.env.example` is
tracked.

## Checking which mode is running

```bash
# Mode as seen through the Nginx proxy (same endpoint the browser uses)
curl http://localhost:8080/health
# {"status":"ok","mode":"demo","model":null,"uptimeSeconds":12}

# Same thing from inside the Docker network
docker compose exec backend node -e "fetch('http://127.0.0.1:3001/health').then(r=>r.json()).then(console.log)"
```

`GET /health` is the backend's existing health endpoint; the Compose health
check for the backend polls exactly this route, and the frontend waits for it
(`depends_on: service_healthy`) before starting.

## Useful commands

| Command | Purpose |
| --- | --- |
| `docker compose up --build` | Build and start everything. |
| `docker compose up -d --build` | Same, in the background. |
| `docker compose logs -f frontend` | Follow the Nginx logs. |
| `docker compose logs -f backend` | Follow the API logs. |
| `docker compose ps` | Container + health status. |
| `docker compose down` | Stop and remove the containers. |

If the backend port is needed for direct diagnostics, uncomment the `ports:`
block under the `backend` service in `docker-compose.yml` (maps `3001:3001`).

## Local development (unchanged)

Docker is only for running the built app. Day-to-day development still uses:

```bash
npm install && npm --prefix server install
npm run server:dev    # API on http://localhost:3001
npm run dev           # app on http://localhost:5173
```

See [PHASE2_SETUP.md](PHASE2_SETUP.md) for the non-Docker workflow and the full
API description.
