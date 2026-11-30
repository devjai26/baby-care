# Nurturely backend — Node.js + Express + TypeScript API.
#
# Build context: the `server/` directory.
#   docker build -t nurturely-backend ./server
#
# Stage 1 installs dev dependencies and compiles TypeScript to `dist`;
# stage 2 ships only production dependencies and the compiled output.

# ---- Stage 1: compile TypeScript -------------------------------------------
FROM node:22-bookworm-slim AS build

WORKDIR /app

# Dependencies first so this layer is cached until the lockfile changes.
COPY package.json package-lock.json ./
RUN npm ci

# Sources + compiler config, then `tsc -p tsconfig.json` -> dist/.
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ---- Stage 2: production runtime -------------------------------------------
FROM node:22-bookworm-slim AS runtime

WORKDIR /app

ENV NODE_ENV=production

# Only runtime dependencies — no TypeScript, no test tooling.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /app/dist ./dist

ENV PORT=3001 \
    HOST=0.0.0.0

EXPOSE 3001

# Node 22 ships a global `fetch`, so no extra packages are needed for this.
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=5 \
  CMD node -e "fetch('http://127.0.0.1:3001/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "dist/index.js"]
