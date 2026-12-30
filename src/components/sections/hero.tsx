import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type HeroProps = {
  title: string;
  description: string;
  actions: ReactNode;
  image: StaticImageData | string;
  children?: ReactNode;
};

export function Hero({ title, description, actions, image, children }: HeroProps) {
  return (
    <section className="relative isolate -mt-header overflow-hidden pt-header">
      <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-3/4">
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 75vw, 100vw"
          className="object-cover object-[60%_60%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-surface/75 lg:bg-transparent lg:bg-linear-to-r lg:from-surface lg:from-30% lg:to-transparent lg:to-75%"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-surface/90 from-40% to-transparent max-md:hidden"
      />
      <div className="mx-auto max-w-site px-gutter pt-12 pb-20 md:pt-20">
        <h1 className="max-w-[13ch] text-display text-balance">{title}</h1>
        <p className="mt-6 max-w-[40ch] text-lead">{description}</p>
        <div className="mt-8 flex flex-wrap gap-4">{actions}</div>
        {children ? <div className="mt-14 md:mt-20">{children}</div> : null}
      </div>
    </section>
  );
}
