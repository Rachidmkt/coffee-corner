"use client";

import { useRef } from "react";
import { ReservationButton } from "@/components/reservation/reservation-button";
import { Button } from "@/components/ui/button";
import { navigation } from "@/lib/navigation";
import { NavLink } from "./nav-link";

export function MobileMenu() {
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();

  return (
    <div className="md:hidden">
      <Button variant="secondary" popoverTarget="menu-mobile">
        Navigation
      </Button>
      <div
        ref={menu}
        id="menu-mobile"
        popover="auto"
        className="fixed inset-x-0 top-0 m-0 w-full max-w-none bg-surface-field px-gutter py-6 text-content backdrop:bg-surface/80"
      >
        <div className="flex items-start justify-between gap-6">
          <nav aria-label="Menu mobile">
            <ul className="space-y-2">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <NavLink href={href} onClick={close}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            variant="secondary"
            popoverTarget="menu-mobile"
            popoverTargetAction="hide"
          >
            Fermer
          </Button>
        </div>
        <ReservationButton className="mt-4" />
      </div>
    </div>
  );
}
