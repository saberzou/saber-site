# saber-site

Saber Zou's personal site: a static HTML site with a 3D room, a flat field, project pages, Duckling Drive and SaberOS (`os.html`).

## How it's published

- Every push to `main` publishes the whole repository root to GitHub Pages (`.github/workflows/deploy.yml`). Anything committed here is public.
- `.github/workflows/stocks.yml` refreshes `stocks.json` from Yahoo Finance on a schedule and commits it to `main` as `stocks-bot`.

## Working on it

There is no build step. Serve the folder over HTTP so the room can load its modules and models.

```sh
python3 -m http.server
```

`scripts/` holds the page builders and checks for Daypond and Finwords, the stock fetcher and the pixel icon generators.

## Adding a project

Edit the `#projects` list in `index.html`. The first two entries appear near the Polaroid. Use a small local icon and set `data-kind="iOS app"` for app landing pages or `data-kind="Web game"` for games. Choose a device in `assets/project-devices.js` and check its screen in both views. The flat renders come from `assets/3d/scripts/render-flat.html`.

Run `node scripts/sync-projects.mjs` to update the static list in `field.html`. Run `node scripts/sync-projects.mjs --check` to verify the lists agree and local paths exist.
