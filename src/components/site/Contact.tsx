import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const services = [
  "Backend Development",
  "Frontend Development",
  "Full-Stack Web Development",
  "REST API Development",
  "Database Design & Integration",
  "Website Development",
  "Maintenance & Technical Support",
];

const budgets = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $40,000",
  "$40,000+",
  "Not sure yet",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-varden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
              Contact
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-cosmos sm:text-4xl md:text-5xl">
              Have an idea?{" "}
              <span className="text-gradient-brand">Let's build something meaningful.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cosmos/70 sm:text-lg">
              Tell us a little about the project. We'll get back to you within a few
              business days with next steps or clarifying questions.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-cosmos/75">
              {[
                "No obligation — the first conversation is free.",
                "We'll be honest about fit before we take on the work.",
                "Clear scope and timeline before any code is written.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-crimson text-varden">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-cosmos/10 bg-card p-6 shadow-elegant sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-crimson text-varden shadow-glow">
                    <Check className="h-6 w-6" strokeWidth={2.5} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-cosmos">
                    Thanks — we'll be in touch.
                  </h3>
                  <p className="mt-2 text-sm text-cosmos/70">
                    We received your inquiry and will respond within a few business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Company / Organization" name="company" />
                  <Select label="Service Required" name="service" options={services} />
                  <Select label="Project Budget" name="budget" options={budgets} />
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cosmos/70">
                      Project Description
                    </label>
                    <textarea
                      name="description"
                      rows={5}
                      required
                      className="w-full resize-none rounded-xl border border-cosmos/15 bg-varden/40 px-4 py-3 text-sm text-cosmos placeholder:text-cosmos/40 focus:border-crimson focus:outline-none focus:ring-2 focus:ring-crimson/20"
                      placeholder="Tell us about the problem you're solving..."
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-semibold text-varden shadow-glow transition-all hover:bg-gochujang sm:w-auto"
                    >
                      Send Inquiry
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cosmos/70">
        {label} {required && <span className="text-crimson">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-cosmos/15 bg-varden/40 px-4 py-3 text-sm text-cosmos placeholder:text-cosmos/40 focus:border-crimson focus:outline-none focus:ring-2 focus:ring-crimson/20"
      />
    </div>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cosmos/70">
        {label}
      </label>
      <select
        name={name}
        defaultValue=""
        className="w-full rounded-xl border border-cosmos/15 bg-varden/40 px-4 py-3 text-sm text-cosmos focus:border-crimson focus:outline-none focus:ring-2 focus:ring-crimson/20"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
