import { parseIsoDateEnd, parseIsoDateStart } from "@/lib/events/validation";

const TIMEZONE = "America/New_York";

/** YYYY-MM-DD in America/New_York */
export function getEtYmd(date: Date = new Date()): string {
  return date.toLocaleDateString("en-CA", { timeZone: TIMEZONE });
}

export function addDaysToYmd(ymd: string, days: number): string {
  const [year, month, day] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day + days));
  return dt.toISOString().slice(0, 10);
}

export function getEtWeekday(ymd: string): number {
  const probe = new Date(`${ymd}T12:00:00.000Z`);
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "short",
  }).format(probe);
  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  return map[weekday] ?? 0;
}

export function getTodayRange(now: Date = new Date()): { from: Date; to: Date } {
  const today = getEtYmd(now);
  return {
    from: parseIsoDateStart(today),
    to: parseIsoDateEnd(today),
  };
}

export function getThisWeekRange(now: Date = new Date()): { from: Date; to: Date } {
  const today = getEtYmd(now);
  const weekday = getEtWeekday(today);
  const mondayOffset = weekday === 0 ? -6 : 1 - weekday;
  const monday = addDaysToYmd(today, mondayOffset);
  const sunday = addDaysToYmd(monday, 6);
  return {
    from: parseIsoDateStart(monday),
    to: parseIsoDateEnd(sunday),
  };
}

export function getNextWeekRange(now: Date = new Date()): { from: Date; to: Date } {
  const { to: thisWeekEnd } = getThisWeekRange(now);
  const nextMonday = addDaysToYmd(getEtYmd(thisWeekEnd), 1);
  const nextSunday = addDaysToYmd(nextMonday, 6);
  return {
    from: parseIsoDateStart(nextMonday),
    to: parseIsoDateEnd(nextSunday),
  };
}

export function resolveDateRange(
  query: {
    dateFrom?: Date;
    dateTo?: Date;
    datePreset?: "today" | "this_week" | "next_week";
  },
  now: Date = new Date(),
): { from?: Date; to?: Date } {
  if (query.datePreset === "today") return getTodayRange(now);
  if (query.datePreset === "this_week") return getThisWeekRange(now);
  if (query.datePreset === "next_week") return getNextWeekRange(now);
  return { from: query.dateFrom, to: query.dateTo };
}
