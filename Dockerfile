# syntax=docker/dockerfile:1

# ---- Dependencies -----------------------------------------------------------
FROM node:24-alpine AS deps
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
# --ignore-scripts: skip the husky `prepare` hook (no git inside the image)
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --ignore-scripts

# ---- Build ------------------------------------------------------------------
FROM deps AS build
COPY . .
# Vite inlines VITE_* variables at build time; these override .env.production
ARG VITE_API_URL=/api
ARG VITE_ENABLE_MOCK=false
ARG VITE_APP_NAME="Base Admin"
ENV VITE_API_URL=${VITE_API_URL} \
    VITE_ENABLE_MOCK=${VITE_ENABLE_MOCK} \
    VITE_APP_NAME=${VITE_APP_NAME}
RUN pnpm build

# ---- Runtime ----------------------------------------------------------------
FROM nginx:1.31-alpine AS runtime
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/healthz || exit 1
