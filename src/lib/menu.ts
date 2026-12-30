import fs from "node:fs";
import path from "node:path";
import { menuImageAlts } from "@/data/menu-images";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  image: string;
  alt: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  intro: string;
  image: string;
  items: MenuItem[];
};

const HEADER = "categorie,nom,description,prix,badge";

const intros: Record<string, string> = {
  "Boissons espresso": "Grains de spécialité, moulus au moment de la commande.",
  Pâtisseries: "Sorties du four le matin. Quand il n'y en a plus, il n'y en a plus.",
  Sandwichs: "Pour un déjeuner léger, sur place ou à emporter.",
  "Boissons fraîches": "Infusées à froid, pressées ou versées sur glace.",
};

export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Découpe une ligne CSV en respectant les guillemets. */
export function parseCsvLine(line: string) {
  const cells: string[] = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (quoted && char === '"' && line[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      cells.push(cell);
      cell = "";
    } else {
      cell += char;
    }
  }

  return [...cells, cell].map((value) => value.trim());
}

/** Lit la carte dans docs/design/menu-items.csv. Une ligne invalide arrête tout. */
export function getMenu(): MenuCategory[] {
  const file = path.join(process.cwd(), "docs/design/menu-items.csv");
  const lines = fs
    .readFileSync(file, "utf8")
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/);

  if (lines[0].trim() !== HEADER) {
    throw new Error(`menu-items.csv : la première ligne doit être « ${HEADER} ».`);
  }

  const categories = new Map<string, MenuCategory>();

  lines.slice(1).forEach((line, index) => {
    if (!line.trim()) return;
    const where = `menu-items.csv, ligne ${index + 2}`;
    const [category, name, description, rawPrice, badge] = parseCsvLine(line);
    const price = Number(rawPrice);

    if (!category || !name || !description || !rawPrice || !(price > 0)) {
      throw new Error(
        `${where} : catégorie, nom, description et prix (ex. 3.80) sont obligatoires.`,
      );
    }

    const id = slugify(name);
    const image = `/images/menu/${id}.jpg`;
    const alt = menuImageAlts[name];
    if (!alt || !fs.existsSync(path.join(process.cwd(), "public", image))) {
      throw new Error(
        `${where} : ajoutez public${image} et son texte dans src/data/menu-images.ts pour « ${name} ».`,
      );
    }

    if (!categories.has(category)) {
      const categoryId = slugify(category);
      categories.set(category, {
        id: categoryId,
        name: category,
        intro: intros[category] ?? "",
        image: `/images/categorie-${categoryId}.jpg`,
        items: [],
      });
    }

    categories
      .get(category)!
      .items.push({ id, name, description, price, badge: badge || undefined, image, alt });
  });

  return [...categories.values()];
}

export function getPopularItems() {
  return getMenu()
    .flatMap(({ items }) => items)
    .filter(({ badge }) => badge === "Populaire");
}

const euros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

export function formatPrice(price: number) {
  return euros.format(price);
}
