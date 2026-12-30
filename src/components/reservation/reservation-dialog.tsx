"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { reserve, type ReservationState } from "@/app/actions/reserve";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormMessage } from "@/components/ui/form-message";
import { SubmitButton } from "@/components/ui/submit-button";

export const RESERVATION_DIALOG_ID = "reservation";

const initialState: ReservationState = { status: "idle" };

export function ReservationDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, submit] = useActionState(
    // Sans données, l'action remet le formulaire à zéro.
    async (_: ReservationState, formData: FormData | null) =>
      formData ? reserve(formData) : initialState,
    initialState,
  );
  const { status, message, errors, values } = state;
  const sent = status === "success";

  useEffect(() => {
    // Après l'envoi : premier champ à corriger, ou bouton Fermer si tout va bien.
    if (status === "idle") return;
    dialog.current
      ?.querySelector<HTMLElement>(
        status === "error" ? '[aria-invalid="true"]' : "#reservation-fermer",
      )
      ?.focus();
  }, [state, status]);

  function handleClose() {
    if (sent) startTransition(() => submit(null));
  }

  return (
    <dialog
      ref={dialog}
      id={RESERVATION_DIALOG_ID}
      aria-labelledby="reservation-titre"
      onClose={handleClose}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(36rem,calc(100%-2rem))] overflow-y-auto overscroll-contain border border-line bg-surface p-6 text-content backdrop:bg-surface/85 sm:p-8"
    >
      <div className="flex items-center justify-between gap-6">
        <h2 id="reservation-titre" className="text-heading">
          Réserver une table
        </h2>
        <Button
          id="reservation-fermer"
          variant="secondary"
          onClick={() => dialog.current?.close()}
        >
          Fermer
        </Button>
      </div>

      <div className={message ? "mt-6" : ""}>
        <FormMessage tone={status === "error" ? "danger" : "success"}>
          {message}
        </FormMessage>
      </div>

      {sent ? null : (
        <form action={submit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field
              id="reservation-nom"
              name="nom"
              label="Nom"
              autoComplete="name"
              required
              defaultValue={values?.nom}
              error={errors?.nom}
            />
          </div>
          <Field
            id="reservation-email"
            name="email"
            type="email"
            label="E-mail"
            autoComplete="email"
            required
            defaultValue={values?.email}
            error={errors?.email}
          />
          <Field
            id="reservation-telephone"
            name="telephone"
            type="tel"
            label="Téléphone"
            autoComplete="tel"
            required
            defaultValue={values?.telephone}
            error={errors?.telephone}
          />
          <div className="sm:col-span-2">
            <Field
              id="reservation-personnes"
              name="personnes"
              type="number"
              inputMode="numeric"
              min={1}
              max={12}
              label="Nombre de personnes"
              hint="De 1 à 12."
              required
              defaultValue={values?.personnes ?? "2"}
              error={errors?.personnes}
            />
          </div>
          <Field
            id="reservation-date"
            name="date"
            type="date"
            label="Date"
            required
            defaultValue={values?.date}
            error={errors?.date}
          />
          <Field
            id="reservation-heure"
            name="heure"
            type="time"
            label="Heure"
            required
            defaultValue={values?.heure}
            error={errors?.heure}
          />
          <p className="font-ui text-small text-content-muted sm:col-span-2">
            Tous les champs sont obligatoires. Vos coordonnées servent uniquement
            à répondre à cette demande.
          </p>
          <div className="sm:col-span-2">
            <SubmitButton>Envoyer la demande</SubmitButton>
          </div>
        </form>
      )}
    </dialog>
  );
}
