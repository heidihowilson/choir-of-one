# Choir Of One: Overseer notes

Added to Porch on 2026-11-17.

## State

- Inspected revision: `8089a9abacff2574d5cc10fbe7a0ae25cc5e5f1c`.
- The app records sung and whistled takes, then makes a song rendition and face-wall film.
- Mac: `sethgho@100.64.185.78`, macOS 26.6.2 (25G83), M3 Pro arm64, 11 cores, 36 GiB RAM. Existing SSH host trust works.
- Installed: Git 2.54.0 via `/usr/bin/git`, shared Bun 1.3.5 at `/Users/sethgho/.bun/bin/bun`, ffmpeg 8.1.1 at `/opt/homebrew/bin/ffmpeg` with libx264/AAC, Chrome 157.0.8103.79 at `/Applications/Google Chrome.app`, and tmux.
- Preserved checkout: `/Users/sethgho/Trials/choir-of-one`, at the inspected commit. Tracked files and package/lockfile hashes remain unchanged.
- Initial approved frozen, scripts-disabled install failed because Bun 1.3.5 cannot read lockfile version 2. Preserved `.trial-cache/` and `trial-logs/{baseline.txt,install.log,install-exit.txt}`.
- Latest job `bun-local-retry` ran the unchanged approved proposal and stopped with exit 1 at `STOP: review existing config: /Users/sethgho/.npmrc`.
- It downloaded no archive and created no isolated binary, new dependency retry, doctor output, server, or tmux session. Shared Bun remains 1.3.5. Existing cache/logs preserved.
- Port 4173 has no listener. The app is NOT running. No PID or stop action exists.
- Latest free disk: 34.13 GiB, below the chosen 35 GiB reserve. No disk cleanup was performed.
- Transcript: `/home/wilson/porch-files/out/choir-of-one/bun-local-retry-transcript.txt`.
- No recording, song access, rendering, model downloads, or release occurred.
- Read-only research established Bun 1.4.0 as the minimum stable release for lockfile version 2; recommend isolated 1.4.4. Actual installation compatibility remains untested.
- Official archive: `https://github.com/oven-sh/bun/releases/download/bun-v1.4.4/bun-darwin-aarch64.zip`, 40,323,673 bytes, SHA-256 `c240d7f0ccb90c263a849fcdb09b7ee62630d921348ed6aafda86b9d577bc510`. Official checksum text and release API agree; publisher signature trust chain not verified.
- All 26 locked package versions resolved in registry metadata with matching integrity values.
- Report and reviewed commands: `/home/wilson/porch-files/out/choir-of-one/bun-compat-plan.md` and `bun-compat-proposed.sh`. Script passed bash syntax and ShellCheck checks during research.
- Server binds to `127.0.0.1:4173`; media stays in ignored `projects/`. Resource minimums unspecified.
- No application analytics, uploads, accounts, keys, or paid services found for the basic trial. Dependency/browser telemetry not audited.
- Doctor checks Swift availability without compilation. Optional Demucs uses unpinned packages and approximately 2 GB downloads; excluded.
- Two commercial-song MP3s exist at repo root despite README wording. Do not use or distribute them. Rendering overwrites existing work and film.

## Decisions

- Seth approved prerequisite checks, initial isolated install/startup, and then the isolated Bun 1.4.4 bounded retry. The retry reached its configuration stop condition before downloading or installing anything.
- Project deployment policy is now yolo, but it does not override explicit trial limits, failed checks, or tool guards.
- Do not read or expose `.npmrc` credentials, remove/modify that file, or bypass its configuration stop silently.
- Do not lower the disk reserve or delete files by assumption. Disk cleanup requires approval.
- Prefer trial-local Bun 1.4.4, not shared upgrades or lockfile changes. Verify pinned size and checksum before execution.
- Reviewed bounds: one 300-second frozen, scripts-disabled dependency retry; 90-second doctor; 35 GiB reserve and post-install 1 GiB growth guard. Disk guards are local safety choices, not upstream requirements or quotas.
- Startup only after successful required checks, in a unique tmux foreground pane with runtime installs disabled. Check loopback listener, `/`, and `/app.js`; stop only the new server on startup failure.
- Preserve checkout, logs, and cache. Recording, song access, rendering, models, browser downloads, Swift compilation, shared-tool/profile changes, services, public exposure, spending, cleanup, and pushes remain outside the trial action.
- Later Seth supplies his song and records takes with headphones. Check 20 seconds of sound before film and review words first. Seth judges sound.

## Next

- Resolve both blockers before another attempt: existing user `.npmrc` and free disk below the reserve.
- If requested, inspect only redacted configuration names or propose a documented config-isolation method; never print registry tokens.
- Obtain an explicit decision for any changed retry plan or disk-reserve adjustment. No automatic retry or destructive cleanup.
- The local browser URL remains inactive: `http://127.0.0.1:4173`.
