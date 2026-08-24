"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Projects", href: "/homepage" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[color:var(--background)]/90 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4"
      >
        <Link href="/" aria-label="Eric Mondejar home" className="group flex items-center gap-3">
          <span className="relative flex size-10 items-center justify-center rounded-[12px] bg-[var(--foreground)] text-[11px] font-bold tracking-[-0.08em] text-[var(--background)] transition-transform duration-300 group-hover:-rotate-6">
            <span className="absolute -right-1 -top-1 size-3 rounded-full bg-[#f0b84b] transition-transform duration-300 group-hover:scale-125" />
            <span className="relative z-[1]">ECM</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight">Eric Mondejar</span>
            <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] sm:block">
              Portfolio / 2025
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-white/5 p-1 text-sm font-medium text-[var(--muted)]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`rounded-full px-3 py-2 transition-colors hover:text-[var(--cobalt)] ${
                pathname === link.href
                  ? "bg-[var(--foreground)] text-[var(--background)]"
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/contact"
          className="hidden rounded-full bg-[var(--foreground)] px-4 py-2.5 text-sm font-semibold text-[var(--background)] transition hover:bg-[var(--cobalt)] sm:inline-flex"
        >
          Let&apos;s talk <span aria-hidden="true" className="ml-2">↗</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
