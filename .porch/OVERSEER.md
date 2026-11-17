# Choir Of One: Overseer notes

Added to Porch on 2026-11-17.

## State

- Inspected revision: `8089a9abacff2574d5cc10fbe7a0ae25cc5e5f1c`.
- The app records sung and whistled takes, then makes a song rendition and face-wall film.
- Mac: `sethgho@100.64.185.78`, macOS 26.6.2 (25G83), M3 Pro arm64, 11 cores, 36 GiB RAM. Existing SSH host trust works.
- Installed: Git 2.54.0 via `/usr/bin/git`, Bun 1.3.5 at `/Users/sethgho/.bun/bin/bun`, ffmpeg 8.1.1 at `/opt/homebrew/bin/ffmpeg` with libx264/AAC, Chrome 157.0.8103.79 at `/Applications/Google Chrome.app`, and tmux.
- Preserved checkout: `/Users/sethgho/Trials/choir-of-one`, at the inspected commit.
- Approved `bun install --frozen-lockfile --ignore-scripts` failed with exit 1: Bun 1.3.5 cannot read lockfile version 2. Lockfile unchanged.
- Preserved `.trial-cache/` and `trial-logs/{baseline.txt,install.log,install-exit.txt}`. Trial occupies 16.44 MiB; latest free disk 40.91 GiB.
- No doctor, HTTP checks, server, terminal session, Swift outputs, recording, rendering, or model downloads. Nothing needs stopping. No release made.
- Job `bun-compat-plan` completed read-only research. Bun 1.4.0 is the minimum stable release for lockfile version 2; recommend isolated Bun 1.4.4. Compatibility is not execution-tested.
- Official release archive: `https://github.com/oven-sh/bun/releases/download/bun-v1.4.4/bun-darwin-aarch64.zip`; verified metadata size 40,323,673 bytes.
- Official SHASUMS256.txt and release API agree on SHA-256 `c240d7f0ccb90c263a849fcdb09b7ee62630d921348ed6aafda86b9d577bc510`. Publisher signature trust chain was not verified.
- All 26 locked package versions resolve in registry metadata with matching integrity values. No archive was downloaded or executed during research.
- Report: `/home/wilson/porch-files/out/choir-of-one/bun-compat-plan.md`.
- Reviewed proposed commands: `/home/wilson/porch-files/out/choir-of-one/bun-compat-proposed.sh`. Research job ran bash syntax and ShellCheck checks, not the commands.
- Server binds to `127.0.0.1:4173`; media stays in ignored `projects/`. Resource minimums are unspecified.
- No application analytics, uploads, accounts, keys, or paid services found for the basic trial. Dependency/browser telemetry not audited.
- Optional Swift Vision improves framing. Doctor only checks Swift availability; it does not compile it. Optional Demucs uses unpinned packages and approximately 2 GB of downloads; excluded.
- Two commercial-song MP3s exist at repo root despite README wording. Do not use or distribute them. Rendering overwrites existing work and film.

## Decisions

- Seth approved the prerequisite check and initial isolated install/startup. Initial installation hit its required failure stop; alternate tools need new approval.
- Prefer trial-local Bun 1.4.4, not a shared-tool upgrade or lockfile change.
- Proposed retry verifies pinned archive size and SHA-256 before unpacking one binary into a unique trial-local log/tool directory.
- Proposed bounds: one 300-second frozen, scripts-disabled dependency retry; 90-second doctor; 35 GiB free-space reserve and post-install 1 GiB growth guard. These disk guards are local safety choices, not upstream requirements or hard quotas.
- Proposed startup uses the isolated runtime with automatic runtime installs disabled, in a unique tmux foreground pane. Check only loopback listener, `/`, and `/app.js`. Stop only the new server on failed startup checks.
- Preserve the existing checkout, logs, and cache. Stop on source changes, conflicting configuration/port, integrity failure, dependency failure, or required doctor failure. No automatic fixes or repeat retries.
- Recording, song access, rendering, models, browser downloads, Swift compilation, shared-tool/profile changes, services, public exposure, spending, cleanup, releases, and pushes remain excluded.
- Seth must later supply his own song and record his takes with headphones. Check 20 seconds of sound before film; review film words first. Seth judges sound.

## Next

- Request approval for the isolated Bun 1.4.4 download/execution and bounded install, doctor, and local startup retry described in the reviewed proposal.
- Do not execute until the relevant approval gate accepts it. Avoid duplicate cards if a job-context gate blocks the approved action.
- Keep the trial small because disk use remains high. Preserve media before any later approved cleanup.
