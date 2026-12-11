# saber-site

Saber's personal site and the public pages for the apps (`bingbang/`, `daypond/`, `finwords/`, plus `thoughts/`). Static HTML, no build step for the main site.

## Deploy
- **Every push to `main` publishes the live site** via GitHub Pages (`.github/workflows/deploy.yml`). Merging or pushing to main needs explicit approval.
- `.github/workflows/stocks.yml` refreshes `stocks.json` on a schedule and commits to the repo. Pull before working, and don't hand-edit `stocks.json`.

## Scripts
- App pages: `scripts/build-daypond.py`, `scripts/build-finwords.py`, checked by `check-daypond.py` / `check-finwords.py`. Run the check after a build.
- `scripts/fetch-stocks.js` (uses `canvas` from package.json), pixel icon generators.

## Project notes
- App privacy policies and support pages live here and are linked from App Store listings. Don't move or rename their URLs.
- Preview images and wallpapers in the root are used by pages; check references before deleting any.

## Rules
- Follow `~/.codex/AGENTS.md` (workflow, close-out, disk budget). These notes only add project specifics.
- Branch work goes in `~/Projects/.worktrees/<repo>/<task>`, not in the main checkout.
