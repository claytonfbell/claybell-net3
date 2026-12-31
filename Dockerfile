# syntax=docker/dockerfile:1

FROM node:24-bookworm-slim AS base
WORKDIR /app

# Install all dependencies — the image optimizer and Vite build need dev deps.
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --include=dev

# Optimize the photos and build the TanStack Start / Nitro server.
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Nitro bundles the server and its dependencies into .output, so the runtime
# image needs nothing but Node and those built files.
FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
COPY --from=build --chown=node:node /app/.output ./.output
USER node
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
