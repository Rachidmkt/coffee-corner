import { recurringEvents, type RecurringEvent } from "@/data/cafe";
import { addDays, isClosed, parisTime, weekdayOf } from "./dates";

export type UpcomingEvent = RecurringEvent & { date: string; minutes: number };

/** Les prochaines dates, dans l'ordre, sans les jours de fermeture. */
export function upcomingEvents(now: Date, count: number): UpcomingEvent[] {
  const today = parisTime(now);
  const events: UpcomingEvent[] = [];

  for (let offset = 0; offset < 90 && events.length < count; offset++) {
    const date = addDays(today.date, offset);
    if (isClosed(date)) continue;

    for (const event of recurringEvents) {
      const minutes = event.hour * 60 + event.minute;
      if (event.weekday !== weekdayOf(date)) continue;
      if (offset === 0 && minutes <= today.minutes) continue;
      events.push({ ...event, date, minutes });
    }
  }

  return events.slice(0, count);
}

export type EventWithDates = { event: RecurringEvent; dates: string[] };

/** Chaque événement une seule fois, avec ses prochaines dates. Le plus proche d'abord. */
export function nextDatesByEvent(now: Date, count: number): EventWithDates[] {
  const upcoming = upcomingEvents(now, Infinity);

  return recurringEvents
    .map((event) => ({
      event,
      dates: upcoming
        .filter(({ id }) => id === event.id)
        .slice(0, count)
        .map(({ date }) => date),
    }))
    .filter(({ dates }) => dates.length > 0)
    .sort((a, b) => a.dates[0].localeCompare(b.dates[0]));
}
