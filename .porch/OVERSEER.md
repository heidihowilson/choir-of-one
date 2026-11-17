# Choir Of One: Overseer notes

## State

- Mac-local Docker trial is RUNNING and healthy at `http://127.0.0.1:4173` on Seth's Mac, `sethgho@100.64.185.78`.
- Docker context `orbstack`; container `choir-trial-d8a3vn`; tag `choir-of-one:trial-d8a3vn`.
- Image ID `sha256:e579591f2ff1a2edf64f580eaa663878c81e6ab8f31d749bf7b2510edb6fa7f6`.
- Source commit `7feaa4674a32ee40ff98a80ca7acb1a1c08be9a8`, local branch `trial/docker-startup`. No push/PR made.
- Mac staging `/Users/sethgho/Trials/choir-docker.D8A3vN`; logs in `logs/`; dedicated `projects/` bind mount maps to `/app/projects`.
- Latest free disk 32.71 GiB at 2026-11-17 20:30:45 UTC, above approved 25 GiB reserve. Final image about 1.26 GB; full cache use not measured. Build took about 67 seconds.
- Typecheck and all 12 tests passed, including four settings/security tests. Doctor passed with container Chromium 156.0.8078.79 and ffmpeg H.264/AAC. Optional splitter/face finder unavailable; no fixes/models downloaded.
- `/` and `/app.js` returned 200 with expected content. Container health passed. Docker inspect and Mac lsof verified ONLY `127.0.0.1:4173` published. Invalid Host returned 403; Origin protections unit-tested without mutation requests.
- Runtime non-root bun UID/GID1000; 2 CPUs, 4 GiB memory, no extra swap, 256 PIDs, 256 MiB shared memory, two 10 MB log files. Capabilities dropped, no-new-privileges set. No privileged mode, host devices, or Docker socket mount.
- Startup ONLY is tested. Recording, song processing, and rendering remain untested. No recording, song access, rendering, models, Python/Demucs, Swift compilation, public exposure, or shared-tool upgrade occurred.
- Result/evidence: `/home/wilson/porch-files/out/choir-of-one/docker-run/result.md` and sibling files.

## Code and history

- App records sung/whistled takes, then makes a song rendition and face-wall film.
- Added ARM64 official digest-pinned Bun1.4.4 Dockerfile and exact-file context allowlist. Transferred 31 verified files, no media/credentials/.git/.porch/.npmrc/cache/dependencies/logs.
- Added validated `CHOIR_LISTEN`, keeping loopback default and independent localhost Host/Origin checks.
- Added validated `CHOIR_CHROMIUM_EXECUTABLE`; doctor/capture share the installed-browser launcher. Frozen dependencies and lockfile unchanged.
- Preserved original Mac checkout `/Users/sethgho/Trials/choir-of-one` at `8089a9abacff2574d5cc10fbe7a0ae25cc5e5f1c`, cache and prior logs unchanged.
- Original host Bun1.3.5 failed on lockfile v2. Native retry stopped at existing user .npmrc. Seth switched to Docker and explicitly approved reducing the reserve from35 to25GiB. Those blockers are resolved by the container path and approved reserve, not host changes.
- Host: macOS26.6.2, M3 Pro arm64,36GiB RAM. Docker29.8.2 already installed under OrbStack. Existing SSH trust used.
- Two commercial-song MP3s exist at repo root; never use/distribute/include in context. Rendering overwrites prior work/film. Media remains ignored by git.

## Decisions

- Keep this one healthy Mac-local trial container running. Deployment policy yolo; no pending decision is needed for startup.
- Preserve existing files/images/caches. No deletion/cleanup, host npm/Bun/profile changes, services, credential changes, spending, models, or public exposure.
- Maintain 25GiB free-space reserve for future trial work. Do not silently lower it.
- Recording and rendering were outside startup scope. Seth later supplies his own song and records his own takes with headphones; review film words and20seconds of sound before film. Seth judges sound.

## Next

- Seth can open the URL in Chrome on his Mac. Explain that startup checks do not prove recording/rendering.
- Stop on the Mac with `docker --context orbstack stop choir-trial-d8a3vn`.
- Address any trial issue within the same isolation limits. Preserve media before later approved removal.
