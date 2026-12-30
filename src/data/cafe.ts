// Informations pratiques du café. Horaires et événements : exemples à valider.

type Hours = { open: number; close: number };

/** Horaires par jour, de dimanche (0) à samedi (6), en heures. */
export const openingHours: Record<number, Hours> = {
  0: { open: 9, close: 21 },
  1: { open: 8, close: 21 },
  2: { open: 8, close: 21 },
  3: { open: 8, close: 21 },
  4: { open: 8, close: 21 },
  5: { open: 8, close: 23 },
  6: { open: 9, close: 21 },
};

/** Les mêmes horaires, regroupés pour l'affichage. */
export const displayHours = [
  { days: "Du lundi au jeudi", time: "8 h à 21 h" },
  { days: "Vendredi", time: "8 h à 23 h" },
  { days: "Samedi et dimanche", time: "9 h à 21 h" },
];

/** Fermetures : « MM-JJ » chaque année, ou « AAAA-MM-JJ » une seule fois. */
export const closedDates = ["01-01", "05-01", "12-25"];

/** Adresse affichée dans le pied de page. Rien ne s'affiche tant qu'elle est vide. */
export const address = "";

export type RecurringEvent = {
  id: string;
  weekday: number;
  hour: number;
  minute: number;
  title: string;
  description: string;
  image: string;
  /** Cadrage de la photo (classe Tailwind object-…). */
  imagePosition: string;
};

export const recurringEvents: RecurringEvent[] = [
  {
    id: "micro-ouvert",
    weekday: 5,
    hour: 19,
    minute: 30,
    title: "Soirée micro ouvert",
    description:
      "Chansons, poèmes, histoires : la scène est à vous. Inscription sur place, à partir de 19 h.",
    image: "/images/evenements.jpg",
    imagePosition: "object-[50%_42%]",
  },
  {
    id: "degustation",
    weekday: 6,
    hour: 10,
    minute: 0,
    title: "Dégustation de café",
    description:
      "Plusieurs cafés de spécialité à goûter côte à côte, une cuillère à la main. Débutants bienvenus.",
    image: "/images/degustation.jpg",
    imagePosition: "object-[50%_70%]",
  },
];
