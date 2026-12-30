import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { openingHours } from "@/data/cafe";
import {
  addDays,
  formatTime,
  isClosed,
  isValidDate,
  parisTime,
  weekdayOf,
} from "./dates";

export const reservationFields = [
  "nom",
  "email",
  "telephone",
  "personnes",
  "date",
  "heure",
] as const;

export type ReservationField = (typeof reservationFields)[number];
export type ReservationValues = Record<ReservationField, string>;
export type ReservationErrors = Partial<Record<ReservationField, string>>;

const MAX_GUESTS = 12;
const MAX_DAYS_AHEAD = 180;
/** Dernière arrivée : une heure avant la fermeture. */
const LAST_ARRIVAL = 60;

export function validateReservation(values: ReservationValues, now: Date) {
  const errors: ReservationErrors = {};
  const today = parisTime(now);

  if (values.nom.length < 2 || values.nom.length > 80) {
    errors.nom = "Saisissez votre nom, entre 2 et 80 caractères.";
  }

  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email =
      "Saisissez une adresse e-mail complète, par exemple nom@domaine.fr.";
  }

  const digits = values.telephone.replace(/\D/g, "").length;
  if (!/^\+?[\d\s().-]+$/.test(values.telephone) || digits < 9 || digits > 15) {
    errors.telephone =
      "Saisissez un numéro de téléphone complet, par exemple 06 12 34 56 78.";
  }

  const guests = Number(values.personnes);
  if (!Number.isInteger(guests) || guests < 1 || guests > MAX_GUESTS) {
    errors.personnes = `Indiquez un nombre de personnes entre 1 et ${MAX_GUESTS}.`;
  }

  if (!isValidDate(values.date)) {
    errors.date = "Choisissez une date.";
  } else if (values.date < today.date) {
    errors.date = "Cette date est passée. Choisissez une date à venir.";
  } else if (values.date > addDays(today.date, MAX_DAYS_AHEAD)) {
    errors.date = "Choisissez une date dans les six prochains mois.";
  } else if (isClosed(values.date)) {
    errors.date = "Le café est fermé ce jour-là. Choisissez une autre date.";
  }

  const time = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(values.heure);
  if (!time) {
    errors.heure = "Choisissez une heure.";
  } else if (!errors.date) {
    const minutes = Number(time[1]) * 60 + Number(time[2]);
    const hours = openingHours[weekdayOf(values.date)];
    const first = hours.open * 60;
    const last = hours.close * 60 - LAST_ARRIVAL;

    if (minutes < first || minutes > last) {
      errors.heure = `Ce jour-là, nous accueillons les réservations de ${formatTime(first)} à ${formatTime(last)}.`;
    } else if (values.date === today.date && minutes <= today.minutes) {
      errors.heure = "Cette heure est passée. Choisissez une heure plus tardive.";
    }
  }

  return errors;
}

/**
 * Enregistre la demande dans data/reservations.jsonl, une ligne par demande.
 * Solution locale : à remplacer avant la mise en ligne, car la plupart des
 * hébergeurs ne conservent pas les fichiers écrits par le site.
 */
export async function saveReservation(values: ReservationValues, now: Date) {
  const folder = path.join(process.cwd(), "data");
  const line = JSON.stringify({ recueLe: now.toISOString(), ...values });

  await mkdir(folder, { recursive: true });
  await appendFile(path.join(folder, "reservations.jsonl"), `${line}\n`, "utf8");
}
