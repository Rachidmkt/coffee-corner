import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { OffsetFrame } from "@/components/ui/offset-frame";

type StoryPanelProps = {
  title: string;
  text: string;
  action: ReactNode;
  image: { src: StaticImageData | string; alt: string };
};

export function StoryPanel({ title, text, action, image }: StoryPanelProps) {
  return (
    <section className="mx-auto max-w-site px-gutter py-section">
      <OffsetFrame className="mt-frame ml-frame">
        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1fr_18rem] md:gap-12">
          <div>
            <h2 className="text-title text-balance">{title}</h2>
            <p className="mt-5 max-w-[58ch] text-lead text-content-muted">{text}</p>
            <div className="mt-8">{action}</div>
          </div>
          <div className="relative z-10 -mb-14 aspect-4/5 w-56 justify-self-end self-end md:-mt-20 md:-mb-20 md:w-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 288px, 224px"
              className="object-cover"
            />
          </div>
        </div>
      </OffsetFrame>
    </section>
  );
}
