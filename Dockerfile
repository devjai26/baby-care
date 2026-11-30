# Nurturely frontend — Vite + React + TypeScript, served by Nginx.
#
# Build context: the repository root (where package.json lives).
#   docker build -t nurturely-frontend .
#
# Stage 1 compiles the static bundle; stage 2 serves it and reverse-proxies the
# API, so the browser only ever talks to this container's origin.
#
# Debian-slim is used for the build stage on purpose: Vite 8 / Rolldown,
# Tailwind's `@tailwindcss/oxide` and `lightningcss` all ship prebuilt native
# binaries, and the lockfile resolves their `-gnu` (glibc) variants.

# ---- Stage 1: build the static bundle --------------------------------------
FROM node:22-bookworm-slim AS build

WORKDIR /app

# Dependencies first so this layer is cached until the lockfile changes.
COPY package.json package-lock.json ./
RUN npm ci

# Application sources.
COPY . .

# The browser talks to the API on its own origin, and Nginx proxies
# "/api/*" and "/health" to the backend container. Passing "/" makes
# `resolveBaseUrl()` in src/services/chatApi.ts return an empty base, i.e.
# relative requests such as "/api/chat" — no backend host is baked into the
# bundle and no CORS is involved.
ARG VITE_API_BASE_URL=/
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

# `npm run build` = `tsc` (type check) + `vite build`.
RUN npm run build

# ---- Stage 2: serve the bundle with Nginx ----------------------------------
FROM nginx:1.27-alpine AS runtime

# SPA fallback + reverse proxy for the API.
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
