export default function Page() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--cobalt)]">
            About me
          </p>
          <p className="mt-8 text-sm leading-7 text-[var(--muted)]">
            Eric Charls
            <br />
            M. Mondejar
          </p>
          <div className="mt-10 border-t border-[var(--line)] pt-5 text-sm leading-7 text-[var(--muted)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cobalt)]">
              At a glance
            </p>
            <p className="mt-4"><span className="text-[var(--foreground)]">Age</span><br />21 years old</p>
            <p className="mt-4"><span className="text-[var(--foreground)]">School</span><br />St. Peter&apos;s College</p>
            <p className="mt-4"><span className="text-[var(--foreground)]">Program</span><br />BS in Information Technology</p>
          </div>
        </div>
        <div>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-[var(--foreground)] sm:text-6xl">
            A fourth-year BS-IT student building toward what&apos;s next.
          </h1>
          <div className="mt-10 grid gap-8 text-lg leading-8 text-[var(--muted)] md:grid-cols-2">
            <p>
              I&apos;m a fourth-year Bachelor of Science in Information Technology
              student at St. Peter&apos;s College. At 21, I&apos;m building a strong
              foundation in web development, user experience, and creative
              problem-solving.
            </p>
            <p>
              Through school projects and personal work, I&apos;m developing the
              skills to turn ideas into clean, useful, and thoughtful digital
              experiences. I&apos;m always eager to learn, collaborate, and take on
              new challenges that help me grow as an IT professional.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-20 grid border-y border-[var(--line)] py-8 sm:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Focus
          </p>
          <p className="mt-2 font-semibold">Web development &amp; UI design</p>
        </div>
        <div className="mt-6 sm:mt-0">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Approach
          </p>
          <p className="mt-2 font-semibold">Learning, building, improving</p>
        </div>
        <div className="mt-6 sm:mt-0">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Status
          </p>
          <p className="mt-2 font-semibold text-[var(--cobalt)]">
            Open to opportunities
          </p>
        </div>
      </div>
      <div className="mt-16 grid gap-12 border-b border-[var(--line)] pb-16 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--cobalt)]">What I bring</p>
          <ul className="mt-6 space-y-4 text-lg text-[var(--foreground)]">
            <li className="border-b border-[var(--line)] pb-4">Frontend development</li>
            <li className="border-b border-[var(--line)] pb-4">Responsive interface design</li>
            <li className="border-b border-[var(--line)] pb-4">Research and problem-solving</li>
            <li>Team collaboration</li>
          </ul>
        </div>
        <div className="md:pl-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--cobalt)]">Currently learning</p>
          <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
            I am deepening my knowledge of modern web technologies, software
            development practices, and the design decisions that make digital
            products more accessible and enjoyable.
          </p>
          <p className="mt-6 text-sm font-semibold text-[var(--foreground)]">Bachelor of Science in Information Technology</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Fourth year · St. Peter&apos;s College</p>
        </div>
      </div>
    </section>
  );
}
