# Choir Of One: Overseer notes

Added to Porch on 2026-11-17.

## State

- Inspection job `mac-trial-plan` completed at revision `8089a9abacff2574d5cc10fbe7a0ae25cc5e5f1c`.
- The app records sung and whistled takes, then makes a song rendition and face-wall film.
- No installation, application execution, or Mac changes have occurred. No release was made.
- Basic requirements: Bun, ffmpeg with libx264 and AAC, Chrome, camera, microphone, and headphones.
- `bun.lock` pins dependencies. Bun, ffmpeg, Chrome, macOS minimum versions and RAM/disk minimums are unspecified.
- Server binds to `127.0.0.1:4173`; `PORT` is supported. Takes and films stay in ignored `projects/`.
- No application analytics, uploads, secrets, accounts, or paid services were found for the basic trial. Dependency/browser telemetry was not audited.
- Optional Swift Vision improves framing. Optional Demucs uses unpinned packages and a documented approximately 2 GB download.
- Two commercial-song MP3 files exist at the repository root despite README wording. Do not use or distribute them.
- Each render replaces its existing work folder and film. Use a fresh trial checkout.

## Decisions

- Seth chose a Mac-local trial. Installation AND execution require his explicit approval.
- Start without instrument splitting, Python, or model downloads.
- Use a fresh `$HOME/Trials/choir-of-one` checkout pinned to the inspected revision.
- Proposed dependency command: `bun install --frozen-lockfile --ignore-scripts`. Stop on failure; do not replace pinned versions.
- After execution approval, run `bun cli/doctor.ts --json` (launches headless Chrome), then `PORT=4173 bun run start` in the foreground.
- Seth must supply his own song and record his own takes with headphones. Check a 20-second sound-only sample before the film.
- Review film words before rendering. Seth must judge the sound.

## Next

- Confirm the target Mac, installed prerequisite versions, available disk/resources, and Seth's song.
- Obtain explicit approval before Mac commands, installation, or application execution. No approval card is pending.
- If prerequisites are missing, propose exact installation steps separately. Do not install shared Homebrew tools by assumption.
- Keep optional model downloads, spending, publication, and destructive cleanup outside the basic trial approval.
- Stop with Control-C. After approval, preserve wanted media, move the trial folder to Trash, and clear Chrome site data/permissions. Review shared tools/caches separately.
