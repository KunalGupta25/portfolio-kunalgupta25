FROM node:22-bookworm-slim AS base
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS build
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci && npm run db:generate
COPY . .
RUN npm run build && npm prune --omit=dev

FROM base AS runtime
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000 DATABASE_URL=file:/data/portfolio.db
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json /app/tsconfig.json ./
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/src/content ./src/content
COPY --from=build /app/src/lib ./src/lib
COPY --from=build /app/deploy ./deploy
RUN mkdir -p /data && chown node:node /data
USER node
EXPOSE 3000
CMD ["sh","deploy/start.sh"]
