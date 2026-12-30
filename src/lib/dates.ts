import { closedDates } from "@/data/cafe";

/** Date (AAAA-MM-JJ) et minutes écoulées depuis minuit, à l'heure de Paris. */
export function parisTime(now: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Paris",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map(({ type, value }) => [type, value]),
  );

  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Vrai pour une date réelle au format AAAA-MM-JJ (refuse le 31 février). */
export function isValidDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
}

export function addDays(date: string, days: number) {
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + days);
  return next.toISOString().slice(0, 10);
}

/** 0 pour dimanche, 6 pour samedi. */
export function weekdayOf(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

export function isClosed(date: string) {
  return closedDates.includes(date) || closedDates.includes(date.slice(5));
}

/** « vendredi 8 janvier », « vendredi 1er octobre » */
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  })
    .format(new Date(`${date}T00:00:00Z`))
    .replace(/ 1 /, " 1er ");
}

export function formatTime(minutes: number) {
  const rest = minutes % 60;
  return `${Math.floor(minutes / 60)} h${rest ? ` ${String(rest).padStart(2, "0")}` : ""}`;
}

/** « vendredi », « 8 », « janvier » : pour la feuille de calendrier. */
export function dateParts(date: string) {
  const [weekday, day, month] = formatDate(date).split(" ");
  return { weekday, day, month };
}

/** « 8 janvier », « 1er octobre » */
export function formatDayMonth(date: string) {
  const { day, month } = dateParts(date);
  return `${day} ${month}`;
}

/** 1170 devient « 19:30 », le format des champs heure. */
export function toTimeValue(minutes: number) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}
