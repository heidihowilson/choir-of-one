# Official Bun 1.4.4 Debian image, pinned to its linux/arm64 manifest.
FROM oven/bun:1.4.4-debian@sha256:352c8711914d5b8a326dec0aad4b105776df37fb109fce0e3ea7ee93ff622386

USER root
RUN apt-get update && apt-get install -y --no-install-recommends chromium ffmpeg
WORKDIR /app
RUN mkdir -p /app/projects && chown bun:bun /app /app/projects
USER bun
COPY --chown=bun:bun package.json bun.lock ./
RUN test "$(bun --version)" = "1.4.4" && bun install --frozen-lockfile --ignore-scripts
COPY --chown=bun:bun tsconfig.json server.ts ./
COPY --chown=bun:bun src/ ./src/
COPY --chown=bun:bun cli/ ./cli/
COPY --chown=bun:bun web/ ./web/
COPY --chown=bun:bun tests/ ./tests/
RUN bun run typecheck && bun test tests

ENV CHOIR_LISTEN=0.0.0.0 \
    CHOIR_CHROMIUM_EXECUTABLE=/usr/bin/chromium \
    XDG_CACHE_HOME=/tmp/choir-cache \
    XDG_CONFIG_HOME=/tmp/choir-config
EXPOSE 4173
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
    CMD ["bun", "--no-env-file", "--no-install", "-e", "const r = await fetch('http://127.0.0.1:4173/'); process.exit(r.ok ? 0 : 1)"]
ENTRYPOINT ["bun", "--no-env-file", "--no-install"]
CMD ["server.ts"]
