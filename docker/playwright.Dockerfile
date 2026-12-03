# Same browsers and fonts locally and in CI, with the Node version of .nvmrc.
FROM node:26-bookworm-slim AS node

FROM mcr.microsoft.com/playwright:v1.65.1-noble
COPY --from=node /usr/local/bin/node /usr/local/bin/node
RUN npm install --global pnpm@10.8.1
