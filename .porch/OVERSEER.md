# Choir Of One: Overseer notes

Added to Porch on 2026-11-17.

## State

- Inspected revision: `8089a9abacff2574d5cc10fbe7a0ae25cc5e5f1c`.
- The app records sung and whistled takes, then makes a song rendition and face-wall film.
- Seth's Mac: `sethgho@100.64.185.78`, macOS 26.6.2 (25G83), Apple M3 Pro arm64, 11 cores, 36 GiB RAM. Existing SSH host trust works.
- Git 2.54.0 via `/usr/bin/git` and Xcode_27.1; Homebrew Git 2.50.0 also exists.
- Bun 1.3.5 at `/Users/sethgho/.bun/bin/bun`.
- ffmpeg 8.1.1 at `/opt/homebrew/bin/ffmpeg`; libx264 and AAC verified.
- Chrome 157.0.8103.79 at `/Applications/Google Chrome.app`. tmux installed.
- Latest `mac-trial-start` report: checkout created at `/Users/sethgho/Trials/choir-of-one`, at the inspected commit.
- Exact approved command `bun install --frozen-lockfile --ignore-scripts` failed with exit 1: Bun 1.3.5 cannot read pinned lockfile version 2. Lockfile remains unchanged.
- Preserved partial checkout, `.trial-cache/`, and `trial-logs/{baseline.txt,install.log,install-exit.txt}`.
- Trial occupies 16.44 MiB. Free disk decreased by 63.5 MiB during that job to 40.91 GiB. Disk use remains high.
- Doctor and HTTP checks have not run. No server, terminal session, or PID exists. Nothing needs stopping.
- No Swift outputs, recording, rendering, or model downloads occurred. No release was made.
- The worker initially stopped at a job-context approval gate, then returned the install-failure report. Its report does not describe how that gate was resolved.
- Server code binds to `127.0.0.1:4173`; `PORT` is supported. Media stays in ignored `projects/`.
- Tool/OS minimum versions and RAM/disk minimums are unspecified. Dependencies are pinned in `bun.lock`.
- No application analytics, remote uploads, secrets, accounts, or paid services were found for the basic trial. Dependency/browser telemetry was not audited.
- Optional Swift Vision improves framing. Optional Demucs uses unpinned packages and a documented approximately 2 GB download.
- Two commercial-song MP3 files exist at the repo root despite README wording. Do not use or distribute them.
- Rendering replaces its existing work folder and film.

## Decisions

- Seth chose a Mac-local trial and approved prerequisite checks, then the isolated checkout, locked dependency installation, doctor, and local server startup.
- Startup approval required stopping on dependency failure. That stop condition was reached; do not retry with alternate tools without further approval.
- Do not upgrade shared Bun or change dependencies/lockfile. Prefer a compatible Bun binary isolated inside the trial, subject to a verified plan and approval.
- Recording, song access, rendering, models, shared-tool changes, services, public exposure, spending, and cleanup remain outside startup approval.
- Later, Seth must supply his own song and record his own takes with headphones. Check a 20-second sound-only sample before the film. Review film words first; Seth judges the sound.

## Next

- Verify an exact compatible Bun release and official download/checksum source using read-only inspection/research.
- Request approval for a trial-local Bun binary and a bounded retry using the existing partial checkout, with the lockfile unchanged.
- Doctor and server startup remain incomplete. Do not overwrite/remove the preserved checkout, logs, or cache.
- Keep the trial small. Exclude instrument splitting, Python, and models.
- After a later successful start, stop with Control-C. Cleanup needs later approval; preserve wanted media before moving the trial folder to Trash.
