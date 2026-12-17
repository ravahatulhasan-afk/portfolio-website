# ============================================================
# Ravaha-tul-Hasan — Portfolio Website
# Multi-stage build: Node builds the React/Vite app,
# nginx (tiny Alpine image) serves the finished static files.
# ============================================================

# ---------- Stage 1: build the website ----------
FROM node:22-alpine AS builder

WORKDIR /app

# Copy only package.json first so Docker can cache the install layer
COPY package.json ./

# --legacy-peer-deps: the AI Studio export has an esbuild/vite peer-dependency
# mismatch that plain "npm install" refuses to resolve.
RUN npm install --legacy-peer-deps --no-audit --no-fund

# Copy the rest of the source (see .dockerignore for what is excluded)
COPY . .

# Produces the static site in /app/dist
RUN npm run build

# ---------- Stage 2: serve it with nginx ----------
FROM nginx:alpine

# Our nginx config (SPA fallback, gzip, caching)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Only the built site goes into the final image (no Node, no source code)
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

# Lets "docker ps" show (healthy) once nginx is answering
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
