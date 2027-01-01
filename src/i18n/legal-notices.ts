import type { Locale } from './index';

export const germanVersionLinks = {
  en: 'The German version is authoritative.',
  it: 'Fa fede la versione tedesca.',
  es: 'Prevalece la versión alemana.',
  fr: 'La version allemande fait foi.',
  nl: 'De Duitse versie is leidend.',
  pl: 'Wersja niemiecka jest rozstrzygająca.',
  hr: 'Mjerodavna je njemačka verzija.',
  tr: 'Almanca sürüm esas alınır.',
  ko: '독일어 버전이 우선합니다.',
  zh: '以德语版本为准。',
  ja: 'ドイツ語版が優先されます。',
} satisfies Record<Exclude<Locale, 'de'>, string>;
