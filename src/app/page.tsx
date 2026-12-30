import { ReservationButton } from "@/components/reservation/reservation-button";
import { EventList } from "@/components/sections/event-list";
import { Hero } from "@/components/sections/hero";
import { InfoPanel } from "@/components/sections/info-panel";
import { PopularItems } from "@/components/sections/popular-items";
import { StoryPanel } from "@/components/sections/story-panel";
import { ButtonLink } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <Hero
        title="Votre table est au coin de la rue"
        description="Café de spécialité, pâtisseries fraîches et déjeuners légers, dans un quartier où l'on finit par se connaître."
        image="/images/hero.jpg"
        actions={
          <>
            <ReservationButton />
            <ButtonLink href="/menu" variant="secondary">
              Voir le menu
            </ButtonLink>
          </>
        }
      >
        <InfoPanel
          items={[
            { value: "Dès 8 h", label: "En semaine" },
            { value: "Vendredi soir", label: "Micro ouvert" },
            { value: "Samedi matin", label: "Dégustation" },
          ]}
        />
      </Hero>
      <PopularItems />
      <EventList />
      <StoryPanel
        title="Deux voisins, une vieille machine"
        text="Coffee-Corner a commencé par une panne de cafetière et un escalier partagé. Inès et Karim vous racontent la suite."
        action={
          <ButtonLink href="/a-propos">Lire notre histoire</ButtonLink>
        }
        image={{
          src: "/images/salle.jpg",
          alt: "Tables en bois et chaises cannées près de grandes fenêtres, lampes allumées",
        }}
      />
    </>
  );
}
