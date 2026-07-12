import { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

type Testimonial = {
  name: string;
  location: string;
  role: string;
  quote: string;
  initials: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Amelia Novak",
    location: "Berlin, Germany",
    role: "Product Lead, Sample Co.",
    initials: "AN",
    quote:
      "DevOrbit approached our product like it was their own. The frontend polish and backend reliability set a new bar for what we expect from an external team.",
  },
  {
    name: "Rahul Mehta",
    location: "Bengaluru, India",
    role: "Founder, Sample Startup",
    initials: "RM",
    quote:
      "Clear communication, honest scoping, and code we can actually maintain. Exactly the collaboration a small team hopes for.",
  },
  {
    name: "Sofia Alvarez",
    location: "Madrid, Spain",
    role: "CTO, Sample Labs",
    initials: "SA",
    quote:
      "The API architecture they designed still holds up as we've grown. Thoughtful decisions in the early weeks paid off for months.",
  },
  {
    name: "Kenji Watanabe",
    location: "Tokyo, Japan",
    role: "Engineering Manager, Sample Group",
    initials: "KW",
    quote:
      "Frontend and backend moved in lockstep. It felt like one team, not two disciplines shouting across a wall.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const ref = useReveal<HTMLDivElement>();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[index];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-hero py-24 text-varden sm:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-orbit-grid opacity-[0.05]" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            Voices from the{" "}
            <span className="text-gradient-brand">people we work with</span>.
          </h2>
          <p className="mt-4 text-xs text-varden/55">
            Sample testimonials shown for layout demonstration. Real client feedback will
            appear here as projects are completed.
          </p>
        </div>

        <div className="reveal is-visible mt-14 rounded-3xl border border-varden/15 bg-varden/[0.04] p-8 backdrop-blur sm:p-12">
          <Quote className="h-8 w-8 text-crimson" aria-hidden />
          <blockquote
            key={current.name}
            className="mt-6 animate-fade-in font-display text-xl leading-relaxed text-varden sm:text-2xl md:text-3xl"
          >
            "{current.quote}"
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-crimson font-display text-sm font-bold text-varden shadow-glow"
              >
                {current.initials}
              </span>
              <div className="min-w-0">
                <p className="font-display font-semibold text-varden">{current.name}</p>
                <p className="text-xs text-varden/60">
                  {current.role} · {current.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-crimson text-crimson transition-transform hover:scale-110"
                  aria-hidden
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-varden/25 text-varden transition-colors hover:border-crimson hover:bg-crimson/10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-1.5" role="tablist">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-selected={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-crimson" : "w-1.5 bg-varden/30 hover:bg-varden/50"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-varden/25 text-varden transition-colors hover:border-crimson hover:bg-crimson/10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
