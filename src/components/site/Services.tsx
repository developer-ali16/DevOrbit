import {
  Server,
  Layout,
  Layers,
  Plug,
  Database,
  Globe,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

type Service = { icon: LucideIcon; title: string; description: string };

const services: Service[] = [
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Scalable APIs, business logic, database integration, authentication, and backend architecture.",
  },
  {
    icon: Layout,
    title: "Frontend Development",
    description:
      "Modern, responsive, accessible, and interactive web interfaces built with care.",
  },
  {
    icon: Layers,
    title: "Full-Stack Web Development",
    description:
      "Complete web applications combining frontend and backend technologies end-to-end.",
  },
  {
    icon: Plug,
    title: "REST API Development",
    description:
      "Secure, documented, maintainable, and scalable API solutions built for growth.",
  },
  {
    icon: Database,
    title: "Database Design & Integration",
    description:
      "Structured database architecture and reliable application integration.",
  },
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Professional websites for startups, businesses, and organizations.",
  },
  {
    icon: LifeBuoy,
    title: "Maintenance & Technical Support",
    description:
      "Bug fixes, improvements, updates, and ongoing technical support.",
  },
];

export function Services() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="services" className="relative bg-varden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
            What We Do
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-cosmos sm:text-4xl md:text-5xl">
            Engineering services from{" "}
            <span className="text-gradient-brand">first line to launch</span>.
          </h2>
          <p className="mt-5 text-base text-cosmos/70 sm:text-lg">
            A focused set of services covering the full development lifecycle, delivered
            by a small team that cares about maintainable code.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  const ref = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className="reveal group relative overflow-hidden rounded-3xl border border-cosmos/10 bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-crimson/30 hover:shadow-elegant"
      style={{ transitionDelay: `${(index % 3) * 60}ms` }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-crimson/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cosmos text-varden shadow-soft transition-transform duration-300 group-hover:scale-105 group-hover:bg-crimson">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <h3 className="relative mt-5 font-display text-lg font-semibold text-cosmos">
        {service.title}
      </h3>
      <p className="relative mt-2 text-sm leading-relaxed text-cosmos/70">
        {service.description}
      </p>
      <div className="relative mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-crimson opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        Learn more <span aria-hidden>→</span>
      </div>
    </article>
  );
}
