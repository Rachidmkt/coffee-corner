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
