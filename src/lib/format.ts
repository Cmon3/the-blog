import type { Locale } from '@/i18n/config'

/**
 * "2026-03-15" -> "15 de marzo de 2026" / "March 15, 2026".
 * timeZone UTC on purpose: a date-only string is parsed as UTC midnight, and
 * formatting it in a negative-offset zone would show the previous day.
 */
export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso))
}
