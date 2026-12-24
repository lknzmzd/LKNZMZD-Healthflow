# LKNZMZD Healthflow

Local-first personal wellness tracker. Not a medical device or diagnostic service.

Deploy to Cloudflare Pages with no build command and output directory `public`. Serve locally with `python -m http.server 8080 --directory public`.

Records remain in browser localStorage, which is not encrypted. Use a private device and avoid sensitive identifiers. Exports are plaintext. No cloud synchronization or background reminders.

## v0.2.0
7/30/90-day trends, averages over logged days, accessible daily values and record editing. Existing local storage format is unchanged.

## v0.3.0
Strength logging with exercise suggestions, sets, reps, load, cumulative volume and heaviest logged load. Routine entries store custom training plans as text. Duration remains separate; strength volume excludes bodyweight unless explicitly entered as load. Existing records remain compatible.
