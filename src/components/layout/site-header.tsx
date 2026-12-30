import Link from "next/link";
import { ReservationButton } from "@/components/reservation/reservation-button";
import { Logo } from "@/components/ui/logo";
import { navigation } from "@/lib/navigation";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

export function SiteHeader() {
  return (
    <header className="relative z-10 mx-auto flex h-header w-full max-w-site items-center justify-between gap-6 px-gutter">
      <Link href="/" className="flex items-center gap-3 rounded-control text-lead">
        <Logo />
        Coffee-Corner
        <span className="sr-only">, retour à l&apos;accueil</span>
      </Link>
      <div className="hidden items-center gap-8 md:flex">
        <nav aria-label="Navigation principale" className="flex gap-8">
          {navigation.map(({ href, label }) => (
            <NavLink key={href} href={href}>
              {label}
            </NavLink>
          ))}
        </nav>
        <ReservationButton variant="secondary" />
      </div>
      <MobileMenu />
    </header>
  );
}
