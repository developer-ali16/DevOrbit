import {
  Code2,
  ShieldCheck,
  Boxes,
  MessagesSquare,
  Smartphone,
  Rocket,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const items = [
  { icon: Boxes, title: "Frontend + Backend Expertise", body: "One team covering both sides of the stack — fewer handoffs, tighter integration." },
  { icon: Code2, title: "Clean & Maintainable Code", body: "Readable, tested, and structured for the team that inherits it after launch." },
  { icon: ShieldCheck, title: "Scalable Architecture", body: "Foundations designed to grow with your product, not against it." },
  { icon: MessagesSquare, title: "Transparent Communication", body: "Honest updates, clear timelines, and no jargon walls between us and you." },
  { icon: Smartphone, title: "Responsive Design", body: "Interfaces that feel considered on every screen size, from phone to desktop." },
  { icon: Rocket, title: "Modern Development Practices", body: "Version control, code review, CI, and thoughtful tooling — as standard." },
];

export function WhyChoose() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="relative overflow-hidden bg-cosmos py-24 text-varden sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-orbit-grid opacity-[0.06]" />
      <div aria-hidden className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-crimson/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
            Why DevOrbit
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            A small team, held to a{" "}
            <span className="text-gradient-brand">high standard</span>.
          </h2>
          <p className="mt-5 text-base text-varden/70 sm:text-lg">
            We work with a limited number of clients at a time so every project gets
            focused attention, senior involvement, and thoughtful engineering.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} delay={i}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-varden/10 text-crimson ring-1 ring-inset ring-varden/15">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-varden">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-varden/70">{item.body}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Card({ children, delay }: { children: React.ReactNode; delay: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="reveal group relative rounded-2xl border border-varden/10 bg-varden/[0.04] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/40 hover:bg-varden/[0.07]"
      style={{ transitionDelay: `${(delay % 3) * 80}ms` }}
    >
      {children}
    </div>
  );
}
