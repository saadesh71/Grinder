/**
 * Local-calendar date helpers. Streaks are about the day the user showed up
 * in their own timezone, so these deliberately avoid UTC conversion.
 */

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function todayIso(now: Date = new Date()): string {
  return toIsoDate(now);
}

/** `isoDate` shifted by `days` (negative moves back). Handles month/year/DST boundaries. */
export function addDays(isoDate: string, days: number): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  // Midday avoids DST shifts pushing the date across a boundary.
  const date = new Date(year, month - 1, day, 12, 0, 0);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}

/** The calendar day before `isoDate`. Handles month, year, and DST boundaries. */
export function previousIsoDate(isoDate: string): string {
  return addDays(isoDate, -1);
}
