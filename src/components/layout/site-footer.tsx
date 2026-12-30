import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { address, displayHours } from "@/data/cafe";
import { navigation } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-site gap-10 px-gutter py-12 md:grid-cols-[1fr_auto_1fr]">
        <section aria-labelledby="horaires">
          <h2 id="horaires" className="text-heading">
            Horaires
          </h2>
          <dl className="mt-4 space-y-3">
            {displayHours.map(({ days, time }) => (
              <div key={days}>
                <dt className="text-small text-content-muted">{days}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="flex flex-col gap-3 max-md:order-first md:items-center">
          <Logo className="size-18" />
          <p className="text-lead">Coffee-Corner</p>
          {address ? <address className="not-italic">{address}</address> : null}
        </div>
        <nav aria-labelledby="pages" className="md:justify-self-end">
          <h2 id="pages" className="text-heading">
            Pages
          </h2>
          <ul className="mt-2">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center transition-colors hover:text-highlight"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
