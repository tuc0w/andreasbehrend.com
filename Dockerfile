# syntax=docker/dockerfile:1

FROM debian:bookworm-slim AS build
# Pinned: the theme still uses APIs removed in newer Hugo releases (.Site.Author, resources.ToCSS, ...).
ARG HUGO_VERSION=0.119.0
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl git \
    && rm -rf /var/lib/apt/lists/* \
    && curl -fsSL "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_linux-amd64.tar.gz" \
        | tar -xz -C /usr/local/bin hugo
WORKDIR /src

COPY . .
RUN git config --global --add safe.directory /src \
    && hugo --minify

FROM caddy:2.8-alpine AS runtime
WORKDIR /srv

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /src/public /srv

EXPOSE 80
