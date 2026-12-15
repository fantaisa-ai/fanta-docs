FROM node:22.24.0-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# npm's postinstall (fumadocs-mdx) needs both config files.
COPY package.json package-lock.json next.config.mjs source.config.ts ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM node:22.24.0-slim
WORKDIR /app
# Next binds to $HOSTNAME, which Docker would otherwise set to the container id.
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=8080
# Owned by node: Next writes its image and ISR cache to .next/cache at runtime.
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 8080
CMD ["node", "server.js"]
