import { langTag, type Lang } from '../i18n';

/** A number in the page's language (1,4 in Indonesian, 1.4 in English). */
export function num(value: number, lang: Lang, decimals = Number.isInteger(value) ? 0 : 1): string {
  return new Intl.NumberFormat(langTag[lang], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: false,
  }).format(value);
}

/** Sheet thickness ("t 2,3 mm") or wire diameter ("Ø 2,0 mm"). */
export function thickness(value: number, wire: boolean, lang: Lang): string {
  return `${wire ? 'Ø' : 't'} ${num(value, lang, 1)} mm`;
}

/** A certificate date, e.g. 20 Juni 2027 / 20 June 2027. */
export function longDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(langTag[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
