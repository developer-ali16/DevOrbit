import { useReveal } from "@/hooks/use-reveal";
import { Compass, Users2, GitBranch } from "lucide-react";

export function About() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="relative bg-varden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div ref={ref} className="reveal lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
            About DevOrbit
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-cosmos sm:text-4xl md:text-5xl">
            A small studio built around{" "}
            <span className="text-gradient-brand">craft and collaboration</span>.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cosmos/75 sm:text-lg">
            DevOrbit is a software development startup formed around the collaboration
            of frontend and backend expertise. Our goal is to help businesses and
            startups turn ideas into functional, reliable, and thoughtfully engineered
            digital products.
          </p>
          <p className="mt-4 text-base leading-relaxed text-cosmos/75">
            We are intentionally small. That lets us stay close to the code, close to
            the client, and honest about scope, timelines, and trade-offs.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
          <Pillar
            icon={<Compass className="h-5 w-5" />}
            title="Clear direction"
            body="We help you shape the problem before writing the first line of code — so the product you ship is the product you actually needed."
          />
          <Pillar
            icon={<Users2 className="h-5 w-5" />}
            title="Collaborative by design"
            body="Frontend and backend engineers working side-by-side on the same problem, sharing decisions instead of throwing work over a wall."
          />
          <Pillar
            icon={<GitBranch className="h-5 w-5" />}
            title="Built to hand off"
            body="Code, documentation, and infrastructure prepared so any capable team can take over — including yours — with confidence."
          />
        </div>
      </div>
    </section>
  );
}

function Pillar({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="reveal group relative overflow-hidden rounded-2xl border border-cosmos/10 bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/30 hover:shadow-elegant"
    >
      <div className="flex items-start gap-4">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cosmos text-varden transition-colors group-hover:bg-crimson">
          {icon}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold text-cosmos">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-cosmos/70">{body}</p>
        </div>
      </div>
    </div>
  );
}
