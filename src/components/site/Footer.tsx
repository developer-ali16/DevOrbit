import { Orbit, Github, Linkedin, Mail } from "lucide-react";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const services = [
  "Backend Development",
  "Frontend Development",
  "Full-Stack Web Development",
  "REST API Development",
  "Database Design",
  "Website Development",
  "Maintenance & Support",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cosmos text-varden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-orbit-grid opacity-[0.05]" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-crimson text-varden shadow-glow">
                <Orbit className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <span className="font-display text-xl font-bold">
                Dev<span className="text-crimson">Orbit</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-varden/70">
              A software development studio building reliable, scalable frontend and
              backend systems for startups and businesses that care about craft.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-varden/15 text-varden transition-colors hover:border-crimson hover:bg-crimson"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-varden/15 text-varden transition-colors hover:border-crimson hover:bg-crimson"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@devorbit.dev"
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-varden/15 text-varden transition-colors hover:border-crimson hover:bg-crimson"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-7 lg:grid-cols-3">
            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-crimson">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-varden/70 transition-colors hover:text-varden"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-crimson">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {services.map((s) => (
                  <li key={s}>
                    <a
                      href="#services"
                      className="text-varden/70 transition-colors hover:text-varden"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-crimson">
                Get in Touch
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-varden/70">
                <li>
                  <a
                    href="mailto:hello@devorbit.dev"
                    className="transition-colors hover:text-varden"
                  >
                    hello@devorbit.dev
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-varden">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-varden">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-varden/10 pt-8 text-xs text-varden/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} DevOrbit. All rights reserved.</p>
          <p>Built with care by the DevOrbit team.</p>
        </div>
      </div>
    </footer>
  );
}
