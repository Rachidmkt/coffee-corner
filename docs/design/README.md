# Système de design Coffee

| Fichier | Contenu |
|---|---|
| [style-guide.md](style-guide.md) | Direction, couleurs, typographie, mise en page, images, ton |
| [tokens.css](tokens.css) | Les valeurs, au format Tailwind CSS v4. Source unique |
| [components.md](components.md) | Spécifications et code des composants |
| [preview/guide.html](preview/guide.html) | Aperçu des tokens et des états, à ouvrir dans le navigateur |
| [preview/accueil.html](preview/accueil.html) | Page d'accueil assemblée |
| [ref/](ref/) | Maquettes de référence |

Les aperçus lisent `tokens.css` : changez une valeur de `:root`, rechargez, le résultat s'affiche. Leur structure HTML est en revanche une capture des premiers composants : pour l'état actuel, regardez le site.

## Intégration

Le système est branché dans `src/` depuis le 30 décembre 2026. Pour mémoire, voici les deux fichiers qui le relient.

```css
/* src/app/globals.css */
@import "tailwindcss" source("../");
@import "../../docs/design/tokens.css";
```

`source("../")` limite Tailwind au dossier `src`. Sans cela, il lirait aussi les exemples de cette documentation et générerait leurs classes.

```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import { Merriweather, Poppins } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ReservationDialog } from "@/components/reservation/reservation-dialog";
import "./globals.css";

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: { default: "Coffee-Corner", template: "%s | Coffee-Corner" },
  description:
    "Café de quartier : café de spécialité, pâtisseries fraîches, déjeuners légers et soirées micro ouvert.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${merriweather.variable} ${poppins.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-surface focus:p-4"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <ReservationDialog />
      </body>
    </html>
  );
}
```

`next/font` héberge les polices avec le site : le navigateur du visiteur ne contacte pas Google.

`tokens.css` supprime la palette par défaut de Tailwind (`zinc`, `black`…) : seules les couleurs du système existent.

## À fournir avant la mise en ligne

- Logo définitif (le médaillon est provisoire)
- Vérification des photos du site ([crédits](../credits-photos.md)). Celles des aperçus viennent de la maquette de référence et ne doivent pas être publiées
- Horaires, adresse, carte et prix réels. Ceux des aperçus sont des exemples
