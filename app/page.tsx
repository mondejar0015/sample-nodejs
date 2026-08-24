
import Link from "next/link";

const process = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the people, purpose, and problem before making a solution.",
  },
  {
    number: "02",
    title: "Design",
    description: "Shape simple systems that make the experience feel natural and clear.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build carefully, learn constantly, and improve the details that matter.",
  },
];

export default function Page() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
      <div className="grid min-h-[calc(100vh-220px)] items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="animate-rise-in">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--cobalt)]">
            Portfolio / 2025
          </p>
          <h1 className="max-w-4xl text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-[var(--foreground)] sm:text-7xl lg:text-8xl">
            Hi, I&apos;m Eric. I make digital things feel <em className="font-normal text-[var(--cobalt)]">human.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--muted)]">
            Eric Charls M. Mondejar is a fourth-year BS-IT student exploring
            web development, user experience, and creative problem-solving.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="/homepage"
              className="rounded-full bg-[var(--cobalt)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1745c7]"
            >
              View my projects <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/about" className="text-sm font-semibold text-[var(--foreground)] underline decoration-[var(--cobalt)] decoration-2 underline-offset-8 transition hover:text-[var(--cobalt)]">
              More about me
            </Link>
          </div>
        </div>
        <div className="animate-rise-in animate-rise-in-delay-1 border-l-2 border-[var(--cobalt)] pl-6 lg:mb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">Currently</p>
          <p className="mt-3 text-2xl font-semibold leading-tight">Turning good ideas into memorable interfaces.</p>
          <p className="mt-8 text-sm leading-6 text-[var(--muted)]">Based in the Philippines<br />Open to meaningful collaborations</p>
        </div>
      </div>
      <div className="border-t border-[var(--line)] pt-6">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--cobalt)]">How I approach a project</p>
          <span className="text-sm text-[var(--muted)]">Scroll to explore ↓</span>
        </div>
        <div className="grid gap-8 text-sm sm:grid-cols-3 sm:gap-6">
        {process.map((step) => (
          <div key={step.number} className={`animate-rise-in animate-rise-in-delay-${step.number[1]} border-l border-[var(--line)] pl-5`}>
            <p className="text-sm font-semibold text-[var(--cobalt)]">{step.number}</p>
            <h2 className="mt-6 text-xl font-semibold text-[var(--foreground)]">{step.title}</h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-[var(--muted)]">{step.description}</p>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
