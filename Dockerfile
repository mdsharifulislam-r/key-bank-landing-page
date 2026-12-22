# Next.js landing page — standalone production image.
# Build:  docker build --build-arg NEXT_PUBLIC_SITE_URL=https://keybankmena.com -t shariful1234/keybank-landing-page .
# Run:    docker run -p 3000:3000 -e KEYBANK_API_URL=https://api.keybankmena.com/api/v1 shariful1234/keybank-landing-page

FROM node:22-alpine AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Baked into the client bundle at build time (canonical URLs, sitemap, OG tags).
ARG NEXT_PUBLIC_SITE_URL=https://keybankmena.com
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN addgroup -S nodejs -g 1001 && adduser -S nextjs -u 1001 -G nodejs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/ >/dev/null 2>&1 || exit 1
# Server-side runtime env (not baked): KEYBANK_API_URL, MYMEMORY_EMAIL
CMD ["node", "server.js"]
