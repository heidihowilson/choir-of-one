# Choir Of One: Overseer notes

Added to Porch on 2026-11-17.

## State

- Repo inspection used revision `8089a9abacff2574d5cc10fbe7a0ae25cc5e5f1c`.
- The app records sung and whistled takes, then makes a song rendition and face-wall film.
- Approved read-only prerequisite checks succeeded on Seth's Mac (`sethgho@100.64.185.78`) with existing SSH host trust.
- Mac: macOS 26.6.2 (25G83), Apple M3 Pro arm64, 11 cores, 36 GiB RAM.
- Git 2.54.0 via `/usr/bin/git` and Xcode_27.1; Homebrew Git 2.50.0 also exists.
- Bun 1.3.5 at `/Users/sethgho/.bun/bin/bun`.
- ffmpeg 8.1.1 at `/opt/homebrew/bin/ffmpeg`; libx264 and AAC encoders verified.
- Chrome 157.0.8103.79 at `/Applications/Google Chrome.app`; checked without launching it.
- Job `mac-trial-start` stopped at a Porch approval gate. It reported requesting a separate card in its job context despite Seth's approval here.
- That job's read-only checks found the target trial folder absent, port 4173 free, and tmux installed.
- Latest disk check: 41.65 GiB free, 91% full.
- No checkout, dependencies, generated files, or server were created. Doctor and HTTP checks have not run. No recording, rendering, model downloads, or release occurred.
- Server code binds to `127.0.0.1:4173`; `PORT` is supported. Media stays in ignored `projects/`.
- Tool/OS minimum versions and RAM/disk minimums are unspecified. Dependencies are locked in `bun.lock`.
- No application analytics, remote uploads, secrets, accounts, or paid services were found for the basic trial. Dependency/browser telemetry was not audited.
- Optional Swift Vision improves framing. Optional Demucs uses unpinned packages and a documented approximately 2 GB download.
- Two commercial-song MP3 files exist at the repo root despite README wording. Do not use or distribute them.
- Rendering replaces its existing work folder and film.

## Decisions

- Seth chose a Mac-local trial and approved read-only prerequisite checks, now complete.
- Seth also approved the isolated checkout, dependency installation, doctor, and local server startup in this room. The job's own tool gate did not accept that approval; do not bypass it.
- Approved target: fresh `$HOME/Trials/choir-of-one` at the inspected revision, with `bun install --frozen-lockfile --ignore-scripts`.
- Approved execution: `bun cli/doctor.ts --json` (headless Chrome and optional Swift checks), then `PORT=4173 bun run start` in a foreground terminal session if required checks pass. Verify loopback HTTP and listener.
- Stop on folder/port conflicts, authentication failure, dependency failure, or required doctor failure. Do not overwrite, change credentials, replace pinned versions, or stop unrelated processes.
- Recording, song access, rendering, models, shared-tool changes, services, public exposure, spending, and cleanup are outside the startup approval.
- Later, Seth must supply his own song and record his own takes with headphones. Check a 20-second sound-only sample before the film. Review film words first; Seth judges the sound.

## Next

- Resolve the existing job-context approval card reported by `mac-trial-start`. Do not issue another duplicate card or treat it as approved.
- Resume only after the relevant tool gate accepts approval. Installation and startup remain incomplete.
- Keep the trial small because disk use remains high. Start without instrument splitting, Python, or model downloads.
- Stop the foreground server with Control-C when running. Cleanup needs later approval; preserve wanted media before moving the trial folder to Trash.
