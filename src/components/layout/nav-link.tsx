"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
};

export function NavLink({ href, children, onClick }: NavLinkProps) {
  const active = usePathname() === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className="inline-flex min-h-11 items-center font-ui text-body underline-offset-8 transition-colors hover:text-highlight aria-[current=page]:text-highlight aria-[current=page]:underline"
    >
      {children}
    </Link>
  );
}
