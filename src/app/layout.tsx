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
