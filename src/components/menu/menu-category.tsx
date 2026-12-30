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
