import heroOrbit from "@/assets/hero-orbit.jpg";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-hero pb-24 pt-32 text-varden sm:pb-32 sm:pt-40"
    >
      {/* Decorative orbit rings */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/2 hidden -translate-y-1/2 md:block"
      >
        <div className="relative h-[640px] w-[640px]">
          <div className="animate-orbit-slow absolute inset-0 rounded-full border border-varden/15" />
          <div className="animate-orbit-medium absolute inset-10 rounded-full border border-varden/10" />
          <div className="animate-orbit-fast absolute inset-24 rounded-full border border-crimson/25" />
          <img
            src={heroOrbit}
            alt=""
            width={640}
            height={640}
            className="absolute inset-0 h-full w-full rounded-full object-cover opacity-70 mix-blend-screen"
          />
          <span className="animate-pulse-glow absolute right-8 top-16 h-3 w-3 rounded-full bg-crimson shadow-[0_0_20px_#C1121F]" />
          <span
            className="animate-pulse-glow absolute bottom-24 left-12 h-2.5 w-2.5 rounded-full bg-varden shadow-[0_0_16px_#FEF0D5]"
            style={{ animationDelay: "1s" }}
          />
          <span
            className="animate-pulse-glow absolute right-32 bottom-16 h-2 w-2 rounded-full bg-varden/80"
            style={{ animationDelay: "1.8s" }}
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-varden/20 bg-varden/5 px-3.5 py-1.5 text-xs font-medium text-varden/85 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-crimson" />
            Software Development Studio
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            We build digital products that{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-crimson via-[#e04553] to-varden bg-clip-text text-transparent">
                move businesses
              </span>
            </span>{" "}
            forward.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-varden/75 sm:text-lg">
            DevOrbit helps businesses transform ideas into reliable, scalable, and modern
            digital products through frontend and backend engineering.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-semibold text-varden shadow-glow transition-all hover:bg-gochujang hover:shadow-elegant"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-varden/25 bg-varden/5 px-6 py-3.5 text-sm font-semibold text-varden backdrop-blur transition-all hover:border-varden/50 hover:bg-varden/10"
            >
              Explore Our Services
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-varden/15 pt-8">
            {[
              { k: "Frontend", v: "Modern & responsive" },
              { k: "Backend", v: "Scalable & secure" },
              { k: "Full-Stack", v: "End-to-end delivery" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-crimson">
                  {s.k}
                </dt>
                <dd className="mt-1 text-sm text-varden/80">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* soft fade to page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-varden" />
    </section>
  );
}
