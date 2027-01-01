import appLocales from './app-locales.json';
import { de, type Dictionary } from './de';
import { en } from './en';
import es from './es.json';
import fr from './fr.json';
import hr from './hr.json';
import it from './it.json';
import ja from './ja.json';
import ko from './ko.json';
import nl from './nl.json';
import pl from './pl.json';
import tr from './tr.json';
import zh from './zh.json';

export const localeNames = appLocales.names;
export type Locale = keyof typeof localeNames;

export const isLocale = (value: string | undefined): value is Locale =>
  value !== undefined && Object.hasOwn(localeNames, value);

export const locales = appLocales.codes.map((code) => {
  if (!isLocale(code)) throw new Error(`Unknown app locale ${code}`);
  return code;
});

export const dictionaries = { de, en, it, es, fr, nl, pl, hr, tr, ko, zh, ja } satisfies Record<
  Locale,
  Dictionary
>;

export type LegalPageName = 'privacy' | 'imprint' | 'terms';

export const isLegalPage = (value: string | null | undefined): value is LegalPageName =>
  value === 'privacy' || value === 'imprint' || value === 'terms';

export const useTranslations = (locale: Locale): Dictionary => dictionaries[locale];
