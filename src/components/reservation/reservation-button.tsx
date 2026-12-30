"use client";

import type { MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { parisTime } from "@/lib/dates";
import { RESERVATION_DIALOG_ID } from "./reservation-dialog";

type ReservationButtonProps = {
  variant?: "primary" | "secondary";
  className?: string;
  /** Date (AAAA-MM-JJ) et heure (HH:MM) à remplir à l'ouverture. */
  date?: string;
  time?: string;
  children?: string;
};

export function ReservationButton({
  date,
  time,
  children = "Réserver une table",
  ...props
}: ReservationButtonProps) {
  function open(event: MouseEvent<HTMLButtonElement>) {
    // Dans le menu mobile : le fermer d'abord, pour que le focus revienne sur
    // « Navigation » quand la fenêtre se fermera.
    event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover();

    const dialog = document.getElementById(RESERVATION_DIALOG_ID);
    if (!(dialog instanceof HTMLDialogElement)) return;

    // Le calendrier commence aujourd'hui. Fixé à l'ouverture : la page est
    // générée à l'avance et ne connaît pas la date du visiteur.
    const dateInput = dialog.querySelector<HTMLInputElement>('[name="date"]');
    const timeInput = dialog.querySelector<HTMLInputElement>('[name="heure"]');
    dateInput?.setAttribute("min", parisTime(new Date()).date);
    if (dateInput && date) dateInput.value = date;
    if (timeInput && time) timeInput.value = time;
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>('input[name="nom"]')?.focus();
  }

  return (
    <Button {...props} aria-haspopup="dialog" onClick={open}>
      {children}
    </Button>
  );
}
