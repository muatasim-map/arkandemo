import { AR, UI_AR } from './ar';

export type Lang = 'en' | 'ar';

/** The page's language comes from its URL: /ar/... is Arabic, everything else English. */
export const langOf = (url: URL): Lang => (url.pathname === '/ar' || url.pathname.startsWith('/ar/') ? 'ar' : 'en');

/** English text is the key; a missing Arabic line falls back to English. */
export const tr = (lang: Lang, en: string): string => (lang === 'ar' ? AR[en] ?? UI_AR[en] ?? en : en);

/** Home-page links stay inside the language: "/#about" becomes "/ar/#about". Other paths are untouched. */
export const lh = (lang: Lang, href: string): string => {
  if (lang !== 'ar') return href;
  if (href === '/') return '/ar/';
  return href.startsWith('/#') ? `/ar${href}` : href;
};

export { UI_AR };
