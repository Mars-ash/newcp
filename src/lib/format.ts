import { langTag } from '../i18n';

/** A number with an Indonesian decimal comma (1,4). */
export function num(value: number, decimals = Number.isInteger(value) ? 0 : 1): string {
  return new Intl.NumberFormat(langTag, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: false,
  }).format(value);
}

/** Sheet thickness ("t 2,3 mm") or wire diameter ("Ø 2,0 mm"). */
export function thickness(value: number, wire: boolean): string {
  return `${wire ? 'Ø' : 't'} ${num(value, 1)} mm`;
}

/** A certificate date, e.g. 20 Juni 2027. */
export function longDate(date: Date): string {
  return new Intl.DateTimeFormat(langTag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
