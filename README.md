# Aviator Midnight

Browser-based historical round tracker and statistical analysis dashboard.

## Features
- Manual multiplier entry with optional notes.
- Up to 10,000 locally stored rounds.
- Date filters, distribution bands, mean, median, standard deviation, 90th percentile and longest below-2x streak.
- Multiplier and 10-round moving-average charts.
- JSON and CSV export; validated JSON import with duplicate-ID skipping.
- Attempts migration from the earlier Phase 1 local-history format.
- Responsive interface; no API key, server, or betting account required.

## Run locally
Serve this folder over HTTP (ES modules require a server): \`python -m http.server 8000\`, then open \`http://localhost:8000\`.

## Tests
Requires Node.js 18+: \`node --test tests/analytics.test.js\`.

## Data and security
History stays in browser local storage. Clearing site data may erase it; export backups. This demo has no authentication, cloud sync, or server storage. Never enter betting account passwords or PINs.

## Live data and predictions
No verified World Star Betting / SPRIBE integration is present. The app makes no live-data claims and analyzes only entered or imported results. Random game outcomes cannot be reliably predicted from previous multipliers; statistics are descriptive, not betting signals.

## Deployment
Publish the repository root using a static host such as GitHub Pages after reviewing and testing this branch.
