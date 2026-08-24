import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-6xl border-t border-[var(--line)] px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-bold tracking-tight">Eric Charls M. Mondejar</p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Fourth-year BS-IT student · Philippines
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm text-[var(--muted)]">
          <Link className="transition-colors hover:text-[var(--cobalt)]" href="/about">
            About
          </Link>
          <Link className="transition-colors hover:text-[var(--cobalt)]" href="/contact">
            Contact
          </Link>
          <span className="text-[var(--cobalt)]">Available for opportunities</span>
        </div>
      </div>
    </footer>
  );
}