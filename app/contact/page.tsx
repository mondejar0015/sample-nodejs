export default function Page() {
	return (
		<section className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
			<div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
				<div>
					<p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--cobalt)]">
						Let&apos;s work together
					</p>
					<h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-[var(--foreground)] sm:text-6xl">
						Have a good idea?
					</h1>
					<p className="mt-6 max-w-md text-lg leading-8 text-[var(--muted)]">
						Tell me what you are thinking. I am always interested in thoughtful
						projects, new perspectives, and useful things made well.
					</p>
					<div className="mt-12 border-l-2 border-[var(--cobalt)] pl-5 text-sm leading-7 text-[var(--muted)]">
						<p>
							Best for collaborations, freelance work, and creative
							conversations.
						</p>
						<p className="mt-2 font-semibold text-[var(--foreground)]">
							Available for select projects
						</p>
					</div>
					<div className="mt-10 text-sm leading-7 text-[var(--muted)]">
						<p className="font-semibold text-[var(--foreground)]">Response time</p>
						<p>Usually within a few days.</p>
						<p className="mt-4 font-semibold text-[var(--foreground)]">Based in</p>
						<p>Philippines · Working remotely</p>
					</div>
				</div>
				<form className="space-y-6 border-t border-[var(--line)] pt-6">
					<div className="grid gap-6 sm:grid-cols-2">
						<label className="space-y-2 text-sm font-medium text-[var(--foreground)]">
							Name
							<input
								type="text"
								name="name"
								className="mt-2 block w-full border border-[var(--line)] bg-transparent px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--cobalt)]"
								placeholder="Your name"
							/>
						</label>
						<label className="space-y-2 text-sm font-medium text-[var(--foreground)]">
							Email
							<input
								type="email"
								name="email"
								className="mt-2 block w-full border border-[var(--line)] bg-transparent px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--cobalt)]"
								placeholder="you@example.com"
							/>
						</label>
					</div>
					<label className="block space-y-2 text-sm font-medium text-[var(--foreground)]">
						Message
						<textarea
							name="message"
							rows={5}
							className="mt-2 block w-full resize-y border border-[var(--line)] bg-transparent px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--cobalt)]"
							placeholder="Tell me about your project"
						/>
					</label>
					<button
						type="submit"
						className="rounded-full bg-[var(--cobalt)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1745c7]"
					>
						Send message <span aria-hidden="true">↗</span>
					</button>
				</form>
			</div>
		</section>
	);
}
