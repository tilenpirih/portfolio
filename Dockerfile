# Use Node.js base image
FROM node:26-alpine AS base

WORKDIR /usr/src/app

# Node 25+ no longer bundles corepack; it installs the pnpm pinned in package.json
RUN npm i -g corepack && corepack enable

FROM base AS build

ENV NODE_ENV=production

COPY . /usr/src/app

# Install dependencies using pnpm
RUN pnpm install --frozen-lockfile

# Build the app
RUN pnpm run build

FROM base AS app

COPY --from=build /usr/src/app/.output /prod/app
WORKDIR /prod/app

EXPOSE 3000

CMD ["node", "server/index.mjs"]
