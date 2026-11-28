# stateworld — Every country is 100 people

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/SlametKoplingg/stateworld/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/SlametKoplingg/stateworld/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site that shows a whole country as exactly 100 small
human figures. Pick a country, pick a question — who lives in cities, who
works, who is over 65, who has a degree, who is online, who owns a home —
and the same 100 figures answer it. Drag the year slider from 1990 to 2024
and watch the figures migrate between clusters. Compare two countries side
by side, with a diff overlay outlining the figures that differ.

Eight countries: Indonesia, the United States, China, India, Japan,
Germany, Brazil and Nigeria. Every figure is real and sourced: World Bank
World Development Indicators (2024), UN World Population Prospects 2024
(median age), and national home-ownership statistics.

Run it locally (Node 22+):

```sh
node serve.ts
# open http://localhost:8080/
```

The site is plain static files under `app/` — no build step, no network
requests. `main.ts` hands it in: it copies `app/` and `screenshots/` to
`/output` and writes `/output/dossier.json` with the vendored make.fun
library (`vendor/makefun-frontend.ts`, unchanged from the kit).

License: MIT.
