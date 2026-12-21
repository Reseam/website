FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock .npmrc ./
RUN bun install --frozen-lockfile
COPY . .
ARG FORGEJO_TOKEN
ENV FORGEJO_TOKEN=$FORGEJO_TOKEN
ARG TURNSTILE_SITE_KEY
ENV TURNSTILE_SITE_KEY=$TURNSTILE_SITE_KEY
# The build reads the API, so a new patches release must not reuse the cached build.
ADD https://api.reseam.app/patches.json /tmp/patches.json
RUN bun run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 3000
