# saber-site

Saber Zou's personal site: a static HTML site with project pages for Bingbang, Bloomprint, capop, Daypond and Finwords, SaberOS (`os.html`) and a few experiments.

## How it's published

- Every push to `main` publishes the whole repository root to GitHub Pages (`.github/workflows/deploy.yml`). Anything committed here is public.
- `.github/workflows/stocks.yml` refreshes `stocks.json` from Yahoo Finance on a schedule and commits it to `main` as `stocks-bot`.

## Working on it

There is no build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

`scripts/` holds the page builders and checks for Daypond and Finwords, the stock fetcher and the pixel icon generators.
