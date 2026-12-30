"use server";

import { formatDate } from "@/lib/dates";
import {
  reservationFields,
  saveReservation,
  validateReservation,
  type ReservationErrors,
  type ReservationValues,
} from "@/lib/reservations";

export type ReservationState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: ReservationErrors;
  values?: ReservationValues;
};

export async function reserve(formData: FormData): Promise<ReservationState> {
  const values = Object.fromEntries(
    reservationFields.map((field) => {
      const value = formData.get(field);
      return [field, typeof value === "string" ? value.trim() : ""];
    }),
  ) as ReservationValues;

  const now = new Date();
  const errors = validateReservation(values, now);

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "La demande n'est pas partie. Corrigez les champs signalés.",
      errors,
      values,
    };
  }

  try {
    await saveReservation(values, now);
  } catch (error) {
    console.error("Réservation non enregistrée", error);
    return {
      status: "error",
      message:
        "La demande n'a pas pu être enregistrée. Réessayez dans un instant.",
      values,
    };
  }

  const guests = Number(values.personnes);
  return {
    status: "success",
    message: `Demande envoyée pour le ${formatDate(values.date)} à ${values.heure.replace(":", " h ")}, ${guests} ${guests > 1 ? "personnes" : "personne"}. Votre table sera réservée quand nous vous aurons répondu.`,
  };
}
