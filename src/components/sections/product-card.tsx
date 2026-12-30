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
