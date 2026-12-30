# Spécifications des composants

Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Chaque bloc `tsx` commence par le chemin où créer le fichier et peut être copié tel quel, une fois l'[intégration](README.md#intégration) faite.

**Règles communes**

- Server Component par défaut. Seuls `NavLink`, `MobileMenu`, `SubmitButton`, `ReservationButton` et `ReservationDialog` portent `"use client"`.
- Uniquement des classes issues de [tokens.css](tokens.css). Aucune couleur hexadécimale dans un composant.
- Zone tactile d'au moins 44 px (`min-h-11`, `size-11`).
- `className` sert à placer un composant (marge, grille), jamais à changer ses couleurs.
- Le focus visible est global : ne jamais écrire `outline-none`.

| Composant | Rôle | Type |
|---|---|---|
| [Button](#button) | Action ou lien principal | Serveur |
| [OffsetFrame](#offsetframe) | Double cadre décalé, signature du site | Serveur |
| [Logo](#logo) | Médaillon | Serveur |
| [Navigation](#navigation) | En-tête, liens, menu mobile | Serveur + client |
| [Hero](#hero) | Ouverture de l'accueil | Serveur |
| [InfoPanel](#infopanel) | Deux ou trois faits pratiques | Serveur |
| [StoryPanel](#storypanel) | Récit encadré avec une photo | Serveur |
| [SectionHeading](#sectionheading) | Titre de section centré | Serveur |
| [ProductCard](#productcard) | Boisson et prix | Serveur |
| [Badge](#badge) | Distinction d'un article | Serveur |
| [Page menu](#page-menu) | Catégories et articles de la carte | Serveur |
| [EventList](#eventlist) | Affiches des prochains événements | Serveur |
| [Réservation](#réservation) | Bouton et fenêtre de demande | Client |
| [Formulaire](#formulaire) | Champs, envoi, message | Serveur + client |
| [SiteFooter](#sitefooter) | Horaires, liens, réseaux | Serveur |

## Button

Le rouille est réservé aux actions : un seul bouton `primary` par section.

| Variante | Quand | Repos | Survol | Pression |
|---|---|---|---|---|
| `primary` | L'action attendue | `accent` | `accent-hover` | `accent-active` |
| `secondary` | Une alternative à côté | contour `line-strong` | contour et texte `highlight` | idem survol |

Désactivé : opacité 60 %, curseur interdit. `ButtonLink` navigue, `Button` agit : ne pas mettre un `onClick` de navigation sur `Button`. Le libellé dit ce qui se passe (« Voir le menu », pas « En savoir plus »).

```tsx
// src/components/ui/button.tsx
import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-control px-5 py-2.5 font-ui text-body font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-content enabled:hover:bg-accent-hover enabled:active:bg-accent-active [a&]:hover:bg-accent-hover [a&]:active:bg-accent-active",
  secondary:
    "border border-line-strong text-content enabled:hover:border-highlight enabled:hover:text-highlight [a&]:hover:border-highlight [a&]:hover:text-highlight",
};

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}
```

## OffsetFrame

L'élément que l'on retient. Deux rectangles à angles droits, décalés de `frame` (8 à 14 px selon l'écran).

| Variante | Aspect | Usage |
|---|---|---|
| `outline` | Cadre blanc, second cadre gris décalé en haut à gauche | StoryPanel |
| `filled` | Panneau gris plein, cadre fin décalé en bas à gauche | InfoPanel |

Deux cadres au maximum par page, sinon l'effet disparaît. Jamais d'arrondi, jamais d'ombre, jamais autour d'une carte produit. Le second cadre est décoratif, donc masqué aux lecteurs d'écran.

```tsx
// src/components/ui/offset-frame.tsx
import type { ReactNode } from "react";

type OffsetFrameProps = {
  variant?: "outline" | "filled";
  className?: string;
  children: ReactNode;
};

export function OffsetFrame({
  variant = "outline",
  className = "",
  children,
}: OffsetFrameProps) {
  const filled = variant === "filled";

  return (
    <div className={`relative ${className}`}>
      <div
        className={
          filled ? "bg-surface-panel" : "border-2 border-content bg-surface"
        }
      >
        {children}
      </div>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -translate-x-frame border ${
          filled
            ? "translate-y-frame border-content"
            : "-translate-y-frame border-line-strong"
        }`}
      />
    </div>
  );
}
```

## Logo

Médaillon brun `emblem`, tasse blanche, vapeur cuivre. Tailles : 48 px dans l'en-tête, 72 px dans le pied de page. Le SVG est décoratif : le nom accessible vient du lien ou du texte qui l'entoure. C'est un tracé provisoire, à remplacer par le logo définitif.

```tsx
// src/components/ui/logo.tsx
export function Logo({ className = "size-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="24" className="fill-emblem" />
      <path
        d="M20 20c-3-3 2-5 0-9m5 9c-3-3 2-5 0-9"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="stroke-highlight"
      />
      <path
        d="M14 23h18v2h2.5a3.5 3.5 0 0 1 0 7H31a7 7 0 0 1-5 2h-6a6 6 0 0 1-6-6zm18 4v3h2.5a1.5 1.5 0 0 0 0-3zM12 35.5h23c-1 1.7-3 2-5 2H17c-2 0-4-.3-5-2z"
        className="fill-content"
      />
    </svg>
  );
}
```

## Navigation

À partir de `md` : médaillon et nom à gauche, liens et réservation à droite. En dessous : médaillon et nom, puis bouton « Navigation », pour ne pas confondre avec la page Menu. La référence centrait le médaillon entre quatre liens ; avec trois pages et un bouton de réservation, cet équilibre ne tenait plus.

- Page active : `aria-current="page"`, texte `highlight` et soulignement. La couleur seule ne suffit pas.
- Le menu mobile utilise l'API native `popover` : Échap et clic extérieur ferment sans code. Ne pas poser `flex` ou `grid` sur l'élément `popover` lui-même, cela le rendrait toujours visible.
- `NavLink` lit l'URL avec `usePathname`. Sur une route à paramètres (`/carte/[slug]`), Cache Components peut exiger d'entourer l'en-tête d'un `<Suspense>`.

```tsx
// src/lib/navigation.ts
export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "Menu" },
  { href: "/a-propos", label: "À propos" },
] as const;
```

```tsx
// src/components/layout/nav-link.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
};

export function NavLink({ href, children, onClick }: NavLinkProps) {
  const active = usePathname() === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className="inline-flex min-h-11 items-center font-ui text-body underline-offset-8 transition-colors hover:text-highlight aria-[current=page]:text-highlight aria-[current=page]:underline"
    >
      {children}
    </Link>
  );
}
```

```tsx
// src/components/layout/mobile-menu.tsx
"use client";

import { useRef } from "react";
import { ReservationButton } from "@/components/reservation/reservation-button";
import { Button } from "@/components/ui/button";
import { navigation } from "@/lib/navigation";
import { NavLink } from "./nav-link";

export function MobileMenu() {
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();

  return (
    <div className="md:hidden">
      <Button variant="secondary" popoverTarget="menu-mobile">
        Navigation
      </Button>
      <div
        ref={menu}
        id="menu-mobile"
        popover="auto"
        className="fixed inset-x-0 top-0 m-0 w-full max-w-none bg-surface-field px-gutter py-6 text-content backdrop:bg-surface/80"
      >
        <div className="flex items-start justify-between gap-6">
          <nav aria-label="Menu mobile">
            <ul className="space-y-2">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <NavLink href={href} onClick={close}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            variant="secondary"
            popoverTarget="menu-mobile"
            popoverTargetAction="hide"
          >
            Fermer
          </Button>
        </div>
        <ReservationButton className="mt-4" />
      </div>
    </div>
  );
}
```

```tsx
// src/components/layout/site-header.tsx
import Link from "next/link";
import { ReservationButton } from "@/components/reservation/reservation-button";
import { Logo } from "@/components/ui/logo";
import { navigation } from "@/lib/navigation";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

export function SiteHeader() {
  return (
    <header className="relative z-10 mx-auto flex h-header w-full max-w-site items-center justify-between gap-6 px-gutter">
      <Link href="/" className="flex items-center gap-3 rounded-control text-lead">
        <Logo />
        Coffee-Corner
        <span className="sr-only">, retour à l&apos;accueil</span>
      </Link>
      <div className="hidden items-center gap-8 md:flex">
        <nav aria-label="Navigation principale" className="flex gap-8">
          {navigation.map(({ href, label }) => (
            <NavLink key={href} href={href}>
              {label}
            </NavLink>
          ))}
        </nav>
        <ReservationButton variant="secondary" />
      </div>
      <MobileMenu />
    </header>
  );
}
```

## Hero

La photo occupe toute la largeur et passe sous l'en-tête (`-mt-header`). Texte à gauche, matière à droite.

- Photo horizontale à fond sombre, sujet au centre ou à droite, 2000 px de large au minimum. À partir de `lg`, elle occupe les trois quarts droits et se fond dans `surface` à gauche.
- Un second dégradé, en haut, garde l'en-tête lisible quand la photo est claire. En dessous de `lg`, un voile couvre toute l'image.
- `actions` : un bouton `primary`, un `secondary` au plus.
- `preload` sur cette image seulement (`priority` est déprécié depuis Next.js 16).
- `alt=""` : la photo est une ambiance, le titre porte le sens.

```tsx
// src/components/sections/hero.tsx
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type HeroProps = {
  title: string;
  description: string;
  actions: ReactNode;
  image: StaticImageData | string;
  children?: ReactNode;
};

export function Hero({ title, description, actions, image, children }: HeroProps) {
  return (
    <section className="relative isolate -mt-header overflow-hidden pt-header">
      <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-3/4">
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 75vw, 100vw"
          className="object-cover object-[60%_60%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-surface/75 lg:bg-transparent lg:bg-linear-to-r lg:from-surface lg:from-30% lg:to-transparent lg:to-75%"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-surface/90 from-40% to-transparent max-md:hidden"
      />
      <div className="mx-auto max-w-site px-gutter pt-12 pb-20 md:pt-20">
        <h1 className="max-w-[13ch] text-display text-balance">{title}</h1>
        <p className="mt-6 max-w-[40ch] text-lead">{description}</p>
        <div className="mt-8 flex flex-wrap gap-4">{actions}</div>
        {children ? <div className="mt-14 md:mt-20">{children}</div> : null}
      </div>
    </section>
  );
}
```

## InfoPanel

Reprend la place des « 50+ / 30+ / 9K+ » de la référence, avec des faits utiles et vérifiables : heure de fermeture, adresse, nombre réel de boissons. Jamais de statistique inventée. Deux ou trois éléments, valeur courte (12 caractères environ).

```tsx
// src/components/sections/info-panel.tsx
import { OffsetFrame } from "@/components/ui/offset-frame";

type InfoPanelProps = { items: { value: string; label: string }[] };

export function InfoPanel({ items }: InfoPanelProps) {
  return (
    <OffsetFrame variant="filled" className="ml-frame w-fit max-w-full">
      <dl className="flex flex-col gap-x-12 gap-y-4 px-8 pt-6 pb-5 sm:flex-row">
        {items.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-small">{label}</dt>
            <dd className="text-heading font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </OffsetFrame>
  );
}
```

## StoryPanel

Le récit dans le double cadre ; une photo verticale déborde du cadre. Elle a sa propre colonne et ne touche jamais le texte.

- Photo 4:5, angles droits, 800 px de large au minimum. Pas de détourage.
- Mobile : la photo passe sous le texte et déborde en bas seulement.

```tsx
// src/components/sections/story-panel.tsx
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { OffsetFrame } from "@/components/ui/offset-frame";

type StoryPanelProps = {
  title: string;
  text: string;
  action: ReactNode;
  image: { src: StaticImageData | string; alt: string };
};

export function StoryPanel({ title, text, action, image }: StoryPanelProps) {
  return (
    <section className="mx-auto max-w-site px-gutter py-section">
      <OffsetFrame className="mt-frame ml-frame">
        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1fr_18rem] md:gap-12">
          <div>
            <h2 className="text-title text-balance">{title}</h2>
            <p className="mt-5 max-w-[58ch] text-lead text-content-muted">{text}</p>
            <div className="mt-8">{action}</div>
          </div>
          <div className="relative z-10 -mb-14 aspect-4/5 w-56 justify-self-end self-end md:-mt-20 md:-mb-20 md:w-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 288px, 224px"
              className="object-cover"
            />
          </div>
        </div>
      </OffsetFrame>
    </section>
  );
}
```

## SectionHeading

Centré, réservé aux sections qui présentent une collection. Pas de surtitre au-dessus.

```tsx
// src/components/ui/section-heading.tsx
type SectionHeadingProps = { id?: string; title: string; description?: string };

export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-[60ch] text-center">
      <h2 id={id} className="text-title text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-body text-content-muted">{description}</p>
      ) : null}
    </div>
  );
}
```

## ProductCard

Photo 3:4, bandeau `surface-bar` en bas : nom à gauche, prix à droite. C'est le seul élément à grands arrondis (`rounded-card`).

- `price` est un nombre en euros ; l'affichage passe par `Intl` (« 3,50 € »).
- Un nom long passe à la ligne, le prix ne se coupe jamais.
- `className` fixe le format (`aspect-3/4` par défaut, `aspect-4/3` pour une grande carte) ; `sizes` doit suivre.
- Réservée à l'accueil : deux grandes cartes puis trois petites. La page Menu utilise `MenuItem`.

```tsx
// src/components/sections/product-card.tsx
import Image, { type StaticImageData } from "next/image";
import { formatPrice } from "@/lib/menu";

export type Product = {
  name: string;
  price: number;
  image: StaticImageData | string;
  alt: string;
};

type ProductCardProps = Product & { className?: string; sizes?: string };

export function ProductCard({
  name,
  price,
  image,
  alt,
  className = "aspect-3/4",
  sizes = "(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw",
}: ProductCardProps) {
  return (
    <article
      className={`relative overflow-hidden rounded-card bg-surface-field ${className}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-4 bg-surface-bar/95 px-5 py-4">
        <h3 className="text-lead">{name}</h3>
        <p className="shrink-0 text-lead font-bold">
          {formatPrice(price)}
        </p>
      </div>
    </article>
  );
}
```

```tsx
// src/components/sections/popular-items.tsx
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPopularItems } from "@/lib/menu";
import { ProductCard } from "./product-card";

/** Deux grandes cartes, puis trois plus petites. */
export function PopularItems() {
  const items = getPopularItems().slice(0, 5);
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="populaires"
      className="mx-auto max-w-site px-gutter py-section"
    >
      <SectionHeading
        id="populaires"
        title="Les plus populaires"
        description="Première visite ? Commencez par là."
      />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {items.map(({ id, name, price, image, alt }, index) => (
          <li
            key={id}
            className={`${index < 2 ? "lg:col-span-3" : "lg:col-span-2"} sm:max-lg:last:odd:col-span-2`}
          >
            <ProductCard
              name={name}
              price={price}
              image={image}
              alt={alt}
              className={index < 2 ? "aspect-4/3" : "aspect-4/3 lg:aspect-square"}
              sizes={
                index < 2
                  ? "(min-width: 1024px) 540px, (min-width: 640px) 50vw, 100vw"
                  : undefined
              }
            />
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <ButtonLink href="/menu" variant="secondary">
          Voir tout le menu
        </ButtonLink>
      </div>
    </section>
  );
}
```

## Badge

Contour et texte `highlight`, jamais `accent` : un badge n'est pas une action. Un seul par article. Valeurs actuelles : Populaire, Coup de cœur de la maison, Nouveau.

```tsx
// src/components/ui/badge.tsx
export function Badge({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-control border border-highlight px-2.5 py-0.5 font-ui text-small text-highlight">
      {children}
    </span>
  );
}
```

## Page menu

Se lit comme une carte imprimée. Les données viennent de `docs/design/menu-items.csv` par `getMenu()` ; un article sans photo ou une ligne invalide arrête la compilation avec un message précis.

- `CategoryNav` : reste en haut au défilement, défile horizontalement sur mobile.
- `MenuCategory` : bandeau photo fondu dans `surface`, titre, une phrase, puis deux colonnes à partir de `lg`.
- `MenuItem` : photo carrée, nom, ligne pointillée, prix, description, badge facultatif.

```tsx
// src/components/menu/category-nav.tsx
type CategoryNavProps = { categories: { id: string; name: string }[] };

export function CategoryNav({ categories }: CategoryNavProps) {
  return (
    <nav
      aria-label="Catégories du menu"
      className="sticky top-0 z-10 border-y border-line bg-surface"
    >
      <ul className="mx-auto flex max-w-site gap-x-2 overflow-x-auto scroll-px-gutter px-gutter py-1.5 md:justify-center">
        {categories.map(({ id, name }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              className="inline-flex min-h-11 items-center px-3 font-ui text-body transition-colors hover:text-highlight focus-visible:-outline-offset-2"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

```tsx
// src/components/menu/menu-category.tsx
import Image from "next/image";
import type { MenuCategory as Category } from "@/lib/menu";
import { MenuItem } from "./menu-item";

/** Cadrage du bandeau quand le sujet n'est pas au centre de la photo. */
const focus: Record<string, string> = {
  sandwichs: "object-[50%_82%]",
};

type MenuCategoryProps = Category & { first?: boolean };

export function MenuCategory({
  id,
  name,
  intro,
  image,
  items,
  first,
}: MenuCategoryProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="scroll-mt-14">
      <div className="relative isolate flex h-72 items-end overflow-hidden md:h-96">
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          loading={first ? "eager" : "lazy"}
          className={`-z-20 object-cover ${focus[id] ?? "object-[50%_55%]"}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-surface from-10% via-surface/70 via-45% to-surface/10"
        />
        <div className="mx-auto w-full max-w-site px-gutter pb-6">
          <h2 id={`${id}-titre`} className="text-title">
            {name}
          </h2>
          {intro ? <p className="mt-2 text-lead">{intro}</p> : null}
        </div>
      </div>
      <ul className="relative mx-auto -mt-px grid max-w-site gap-x-16 gap-y-10 px-gutter pt-8 pb-section lg:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <MenuItem {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
```

```tsx
// src/components/menu/menu-item.tsx
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { formatPrice, type MenuItem as Item } from "@/lib/menu";

export function MenuItem({ name, description, price, badge, image, alt }: Item) {
  return (
    <article className="flex gap-5">
      <Image
        src={image}
        alt={alt}
        width={224}
        height={224}
        sizes="112px"
        className="size-24 shrink-0 rounded-control object-cover sm:size-28"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="text-lead font-bold">{name}</h3>
          <span
            aria-hidden="true"
            className="min-w-4 flex-1 border-b max-sm:invisible border-dotted border-line-strong"
          />
          <p className="shrink-0 text-lead">{formatPrice(price)}</p>
        </div>
        <p className="mt-1 text-body text-content-muted">{description}</p>
        {badge ? (
          <p className="mt-2">
            <Badge>{badge}</Badge>
          </p>
        ) : null}
      </div>
    </article>
  );
}
```

## EventList

Une affiche par rendez-vous, le plus proche d'abord. Un événement qui se répète n'apparaît qu'une fois : ses dates suivantes tiennent sur une ligne.

- **Feuille de calendrier** : accrochée en haut de l'affiche, fond `content`, texte `surface`. Jour, date, mois, puis l'heure sous un trait pointillé. C'est elle qui signale un événement ; ne pas l'utiliser ailleurs.
- **Photo** : une par événement, montrée sans voile. Seul le bas se fond dans `surface-field` pour porter le titre.
- **Angles droits**, pour ne pas confondre avec les cartes produit. Pas de cadre décalé.
- **Bouton** `secondary` : « Réserver pour le 8 janvier » ouvre la réservation avec la date et l'heure déjà remplies.
- Deux colonnes à partir de `md`. Sans date à venir : une phrase.

Les événements, leurs photos et les jours de fermeture sont dans `src/data/cafe.ts`. La date est lue à chaque visite (`await io()` sous `<Suspense>`), avec une hauteur minimale réservée pour éviter un saut de page.

```tsx
// src/components/sections/event-list.tsx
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
```

## Réservation

Une seule fenêtre `<dialog>` dans `layout.tsx`, ouverte par n'importe quel `ReservationButton`. Pas de cadre décalé dans la fenêtre.

| Moment | Comportement |
|---|---|
| Ouverture | focus sur le nom, dates passées désactivées |
| Erreur | saisie conservée, message par champ, focus sur le premier champ à corriger |
| Envoi réussi | le formulaire laisse place au récapitulatif, focus sur « Fermer » |
| Fermeture | bouton ou Échap ; le formulaire est remis à zéro après un envoi réussi |

Le texte parle de « demande » tant que le café n'a pas répondu : ne pas écrire « réservation confirmée ».

```tsx
// src/components/reservation/reservation-button.tsx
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
```

```tsx
// src/components/reservation/reservation-dialog.tsx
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
```

## Formulaire

Absent de la référence, nécessaire à la page Contact.

| État | Traitement |
|---|---|
| Repos | fond `surface-field`, contour `line-strong` |
| Focus | anneau `highlight` global |
| Erreur | contour et message `danger`, `aria-invalid`, message relié au champ |
| Envoi | bouton désactivé, libellé « Envoi en cours… » |
| Résultat | `FormMessage`, annoncé par les lecteurs d'écran |

Libellé toujours visible, jamais remplacé par un placeholder. Une erreur dit quoi faire : « Saisissez une adresse e-mail complète, par exemple nom@domaine.fr ».

`FormMessage` doit rester monté en permanence : une zone `role="status"` insérée en même temps que son texte n'est pas toujours lue.

```tsx
// src/components/ui/field.tsx
import type { ComponentProps } from "react";

type Shared = { id: string; label: string; hint?: string; error?: string };
type FieldProps = Shared &
  (
    | ({ multiline?: false } & ComponentProps<"input">)
    | ({ multiline: true } & ComponentProps<"textarea">)
  );

const control =
  "mt-2 block min-h-11 w-full rounded-control border border-line-strong bg-surface-field px-4 py-2.5 font-ui text-body text-content aria-invalid:border-danger";

export function Field({ label, hint, error, multiline, ...props }: FieldProps) {
  const { id } = props;
  const describedBy =
    [hint && `${id}-aide`, error && `${id}-erreur`].filter(Boolean).join(" ") ||
    undefined;
  const aria = {
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
  };

  return (
    <div>
      <label htmlFor={id} className="font-ui text-body">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-aide`} className="font-ui text-small text-content-muted">
          {hint}
        </p>
      ) : null}
      {multiline ? (
        <textarea
          rows={5}
          {...(props as ComponentProps<"textarea">)}
          {...aria}
          className={control}
        />
      ) : (
        <input
          {...(props as ComponentProps<"input">)}
          {...aria}
          className={control}
        />
      )}
      {error ? (
        <p id={`${id}-erreur`} className="mt-2 font-ui text-small text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
```

```tsx
// src/components/ui/submit-button.tsx
"use client";

import { useFormStatus } from "react-dom";
import { Button } from "./button";

export function SubmitButton({ children }: { children: string }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Envoi en cours…" : children}
    </Button>
  );
}
```

```tsx
// src/components/ui/form-message.tsx
type FormMessageProps = { tone?: "success" | "danger"; children?: string };

export function FormMessage({ tone = "success", children }: FormMessageProps) {
  return (
    <p
      role="status"
      className={`font-ui text-body ${tone === "success" ? "text-success" : "text-danger"}`}
    >
      {children}
    </p>
  );
}
```

## SiteFooter

Trois colonnes à partir de `md` (horaires, médaillon et nom, pages), une seule en dessous. L'adresse s'affiche dès qu'elle est remplie dans `src/data/cafe.ts`. Les liens légaux et les réseaux sociaux s'ajouteront quand ces pages et comptes existeront.

Ne pas calculer l'année avec `new Date()` : le projet active Cache Components, qui traite l'heure courante comme une donnée dynamique.

```tsx
// src/components/layout/site-footer.tsx
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { address, displayHours } from "@/data/cafe";
import { navigation } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-site gap-10 px-gutter py-12 md:grid-cols-[1fr_auto_1fr]">
        <section aria-labelledby="horaires">
          <h2 id="horaires" className="text-heading">
            Horaires
          </h2>
          <dl className="mt-4 space-y-3">
            {displayHours.map(({ days, time }) => (
              <div key={days}>
                <dt className="text-small text-content-muted">{days}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="flex flex-col gap-3 max-md:order-first md:items-center">
          <Logo className="size-18" />
          <p className="text-lead">Coffee-Corner</p>
          {address ? <address className="not-italic">{address}</address> : null}
        </div>
        <nav aria-labelledby="pages" className="md:justify-self-end">
          <h2 id="pages" className="text-heading">
            Pages
          </h2>
          <ul className="mt-2">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center transition-colors hover:text-highlight"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
```
