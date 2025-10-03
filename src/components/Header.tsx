"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">
          Heiko Polinski
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          {links.map(({ href, label }) => {
            const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={
                  isActive
                    ? "underline underline-offset-4"
                    : "hover:underline underline-offset-4"
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}


