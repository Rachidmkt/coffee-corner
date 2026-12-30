import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ReservationButton } from "@/components/reservation/reservation-button";
import { StoryPanel } from "@/components/sections/story-panel";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "L'histoire d'Inès Morel et Karim Benali, voisins devenus cafetiers.",
};

// Récit et fondateurs fictifs, écrits pour la maquette.
// À remplacer par la véritable histoire avant la mise en ligne.

type ChapterProps = {
  title: string;
  image: { src: string; alt: string };
  reversed?: boolean;
  first?: boolean;
  children: ReactNode;
};

function Chapter({ title, image, reversed, first, children }: ChapterProps) {
  return (
    <section className="mx-auto grid max-w-site items-center gap-8 px-gutter py-12 md:grid-cols-2 md:gap-16">
      <div
        className={`relative aspect-4/3 md:aspect-4/5 ${reversed ? "md:order-last" : ""}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading={first ? "eager" : "lazy"}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 className="text-title text-balance">{title}</h2>
        <div className="mt-5 max-w-[58ch] space-y-4">{children}</div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-site px-gutter pt-8 pb-8 md:pt-16">
        <h1 className="max-w-[16ch] text-display text-balance">
          Tout a commencé par une panne
        </h1>
        <p className="mt-6 max-w-[58ch] text-lead text-content-muted">
          Inès Morel et Karim Benali habitaient le même immeuble depuis trois
          ans sans jamais s&apos;être vraiment parlé. Il a fallu une cafetière
          cassée, un dimanche matin.
        </p>
      </div>

      <Chapter
        first
        title="Le palier du deuxième étage"
        image={{
          src: "/images/portafiltre.jpg",
          alt: "Porte-filtre rempli de grains de café torréfiés",
        }}
      >
        <p>
          Ce matin-là, Inès a sonné chez son voisin pour emprunter une
          cafetière. Karim lui a ouvert avec un moulin à main dans une main et
          une balance dans l&apos;autre. Il a pesé, moulu, versé. Ils ont fini
          la conversation trois heures plus tard, assis dans l&apos;escalier.
        </p>
        <p>
          Elle était pâtissière et se levait à quatre heures pour les autres.
          Lui réparait des machines à café et trouvait qu&apos;on y mettait
          rarement de bons grains. Le dimanche suivant, elle a apporté des
          croissants.
        </p>
      </Chapter>

      <Chapter
        reversed
        title="L'ancienne mercerie"
        image={{
          src: "/images/salle.jpg",
          alt: "Salle du café : tables en bois, chaises cannées et grandes fenêtres",
        }}
      >
        <p>
          Au coin de la rue, la mercerie avait baissé son rideau. Ils passaient
          devant tous les jours. Un soir, Karim a dit : « Si on ne le fait pas,
          quelqu&apos;un va y mettre une agence immobilière. »
        </p>
        <p>
          Ils ont poncé le comptoir eux-mêmes. Les voisins ont prêté des
          chaises, dont certaines ne sont jamais reparties. Le nom est venu
          tout seul : tout le monde disait déjà « on se retrouve au coin ».
        </p>
      </Chapter>

      <Chapter
        title="Un micro, puis des cuillères"
        image={{
          src: "/images/degustation.jpg",
          alt: "Bols de café et cuillères de dégustation sur une table en bois",
        }}
      >
        <p>
          Le premier micro ouvert n&apos;était pas prévu. Un vendredi de pluie,
          un habitué a sorti sa guitare en attendant une éclaircie. Personne
          n&apos;est parti. Depuis, la scène est ouverte tous les vendredis
          soir, aux chanteurs comme aux timides.
        </p>
        <p>
          La dégustation du samedi est née d&apos;une question d&apos;enfant :
          « Pourquoi ça sent le citron, ton café ? » Karim a aligné trois tasses
          pour répondre. Il continue chaque semaine.
        </p>
      </Chapter>

      <StoryPanel
        title="La suite s'écrit avec vous"
        text="Inès est au four dès l'aube, Karim derrière la machine. Passez leur dire bonjour, ou gardez une table pour vendredi."
        action={<ReservationButton />}
        image={{
          src: "/images/categorie-patisseries.jpg",
          alt: "Croissants et viennoiseries sur un comptoir en marbre",
        }}
      />
    </>
  );
}
