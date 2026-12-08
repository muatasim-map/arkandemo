/**
 * Script-side strings. On /ar/ the layout injects `window.__i18n` (UI_AR in
 * src/i18n/ar.ts); on English pages it is absent, so T() returns its input
 * and English pays nothing.
 */
const dict = (): Record<string, string> | undefined =>
  (window as unknown as { __i18n?: Record<string, string> }).__i18n;

export const T = (en: string): string => dict()?.[en] ?? en;

/** Arabic letters join: swapping them for glyphs mid-word breaks the word, so scramble effects skip these. */
export const hasArabic = (s: string): boolean => /[\u0600-\u06FF]/.test(s);
