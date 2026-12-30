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
