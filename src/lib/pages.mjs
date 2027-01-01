import { languages, redirectsFor, routablePages, slugFor } from '../config.mjs';

export const staticPages = () =>
  languages.flatMap((locale) => [
    ...routablePages(locale).map((page) => ({
      params: { locale, page: page ? slugFor(locale, page) : undefined },
      props: { kind: page, redirect: null },
    })),
    { params: { locale, page: '404' }, props: { kind: '404', redirect: null } },
    ...redirectsFor(locale).map((redirect) => ({
      params: { locale, page: redirect.from },
      props: { kind: null, redirect },
    })),
  ]);
