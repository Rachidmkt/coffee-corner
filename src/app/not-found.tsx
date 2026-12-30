import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-site px-gutter py-section">
      <h1 className="max-w-[16ch] text-display text-balance">
        Cette page n&apos;existe pas
      </h1>
      <p className="mt-6 max-w-[58ch] text-lead text-content-muted">
        L&apos;adresse a peut-être changé. Le menu, lui, est toujours là.
      </p>
      <ButtonLink href="/menu" className="mt-8">
        Voir le menu
      </ButtonLink>
    </div>
  );
}
