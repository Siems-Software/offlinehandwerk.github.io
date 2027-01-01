import appLocales from './i18n/app-locales.json' with { type: 'json' };

export const site = {
  name: 'OfflineHandwerk',
  origin: 'https://offlinehandwerk.de',
  base: '/',
  email: 'info@offlinehandwerk.de',
};
// Store buttons stay in the page source. Flip this when the listings are live.
export const storesEnabled = false;
export const languages = appLocales.codes;
// All localized routes use a language prefix, including German.
export const prefixDefaultLocale = true;
export const legalPages = ['privacy', 'imprint', 'terms'];
export const guidePages = ['manual'];
const defaultSlugs = { privacy: 'privacy', imprint: 'imprint', terms: 'terms', manual: 'manual' };
const slugs = Object.fromEntries(
  languages.map((lang) => [
    lang,
    lang === 'de'
      ? { privacy: 'datenschutz', imprint: 'impressum', terms: 'agb', manual: 'anleitung' }
      : defaultSlugs,
  ]),
);
export const slugFor = (lang, page) => slugs[lang][page];
export const hasPage = (lang, page) => page === '' || Object.hasOwn(slugs[lang], page);
export const routablePages = (lang) => {
  if (!Object.hasOwn(slugs, lang)) throw new Error(`Unknown language ${lang}`);
  return ['', ...legalPages, ...guidePages];
};
export const pathFor = (lang, page = '') =>
  `${site.base}${lang}/${page ? `${slugFor(lang, page)}/` : ''}`;
export const urlFor = (lang, page = '') => `${site.origin}${pathFor(lang, page)}`;
// Old paths that must keep working. `langs` limits a rename to one locale.
export const legacyRedirects = [
  { from: 'privacy', page: 'privacy', langs: ['de'] },
  { from: 'imprint', page: 'imprint', langs: ['de'] },
  { from: 'privacy-app', page: 'privacy', hash: 'app', langs: ['de', 'en'] },
  { from: 'privacy-website', page: 'privacy', hash: 'website', langs: ['de', 'en'] },
];
export const redirectsFor = (lang) =>
  legacyRedirects.filter((item) => !item.langs || item.langs.includes(lang));
export const redirectTo = (lang, redirect) => {
  const path = pathFor(lang, redirect.page);
  return redirect.hash ? `${path}#${redirect.hash}` : path;
};
