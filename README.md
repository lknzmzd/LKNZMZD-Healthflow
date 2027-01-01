# LKNZMZD Healthflow

Local-first personal wellness tracker. Not a medical device or diagnostic service.

Deploy to Cloudflare Pages with no build command and output directory `public`. Serve locally with `python -m http.server 8080 --directory public`.

Records remain in browser localStorage, which is not encrypted. Use a private device and avoid sensitive identifiers. Exports are plaintext. No cloud synchronization or background reminders.

## v0.2.0
7/30/90-day trends, averages over logged days, accessible daily values and record editing. Existing local storage format is unchanged.

## v0.3.0
Strength logging with exercise suggestions, sets, reps, load, cumulative volume and heaviest logged load. Routine entries store custom training plans as text. Duration remains separate; strength volume excludes bodyweight unless explicitly entered as load. Existing records remain compatible.

## v0.4.0
Date-effective personal nutrition and hydration targets, daily totals, seven-day target comparisons, body weight history and dated meal plans. Food suggestions do not supply nutritional estimates. Zero disables a target. No prescribed targets or medical recommendations.

## v0.5.0
Monthly appointment calendar, upcoming follow-ups, local doctor/contact records, same-day in-app notices and individual plaintext ICS exports with floating local time. No background reminders, appointment completion status or automated medication alerts yet.

## v0.6.0 — Pro workspace
Responsive sidebar, eight workspaces, dark/light theme, quick actions, recent activity, searchable module history and redesigned trend charts. Encryption remains pending; this is not a secure medical vault.

## v0.7.0 — encrypted vault preview
AES-256-GCM, random 96-bit IV per write, PBKDF2-SHA256 600,000 iterations and random 128-bit salt. Local password gate, five-minute inactivity lock, authenticated backup restore, legacy migration. No account or password recovery. Plaintext calendar exports remain explicit. Browser storage is not a secure erase mechanism; old copies may persist. Not independently audited. Avoid sensitive medical records until reviewed.

## v0.8.0
Individual set session builder, rest countdown, encrypted batch save and exercise progression combining historical strength and new set entries. Epley estimated 1RM limited to 2–10 reps (single rep uses actual load). Drafts are intentionally memory-only and discarded on lock. Structured reusable templates remain pending.

## v0.9.0
Encrypted custom food library, gram-based portion and multi-ingredient meal calculations, meal categories, macro energy distribution, weight history and date-filtered ingredient checklist. Recipes are logged as aggregate meals, not reusable recipe templates. No external food database. Shopping quantities and checklist state are not persisted.

## v0.10.0
Structured medical journal modules, blood pressure, generic vitals with explicit units, lab results, allergies, conditions, vaccinations, symptoms, medication intake and manual inventory snapshots. Filtered timeline and measurement histories use the existing encrypted vault. No clinical interpretation, attachment storage or automated medication inventory reconciliation.

## v0.11.0
Custom 1–366 day analytics, seven metrics, line/bar SVG charts, missing-day-aware summaries, CSV export and browser print/PDF. Weight is averaged per logged day; volume combines old and new sets. Reports are plaintext on explicit export. Medical-specific reports and cross-metric correlations remain pending.

## v0.12.0
Installable PWA foundation, versioned static-only offline cache, explicit update activation, network status and foreground appointment reminders. No health data is placed in Cache Storage. Browser installation and offline behavior require device verification. No background push or medication scheduling. Cache-first shell updates require activation; save drafts before updating.

## v0.13.0 — Permission-controlled integration exports
Settings includes an explicit one-way gateway for JARVIS, Life OS, Planflow and Control Center. Users select allowed scopes, preview exactly what will be shared, acknowledge the risk of plaintext output, and manually download a JSON payload. The contract excludes record IDs, raw medical data, encryption keys and vault passwords. Appointment titles and times remain sensitive; sharing is opt-in. No automatic delivery, synchronization, remote endpoint or receiving-app integration is claimed. Locking clears previews and permissions.

## v0.14.0 — Encrypted device transfer (not live synchronization)
Export a versioned encrypted-vault transfer package, verify its SHA-256 checksum and manually import it on another device with the vault password. The package includes the original encrypted vault envelope and its checksum, never plaintext records or passwords. Import verifies the checksum, authenticates/decrypts the vault using the entered password, validates all records and requires explicit confirmation before replacing the local vault. No cloud account, device pairing, merge or automatic synchronization is implemented. SHA-256 detects corruption but is not sender authentication; a malicious sender can replace both payload and checksum. Back up before replacing.

## v0.15.0 — Reliability hardening
CI now runs syntax checks for every production JavaScript module and the full Node test suite. Vault writes validate records before encryption and enforce the documented 10 MB size limit. Encrypted transfer exports enforce 11 MB maximum. Vault backup exports detect another-tab changes. The legacy restore flow asks for confirmation before overwriting an existing vault; device transfer checks for concurrent changes again after confirmation. Four new security regression tests cover encrypted round trips, incorrect passwords, malformed vaults and modified transfer payloads. **No live deployment, browser E2E or independent security audit is claimed.**

## v0.16.0 — Browser regression coverage
Added Playwright Chromium desktop/mobile smoke tests for vault creation, saving and reopening a workout, PWA registration/cache and offline reload. CI now runs unit/syntax and browser jobs; artifacts retained for failures. Existing-vault backup restore now rechecks both vault and legacy storage after confirmation to avoid overwriting a concurrent change. Run locally with `npm install && npx playwright install chromium && npm run test:e2e`. **CI execution and actual browser success must be verified before claiming release quality.**

## v0.17.0 — Integration consent and browser regressions
The sharing gateway now requires an explicit preview plus consent before downloading plaintext JSON. Any data re-render invalidates the preview/consent to avoid exporting stale health information. Changing scopes also invalidates the preview. Added browser regression tests for permission gating, stale-preview invalidation after editing health data, and rejection of incorrect vault passwords. These are tests added to CI, **not evidence that CI or production deployment passed**.

## v0.18.0 — Health reminder correctness and browser regression coverage
Fixed a follow-up reminder display bug: FollowUp entries do not contain a time field, and their title is now rendered safely. Expanded Playwright coverage for follow-up reminders and verifying that plaintext workout names are absent from localStorage. Corrected the sharing regression test to explicitly select the Workout module before entering workout fields. CI and live deployment remain unverified until runs are observed.

## v0.19.0 — Transfer and export consistency safeguards
Encrypted device transfer now rechecks that the vault has not changed after package generation, before initiating the download. Plaintext integration export must exactly match the last reviewed preview both before and after the confirmation dialog, preventing unreviewed content from being exported. Added browser tests for transfer round trip and rejection of incorrect transfer passwords without modifying local storage. The new tests are committed but their execution is not yet verified.

## v0.20.0 — Browser CI infrastructure repair
GitHub Actions run 52288478692 showed unit verification passing and browser CI failing before tests because the ubuntu-latest runner resolved to Ubuntu 26.04, which Playwright 1.58.2 did not support for browser dependency installation. Browser CI now uses the official pinned Playwright v1.58.2 Ubuntu Noble container with preinstalled Chromium and dependencies, avoiding unsupported host OS dependency installation. The existing browser test suite remains enabled. Verify the new workflow run before asserting that browser tests pass.

## v0.21.0 — Deterministic browser CI diagnostics
Playwright browser CI now caps worker concurrency at two, limits retries to CI, adds 10-second assertion timeouts, retains failure screenshots/traces and HTML reports, and runs its static HTTP server on all container interfaces while checking the loopback address. The browser job has a 15-minute timeout and uploads both trace results and HTML reports on failure. These changes improve diagnosis of slow or failing E2E cases; they do not prove the browser suite passes.

## v0.22.0 — Fix stale PWA test and isolate mobile boot failures
CI run 52420988473 reported 10 passing and 8 failing browser tests. The PWA cache assertion incorrectly expected v0.16.0 despite the app using v0.21.0; it now checks the v0.22.0 cache exactly. Mobile failures timed out while locating navigation controls, so a dedicated mobile/desktop boot regression test now verifies all eight workspace buttons, quick-add availability, and uncaught initialization exceptions before and after vault creation. This intentionally keeps mobile coverage enabled and exposes initialization failures rather than hiding them. Test pass status requires the new GitHub Actions run.

## v0.23.0 — Explicit vault UI readiness and mobile navigation diagnostics
CI run 52639878654 passed 14 browser tests and failed 6 mobile workflows on navigation/quick-add locator timeouts, despite the dedicated mobile boot test passing. The unlocked app now exposes `data-ready=true` only after initial workspace selection and render complete; locking clears this readiness marker. Browser workflow tests now use a shared workspace navigation helper that verifies readiness, button visibility and destination heading, so future failures distinguish startup from navigation. This is a diagnostic hardening change, not a confirmed resolution of mobile test failures.

## v0.24.0 — Ready-state assertions and PWA cache regression repair
The v0.23.0 CI run passed unit checks but reported eight browser failures. Its PWA cache assertion was still hardcoded to v0.22.0, while the shipped service worker used v0.23.0. The assertion now matches the v0.24.0 release. Mobile initialization checks now wait for the application's explicit data-ready marker, which is set only after workspace setup and rendering complete. This narrows the diagnosis of mobile navigation failures without removing mobile tests. Full CI must still be verified.

## v0.25.0 — Mobile workspace navigation usability
The latest CI run reported 14 browser tests passing and six mobile interaction timeouts. Mobile workspace navigation now uses a visible responsive grid instead of a horizontally overflowing single-row navigation strip; compact screens use two columns and a full-width quick-add button. Added a mobile interaction regression test that actually clicks Calendar, Settings, Journal and Quick Add, rather than only checking visibility. Existing tests remain enabled; passing CI is not yet established.

## v0.26.0 — PWA cache contract regression test
The v0.25.0 CI run passed 20 browser tests and failed two PWA cache assertions because the test still expected the v0.24.0 cache. Browser tests now read the cache identifier from the served service-worker script and verify that the active worker's named cache exists and contains the offline entrypoint and app script. This avoids fragile hardcoded release numbers while checking real cached assets. The next CI run must confirm the fix.

## v0.27.0
Adds on-device encrypted vault integrity verification, with record validation and concurrent-change detection; strengthens save session guards and includes browser regression. Previous v0.26.0 CI was green. New CI pending.
