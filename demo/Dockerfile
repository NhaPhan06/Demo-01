# DEMO ONLY: the site plus its sample API in one container.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV API_INTERNAL_URL=http://127.0.0.1:5098 SITE_URL=http://localhost:8091 NEXT_TELEMETRY_DISABLED=1
RUN node demo/api.mjs & sleep 1; npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 API_INTERNAL_URL=http://127.0.0.1:5098 SITE_URL=http://localhost:8091
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
COPY demo/*.mjs /demo/
USER node
CMD ["sh", "-c", "node /demo/api.mjs & exec node server.js"]
