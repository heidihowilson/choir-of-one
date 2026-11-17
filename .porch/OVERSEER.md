# Choir Of One: Overseer notes

## State

- Inspected code revision: `8089a9abacff2574d5cc10fbe7a0ae25cc5e5f1c`.
- App records sung/whistled takes, then makes a song rendition and face-wall film.
- Mac: `sethgho@100.64.185.78`, macOS 26.6.2, M3 Pro arm64, 36 GiB RAM. Existing SSH host trust works.
- Host tools: Bun 1.3.5, Git 2.54.0, ffmpeg 8.1.1 with libx264/AAC, Chrome 157.0.8103.79, tmux.
- Preserved Mac checkout: `/Users/sethgho/Trials/choir-of-one`, inspected revision, unchanged tracked files/package hashes. Existing `.trial-cache/` and `trial-logs/` remain.
- First dependency install failed: Bun 1.3.5 cannot read lockfile version 2. A subsequent isolated Bun attempt stopped before downloading at the existing `/Users/sethgho/.npmrc` guard.
- Read-only research verified Bun 1.4.0 minimum stable lockfile-v2 support; recommend 1.4.4. All 26 pinned package versions resolve with matching registry integrity. Execution remains untested.
- Official Bun archive: `https://github.com/oven-sh/bun/releases/download/bun-v1.4.4/bun-darwin-aarch64.zip`, size 40323673, SHA256 `c240d7f0ccb90c263a849fcdb09b7ee62630d921348ed6aafda86b9d577bc510`. Official checksum/API agree; signature trust chain not verified.
- Seth requested Docker instead. Job `docker-trial` verified Docker 29.8.2 responds in the `orbstack` context.
- Docker job stopped before downloads/builds/startup: 34.03 GiB free, below the unchanged 35 GiB chosen reserve. Estimated images/build-cache use: 5–7 GiB, not measured.
- No Docker image downloaded/built, no container started, no host settings changed. Port 4173 has no listener. No application is running.
- No doctor/HTTP/recording/render/model/Swift compilation work occurred. No release or push.
- Reports under `/home/wilson/porch-files/out/choir-of-one/`: `bun-compat-plan.md`, `bun-compat-proposed.sh`, `bun-local-retry-transcript.txt`, `docker-preflight.txt`.
- Server hardcodes loopback; container support needs a validated internal listener setting while preserving loopback default and localhost Host/Origin checks.
- Media belongs in ignored `projects/`. Two commercial-song MP3s are bundled at repo root; do not use/distribute/include in build context. Render replaces existing work/film.

## Decisions

- Seth approved earlier bounded install/startup attempts and now requested a Docker trial. Failed checks still require resolution; yolo deployment policy does not override them.
- Prefer Docker isolation over host Bun/npm changes. Do not modify/read out credentials from `.npmrc`, install host tools, or alter shell profiles.
- Proposed Docker support: official digest-pinned ARM64 images, Bun 1.4.4, container Chromium/ffmpeg, frozen scripts-disabled dependencies, non-root user, dedicated trial media bind mount, host publish only `127.0.0.1:4173`.
- Exclude credentials, .git, logs/cache/node_modules and all media from build context. No privileged mode, Docker socket, host devices, camera/microphone access, shared-tool updates, models, browser downloads on host, services, public exposure, spending, or cleanup.
- Recording, song access, rendering, and Swift compilation are excluded from startup work. Seth later records his own takes with headphones and supplies a song. Review words and a 20-second sound sample before film; Seth judges sound.
- The 35 GiB reserve is Wilson's conservative safety choice, NOT an application or Docker requirement. Do not lower it silently or delete data.

## Next

- Ask Seth for an explicit decision to use a 25 GiB reserve for the Docker trial instead of requiring disk cleanup. Expected 5–7 GiB growth would leave about 27–29 GiB; estimate remains uncertain.
- If approved, prepare/run minimal Docker support with bounded builds, disk checks, and doctor/HTTP checks only. Stop on failing checks; preserve prior artifacts. Do not remove existing images/caches/files.
- App URL remains inactive: `http://127.0.0.1:4173`.
