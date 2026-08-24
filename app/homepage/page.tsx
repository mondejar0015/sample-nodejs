const highlights = [
	{
		number: "01",
		title: "Good ideas, made tangible",
		description:
			"I translate early thoughts into interfaces people can understand and enjoy using.",
	},
	{
		number: "02",
		title: "Details with a purpose",
		description:
			"Every interaction earns its place, from the first click to the final polished edge.",
	},
	{
		number: "03",
		title: "Built to be remembered",
		description:
			"A strong point of view turns a useful product into an experience worth returning to.",
	},
];

const projects = [
	{
		type: "Academic project",
		title: "Digital service concept",
		description: "A user-first concept focused on making an everyday process simpler and easier to navigate.",
		tags: "Research / UI design / Prototype",
	},
	{
		type: "Personal exploration",
		title: "Responsive web experience",
		description: "A responsive interface experiment exploring strong typography, clear hierarchy, and accessible interactions.",
		tags: "HTML / CSS / React",
	},
];
  
export default function Page() {
	return (
		<section className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
			<div className="flex flex-wrap items-end justify-between gap-8 border-b border-[var(--line)] pb-12">
				<div className="max-w-2xl">
					<p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--cobalt)]">
						Selected projects / 2024-25
					</p>
					<h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-[var(--foreground)] sm:text-6xl">
						A little about my projects.
					</h1>
					<p className="mt-5 text-lg leading-8 text-[var(--muted)]">
						A snapshot of the thinking, craft, and curiosity I bring to every
						project.
					</p>
				</div>
				<span className="text-sm font-medium text-[var(--muted)]">
					Scroll to explore ↓
				</span>
			</div>
			<div className="mt-12 grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
				{highlights.map((highlight) => (
					<article
						key={highlight.title}
						className="group min-h-64 bg-[var(--background)] p-7 transition-colors hover:bg-[#1b2430]"
					>
						<p className="text-sm font-semibold text-[var(--cobalt)]">
							{highlight.number}
						</p>
						<h2 className="mt-16 text-xl font-semibold leading-tight text-[var(--foreground)]">
							{highlight.title}
						</h2>
						<p className="mt-3 leading-7 text-[var(--muted)]">
							{highlight.description}
						</p>
					</article>
				))}
			</div>
			<div className="mt-20">
				<div className="flex items-end justify-between border-b border-[var(--line)] pb-5">
					<div>
						<p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--cobalt)]">Project notes</p>
						<h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--foreground)]">Things I am building.</h2>
					</div>
					<span className="hidden text-sm text-[var(--muted)] sm:block">02 / selected studies</span>
				</div>
				<div className="divide-y divide-[var(--line)]">
					{projects.map((project, index) => (
						<article key={project.title} className="grid gap-5 py-8 sm:grid-cols-[0.2fr_0.8fr] sm:gap-8">
							<p className="text-sm font-semibold text-[var(--cobalt)]">0{index + 1} <span className="ml-3 font-normal text-[var(--muted)]">{project.type}</span></p>
							<div className="grid gap-5 md:grid-cols-[1fr_0.8fr]">
								<div>
									<h3 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">{project.title}</h3>
									<p className="mt-3 max-w-xl leading-7 text-[var(--muted)]">{project.description}</p>
								</div>
								<p className="text-sm leading-6 text-[var(--muted)] md:text-right">{project.tags}</p>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
