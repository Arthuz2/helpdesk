FROM node:24-alpine AS base
USER node

FROM base AS dev
WORKDIR /app
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
EXPOSE 3000 5173
CMD ["npm", "run", "dev:container"]

FROM dev AS build
COPY --chown=node:node . .
RUN npm run build && npm prune --omit=dev

FROM base AS prod
WORKDIR /srv/helpdesk
ENV NODE_ENV=production
ENV MIKRO_ORM_CLI_PREFER_TS=false
COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/build ./build
EXPOSE 3000
CMD ["sh", "-c", "npx mikro-orm migration:up && node dist/src/main.js"]
