import type { Metadata } from "next";
import { CategoryNav } from "@/components/menu/category-nav";
import { MenuCategory } from "@/components/menu/menu-category";
import { getMenu } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Boissons espresso, pâtisseries, sandwichs et boissons fraîches : toute la carte de Coffee-Corner.",
};

export default function MenuPage() {
  const categories = getMenu();

  return (
    <>
      <div className="mx-auto max-w-site px-gutter pt-8 pb-12 md:text-center">
        <h1 className="text-display">Le menu</h1>
        <p className="mt-4 max-w-[50ch] text-lead text-content-muted md:mx-auto">
          Prenez votre temps. Pour les allergies, demandez-nous avant de
          commander.
        </p>
      </div>
      <CategoryNav categories={categories} />
      {categories.map((category, index) => (
        <MenuCategory key={category.id} {...category} first={index === 0} />
      ))}
    </>
  );
}
