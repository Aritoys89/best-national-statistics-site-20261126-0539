[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Aritoys89/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Aritoys89/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# DataNusa — Statistik Indonesia

A national statistics site for Indonesia, built for the [make.fun "Make the best national statistics site" bounty](https://make.fun/c/best-national-statistics-site-20261126-0539). It runs offline from static files in a browser, on desktop and on a phone.

Sections (each reached by a link): Overview, Population, Economy, Prices & inflation, Employment, Trade, Regions. Charts are SVG drawn in code. Every figure is real, with its source and year shown on the site — BPS, Bank Indonesia, and the World Bank, 2020–2024. Figures marked `~` are rounded.

## Run it

```sh
# serve app/ at http://localhost:8080
python3 -m http.server 8080 --directory app
```

Or open `app/index.html` through any static server. No build step, no network requests, no framework — vanilla JS split into `data.js` (figures), `charts.js` (SVG charts), `views.js` (sections), and `main.js` (hash routing).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).
