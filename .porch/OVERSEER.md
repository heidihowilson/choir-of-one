# Choir Of One: Overseer notes

Added to Porch on 2026-11-17.

## State

- Inspection job `mac-trial-plan` completed at revision `8089a9abacff2574d5cc10fbe7a0ae25cc5e5f1c`.
- The app records sung and whistled takes, then makes a song rendition and face-wall film.
- Approved read-only job `mac-prerequisites` completed on Seth's Mac (`sethgho@100.64.185.78`). Existing SSH host trust worked.
- Mac: macOS 26.6.2 (25G83), Apple M3 Pro arm64, 11 cores, 36 GiB RAM.
- Disk: 33.26 GiB free, data volume 93% full. Free RAM was 398.6 MiB; free/inactive/speculative pages totaled 7.48 GiB, not guaranteed available.
- Git 2.54.0 via `/usr/bin/git` and Xcode_27.1; Homebrew Git 2.50.0 also exists.
- Bun 1.3.5 at `/Users/sethgho/.bun/bin/bun`.
- ffmpeg 8.1.1 at `/opt/homebrew/bin/ffmpeg`; libx264 and AAC encoders verified.
- Chrome 157.0.8103.79 at `/Applications/Google Chrome.app`; checked its plist without launching it.
- No missing prerequisite was found. No software installation, project execution, Mac file changes, recording, or downloads have occurred. No release was made.
- `bun.lock` pins dependencies. Bun, ffmpeg, Chrome, macOS minimum versions and RAM/disk minimums are unspecified.
- Server binds to `127.0.0.1:4173`; `PORT` is supported. Takes and films stay in ignored `projects/`.
- No application analytics, uploads, secrets, accounts, or paid services were found for the basic trial. Dependency/browser telemetry was not audited.
- Optional Swift Vision improves framing. Optional Demucs uses unpinned packages and a documented approximately 2 GB download.
- Two commercial-song MP3 files exist at the repository root despite README wording. Do not use or distribute them.
- Each render replaces its existing work folder and film. Use a fresh trial checkout.

## Decisions

- Seth chose a Mac-local trial. Installation AND execution require explicit approval.
- Seth approved the prerequisite checks only; those checks are complete.
- Start without instrument splitting, Python, or model downloads. Keep the first trial small because disk use is high.
- Proposed installation: fresh `$HOME/Trials/choir-of-one` checkout at the inspected revision, then `bun install --frozen-lockfile --ignore-scripts`. Stop on failure; do not replace pinned versions.
- Proposed execution after approval: `bun cli/doctor.ts --json` (launches headless Chrome), then `PORT=4173 bun run start` in the foreground if required checks pass.
- Seth must supply his own song and record his own takes with headphones. Check a 20-second sound-only sample before the film.
- Review film words before rendering. Seth must judge the sound.

## Next

- Request approval for the isolated checkout, dependency installation, doctor, and local server startup only.
- Exclude recording, rendering, model downloads, shared-tool changes, spending, publication, and cleanup from that approval.
- Stop if the target folder or port already exists; do not overwrite files or stop another process.
- Stop with Control-C. After later removal approval, preserve wanted media, move the trial folder to Trash, and clear Chrome site data/permissions. Review shared tools/caches separately.
