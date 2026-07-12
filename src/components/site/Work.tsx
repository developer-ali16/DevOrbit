import { ExternalLink, FileText } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";

type Project = {
  image: string;
  name: string;
  problem: string;
  tech: string[];
  frontend: string;
  backend: string;
};

const projects: Project[] = [
  {
    image: p1,
    name: "Placeholder — Analytics Dashboard",
    problem:
      "Give operations teams a single surface to track key metrics without spreadsheet gymnastics.",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    frontend: "Componentized dashboard, chart library integration, responsive layouts.",
    backend: "Aggregation endpoints, caching layer, role-based access control.",
  },
  {
    image: p2,
    name: "Placeholder — E-commerce Platform",
    problem:
      "Replace a slow legacy storefront with a modern, fast, mobile-first shopping experience.",
    tech: ["Next.js", "Tailwind", "Python", "PostgreSQL"],
    frontend: "Product catalog, checkout flow, motion-aware micro-interactions.",
    backend: "Inventory API, order pipeline, payment webhook handling.",
  },
  {
    image: p3,
    name: "Placeholder — API Developer Portal",
    problem:
      "Give third-party developers a clear, versioned reference for a growing REST API.",
    tech: ["React", "MDX", "FastAPI", "OpenAPI"],
    frontend: "Documentation UI, interactive code samples, dark-mode support.",
    backend: "Spec generation, key management, usage analytics.",
  },
];

export function Work() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="work" className="relative bg-varden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-cosmos sm:text-4xl md:text-5xl">
              A look at how we think about{" "}
              <span className="text-gradient-brand">product problems</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm text-cosmos/60">
            The projects below are clearly labeled placeholders. Real client projects
            will replace them as they launch.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className="reveal group flex flex-col overflow-hidden rounded-3xl border border-cosmos/10 bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-crimson/30 hover:shadow-elegant"
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cosmos">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          width={1200}
          height={900}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cosmos/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-varden backdrop-blur">
          Placeholder
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-cosmos">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-cosmos/70">{project.problem}</p>

        <dl className="mt-5 grid grid-cols-1 gap-3 text-xs">
          <div>
            <dt className="font-semibold uppercase tracking-wider text-crimson">
              Frontend
            </dt>
            <dd className="mt-1 text-cosmos/70">{project.frontend}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-crimson">
              Backend
            </dt>
            <dd className="mt-1 text-cosmos/70">{project.backend}</dd>
          </div>
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-cosmos/15 bg-varden px-2.5 py-1 text-[11px] font-medium text-cosmos/75"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-2 pt-4">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full bg-cosmos px-4 py-2 text-xs font-semibold text-varden transition-colors hover:bg-crimson"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Project
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full border border-cosmos/20 px-4 py-2 text-xs font-semibold text-cosmos transition-colors hover:border-crimson hover:text-crimson"
          >
            <FileText className="h-3.5 w-3.5" />
            Case Study
          </button>
        </div>
      </div>
    </article>
  );
}
