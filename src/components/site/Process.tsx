import { useReveal } from "@/hooks/use-reveal";

const steps = [
  { n: "01", title: "Discovery", body: "We listen. We ask the questions that shape scope before writing code." },
  { n: "02", title: "Planning", body: "Timeline, milestones, and trade-offs — agreed in plain language." },
  { n: "03", title: "Design & Architecture", body: "System boundaries, data models, and interface direction, defined early." },
  { n: "04", title: "Development", body: "Iterative delivery with visible progress and short feedback loops." },
  { n: "05", title: "Testing", body: "Automated and manual checks against real usage, not just happy paths." },
  { n: "06", title: "Launch", body: "A careful, monitored release with a clear rollback plan." },
  { n: "07", title: "Support", body: "Ongoing improvements, updates, and technical support after launch." },
];

export function Process() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="relative overflow-hidden bg-cosmos py-24 text-varden sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-orbit-grid opacity-[0.06]" />
      <div aria-hidden className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-crimson/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
            How We Work
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            A process built for{" "}
            <span className="text-gradient-brand">clarity, not surprises</span>.
          </h2>
        </div>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Step key={s.n} step={s} index={i} last={i === steps.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
  last,
}: {
  step: { n: string; title: string; body: string };
  index: number;
  last: boolean;
}) {
  const ref = useReveal<HTMLLIElement>();
  return (
    <li
      ref={ref}
      className="reveal group relative rounded-2xl border border-varden/10 bg-varden/[0.04] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/40 hover:bg-varden/[0.07]"
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
    >
      <div className="flex items-baseline justify-between">
        <span className="font-display text-3xl font-bold text-gradient-brand">
          {step.n}
        </span>
        {!last && (
          <span
            aria-hidden
            className="hidden h-px w-10 bg-gradient-to-r from-crimson/60 to-transparent lg:block"
          />
        )}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-varden">
        {step.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-varden/70">{step.body}</p>
    </li>
  );
}
