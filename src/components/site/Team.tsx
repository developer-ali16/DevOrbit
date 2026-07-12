import { Github, Linkedin } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

type Member = {
  name: string;
  role: string;
  initials: string;
  bio: string;
  skills: string[];
};

const team: Member[] = [
  {
    name: "Backend Developer",
    role: "Co-Founder · Backend Engineering",
    initials: "BE",
    bio: "Focused on building reliable APIs and data models that scale gracefully. Prefers boring, well-understood infrastructure over clever surprises.",
    skills: ["Python", "FastAPI", "PostgreSQL", "REST APIs", "Backend Architecture"],
  },
  {
    name: "Frontend Developer",
    role: "Co-Founder · Frontend Engineering",
    initials: "FE",
    bio: "Focused on interfaces that feel considered — accessible, responsive, and paced to how people actually use them.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Accessibility", "UI Systems"],
  },
];

export function Team() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="relative bg-varden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
            The Team
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-cosmos sm:text-4xl md:text-5xl">
            Two founders. One{" "}
            <span className="text-gradient-brand">shared standard</span>.
          </h2>
          <p className="mt-5 text-base text-cosmos/70 sm:text-lg">
            DevOrbit is co-founded by a frontend and a backend engineer working directly
            on every project.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {team.map((m) => (
            <MemberCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MemberCard({ member }: { member: Member }) {
  const ref = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className="reveal group relative overflow-hidden rounded-3xl border border-cosmos/10 bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-crimson/30 hover:shadow-elegant sm:p-8"
    >
      <div className="flex items-start gap-5">
        <div
          aria-hidden
          className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-cosmos font-display text-2xl font-bold text-varden shadow-soft"
        >
          <span className="absolute inset-0 bg-gradient-to-br from-cosmos to-gochujang opacity-90" />
          <span className="relative">{member.initials}</span>
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold text-cosmos">
            {member.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-crimson">{member.role}</p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-cosmos/70">{member.bio}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {member.skills.map((s) => (
          <li
            key={s}
            className="rounded-full border border-cosmos/15 bg-varden px-2.5 py-1 text-[11px] font-medium text-cosmos/75"
          >
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-2 border-t border-cosmos/10 pt-5">
        <a
          href="#"
          aria-label={`${member.name} on GitHub`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cosmos/15 text-cosmos transition-colors hover:border-crimson hover:bg-crimson hover:text-varden"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href="#"
          aria-label={`${member.name} on LinkedIn`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cosmos/15 text-cosmos transition-colors hover:border-crimson hover:bg-crimson hover:text-varden"
        >
          <Linkedin className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
