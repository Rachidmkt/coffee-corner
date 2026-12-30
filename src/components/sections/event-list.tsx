import Image from "next/image";
import { io } from "next/cache";
import { Suspense } from "react";
import { ReservationButton } from "@/components/reservation/reservation-button";
import {
  dateParts,
  formatDate,
  formatDayMonth,
  formatTime,
  toTimeValue,
} from "@/lib/dates";
import { nextDatesByEvent, type EventWithDates } from "@/lib/events";

/** Feuille de calendrier : le signe qui dit « événement » au premier regard. */
function CalendarLeaf({ date, minutes }: { date: string; minutes: number }) {
  const { weekday, day, month } = dateParts(date);

  return (
    <p className="w-36 bg-content text-center text-surface">
      <time dateTime={`${date}T${toTimeValue(minutes)}`}>
        <span className="sr-only">
          {formatDate(date)} à {formatTime(minutes)}
        </span>
        <span aria-hidden="true" className="block">
          <span className="block pt-3 font-ui text-body first-letter:uppercase">
            {weekday}
          </span>
          <span className="block text-display">{day}</span>
          <span className="block pb-2 font-ui text-body">{month}</span>
          <span className="block border-t border-dashed border-line py-2 text-heading font-bold">
            {formatTime(minutes)}
          </span>
        </span>
      </time>
    </p>
  );
}

function EventPoster({ event, dates }: EventWithDates) {
  const [next, ...later] = dates;
  const minutes = event.hour * 60 + event.minute;

  return (
    <article className="relative isolate flex h-full min-h-160 flex-col justify-between gap-40 overflow-hidden bg-surface-field px-6 pb-8 sm:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-112">
        <Image
          src={event.image}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className={`object-cover ${event.imagePosition}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-surface-field via-surface-field/75 via-25% to-transparent to-55%"
        />
      </div>
      <CalendarLeaf date={next} minutes={minutes} />
      <div>
        <h3 className="text-heading">{event.title}</h3>
        <p className="mt-3 max-w-[50ch] text-body">{event.description}</p>
        {later.length > 0 ? (
          <p className="mt-3 text-body text-content-muted">
            Prochaines fois : {later.map(formatDayMonth).join(", ")}
          </p>
        ) : null}
        <ReservationButton
          variant="secondary"
          className="mt-6"
          date={next}
          time={toTimeValue(minutes)}
        >
          {`Réserver pour le ${formatDayMonth(next)}`}
        </ReservationButton>
      </div>
    </article>
  );
}

async function Events() {
  // Les dates dépendent du jour de la visite, pas du jour de la compilation.
  await io();
  const events = nextDatesByEvent(new Date(), 3);

  if (events.length === 0) {
    return <p>Aucune date prévue pour le moment. Revenez la semaine prochaine.</p>;
  }

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {events.map((entry) => (
        <li key={entry.event.id}>
          <EventPoster {...entry} />
        </li>
      ))}
    </ul>
  );
}

export function EventList() {
  return (
    <section
      aria-labelledby="evenements"
      className="mx-auto max-w-site px-gutter"
    >
      <h2 id="evenements" className="text-title">
        Événements à venir
      </h2>
      <p className="mt-3 max-w-[58ch] text-lead text-content-muted">
        Le vendredi soir on monte sur scène, le samedi matin on goûte.
      </p>
      <div className="mt-10 min-h-326 md:min-h-160">
        <Suspense fallback={<p>Chargement des prochaines dates…</p>}>
          <Events />
        </Suspense>
      </div>
    </section>
  );
}
