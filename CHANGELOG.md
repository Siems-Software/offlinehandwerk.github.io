# Changelog

All notable changes to this website are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions are merge dates (`YYYY-MM-DD`), not release numbers. The workflow is in [AGENTS.md](AGENTS.md).

## [Unreleased]

### Added

- English terms at `/en/terms/`, with the language switch between `/de/agb/` and `/en/terms/` (PR #46, Refs Siems-Software/OfflineHandwerk#153, Crome696 via agent).
- Test that `/de/impressum/` and `/en/imprint/` contain no VAT ID (PR #46, Refs Siems-Software/OfflineHandwerk#152, Crome696 via agent).

### Changed

- Route the website build and Pages deployment to self-hosted Linux runners with all four required labels, without a hosted fallback; skip fork PR builds to protect the runner, disable checkout credential persistence, and add durable actionlint configuration and scoped workflow regression tests (PR #50, Crome696 via agent).
- Privacy policy in German and English: narrow RevenueCat analytics purpose for the count of paying customers (entitlement `offlinehandwerk_premium`) and app usage duration (PR #46, Refs Siems-Software/OfflineHandwerk#147, Crome696 via agent).
- Privacy policy in German and English: retention by category for RevenueCat data, Google payout reports, and store data, and the privacy pages' last-updated date (PR #46, Refs Siems-Software/OfflineHandwerk#154, Crome696 via agent).
- Privacy policy in German and English: separate RevenueCat paying-customer count from Google Play store statistics without claiming in-app usage-duration measurement, and distinguish local-only storage from the optional self-hosted shared web mode (Refs #52, Crome696 via agent).
- Refreshed `package-lock.json` through Renovate lock file maintenance; no change to `package.json` or site content (PR #49, Crome696 via agent).

## [2027-01-01]

### Added

- Produktseite, Anleitung, Datenschutz, Impressum und AGB stehen in allen zwölf App-Sprachen zur Verfügung. Ein Sprachmenü wechselt zur entsprechenden Seite, übersetzte Rechtstexte verlinken ihre maßgebliche deutsche Fassung (Refs Siems-Software/OfflineHandwerk#338, Crome696 via agent).

### Fixed

- Übersetzungen von Datenschutz, Impressum und AGB gegen die deutsche Fassung abgeglichen. Fehler bei Fristen, Rückerstattung, Kündigung, Haftung und Datenverarbeitung korrigiert (PR #54, Crome696 via agent).

## [2026-10-24]

### Added

- German terms page at `/de/agb/`. There is no English terms page (PR #45, Crome696 via agent).
- PolyForm Noncommercial License 1.0.0 in `LICENSE` (PR #43, Crome696 via agent).
- Documentation-maintenance rules in `AGENTS.md`, this changelog, and a current `README.md` (Crome696 via agent).

### Changed

- PolyForm Noncommercial copyright holder is Siems Software (https://offlinehandwerk.de) in `LICENSE` and `README.md` (PR #47, Crome696 via agent).
