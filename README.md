Copyright (c) 2026 Siems Software (https://offlinehandwerk.de). All rights reserved except as granted by the PolyForm Noncommercial License 1.0.0 (see LICENSE).

# OfflineHandwerk Website

Product website for tradespeople (Handwerker), available in all twelve app languages.

**Site:** [https://offlinehandwerk.de/](https://offlinehandwerk.de/)

## Pages

German is the default locale. The project root renders the German home page. Every locale has a home page, manual, privacy notice, imprint and terms. The language picker links to the same page in each language and works without JavaScript.

The locale prefixes are `de`, `en`, `it`, `es`, `fr`, `nl`, `pl`, `hr`, `tr`, `ko`, `zh` (Simplified Chinese) and `ja`. German uses the existing slugs below. All other languages use `/manual/`, `/privacy/`, `/imprint/` and `/terms/` below their locale prefix. Existing URLs and privacy anchors stay valid.

- Home: [https://offlinehandwerk.de/](https://offlinehandwerk.de/) and [https://offlinehandwerk.de/de/](https://offlinehandwerk.de/de/)
- English home: [https://offlinehandwerk.de/en/](https://offlinehandwerk.de/en/)
- Datenschutz: [https://offlinehandwerk.de/de/datenschutz/](https://offlinehandwerk.de/de/datenschutz/)
- Privacy: [https://offlinehandwerk.de/en/privacy/](https://offlinehandwerk.de/en/privacy/)
- Impressum: [https://offlinehandwerk.de/de/impressum/](https://offlinehandwerk.de/de/impressum/)
- Imprint: [https://offlinehandwerk.de/en/imprint/](https://offlinehandwerk.de/en/imprint/)
- AGB: [https://offlinehandwerk.de/de/agb/](https://offlinehandwerk.de/de/agb/). This is the terms URL for the German store listing.
- Terms: [https://offlinehandwerk.de/en/terms/](https://offlinehandwerk.de/en/terms/). Every translated legal page links to the corresponding authoritative German document.
- Anleitung: [https://offlinehandwerk.de/de/anleitung/](https://offlinehandwerk.de/de/anleitung/)
- Manual: [https://offlinehandwerk.de/en/manual/](https://offlinehandwerk.de/en/manual/)
- Not found: `/<locale>/404/`. The preview server uses the localized page for unknown URL paths with a supported locale. GitHub Pages serves the global German `404.html`, which links to each language.

Redirects that stay in the build:

- `/de/privacy/` → `/de/datenschutz/`
- `/de/imprint/` → `/de/impressum/`
- `/de/privacy-app/` and `/en/privacy-app/` → the privacy page `#app`
- `/de/privacy-website/` and `/en/privacy-website/` → the privacy page `#website`

`public/robots.txt` points at the generated [sitemap](https://offlinehandwerk.de/sitemap.xml). The sitemap lists each locale's home, legal pages, and manual, including `/de/agb/` and `/en/terms/`.

## Tech stack

Astro 7 (`astro` in `package.json`) builds static HTML and CSS with its built-in i18n routing. `astro-icon` supplies the icons. `public/theme.js` is the only page script: it toggles the light/dark theme and stores that choice in `localStorage`. There are no cookies, analytics, external fonts, or CDN assets.

Node.js 24. `package.json` requires `>=24`, and `.github/workflows/pages.yml` installs Node 24. There is no `.nvmrc`.

## Run locally

```sh
npm ci
npm run build
npm run preview
```

`npm run check` is the full gate: Prettier, `astro check`, the production build, and `node --test tests/*.test.mjs`.

Open `http://127.0.0.1:4311/de/`. `PORT` changes the preview port. The preview server listens on `127.0.0.1` only and serves the `dist/` build.

## Development

Work on a branch and open a pull request into `main`. The owner reviews and merges; nothing merges automatically. The Pages workflow runs `npm run check` on same-repository pull requests and deploys only `main`. Both jobs require `[self-hosted, Linux, X64, default]`, with no hosted fallback. Fork PR builds are skipped to avoid executing untrusted code on the runner. A skip does not validate the code, although GitHub treats skipped required checks as satisfied. Before merging a fork contribution, a maintainer must review it and run `npm run check` on a trusted same-repository branch; never run arbitrary fork code on the self-hosted runner. Same-repository branches require trusted writers.

Every content change updates [CHANGELOG.md](CHANGELOG.md) in the same pull request. Date headings, the `Unreleased` section, and the rule that a pull request without its changelog entry must not be merged are in [AGENTS.md](AGENTS.md). New pages, changed URLs, and new features update this README in the same change. New conventions are added to `AGENTS.md`.

## Structure

- `src/i18n/`: typed UI dictionaries, one file per language. `app-locales.json` pins the app language codes and endonyms.
- `src/content/legal/`: Imprint, privacy and terms in Markdown, grouped by locale. The German documents are authoritative.
- `src/content/product.json`: pinned app tokens, entitlements, and Free limits.
- `src/pages/`: Astro routes. One static route generator serves all language prefixes. `src/config.mjs` owns slugs and legacy redirects.
- `src/styles.css`: token-based responsive styles. The build prepends the pinned theme variables.
- `scripts/serve.mjs`: loopback-only production preview.
- `tests/`: localization, route, legal, HTML, preview, and workflow checks.
- `public/CNAME`: `offlinehandwerk.de`. Astro `site` is `https://offlinehandwerk.de` and `base` is `/`.

## Deployment

Settings → Pages should select **GitHub Actions**. The workflow builds and tests same-repository pull requests and deploys **only main**.

Plan names and prices come from the language dictionaries and `src/content/product.json`. Do not invent prices, savings, or store URLs. Store buttons stay off while `storesEnabled` is `false`. Open legal checks are in [legal review](docs/legal-review.md).

## Update website languages

Use a local app checkout to check the pinned language list against an app revision. Omit `--check` to refresh it when intentionally adding or changing a language:

```sh
node scripts/sync-locales.mjs --check ../OfflineHandwerk origin/main
```

A refreshed locale requires a complete dictionary, manual, and three legal Markdown documents. Update the translation notice and check all published routes with `npm run check`. The website build uses the checked-in snapshot and runs without the app checkout. Review the translated legal texts against the authoritative German documents and obtain the recorded publication approval before merging a PR that would publish those texts.

## Update app facts

Builds neither download nor execute the app. Refresh the checked-in data from an existing app checkout explicitly:

```sh
git -C <app-checkout> fetch origin main
node scripts/sync-app.mjs <app-checkout> origin/main
npm run check
```

The sync reads declarative data and icon artwork, records the exact app commit, and never contacts a store SDK or API. Product images in `public/assets/` are shipped artwork of the German-language web application. See [asset sources](docs/asset-sources.md). Review screenshots stay in pull request attachments, outside Git history.

Browser checks use Mullvad Browser, including accessibility tooling in an isolated profile. Do not substitute Chromium for a Lighthouse score.

## License

Copyright (c) 2026 Siems Software (https://offlinehandwerk.de). PolyForm Noncommercial 1.0.0 (see [LICENSE](LICENSE)).

## Contact

Public contact details are on the [Impressum](https://offlinehandwerk.de/de/impressum/).
