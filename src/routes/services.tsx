import { createFileRoute } from "@tanstack/react-router";
import { Award, Users, Briefcase, Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — HeadHunt" },
      { name: "description", content: "Executive Search, Professional Recruitment and Training services from HeadHunt." },
    ],
  }),
  component: Services,
});

const SERVICES = [
  {
    icon: Award, title: "ESS — Executive Search & Selection",
    desc: "Discreet, research-led search for Board, C-level and senior leadership roles where the cost of a wrong hire is highest.",
    bullets: ["Confidential mandates", "Mapped market intelligence", "Structured assessment & referencing"],
  },
  {
    icon: Users, title: "Professional Recruitment",
    desc: "Hiring solutions for mid-to-senior management talent across functions and industries.",
    bullets: ["Function-specialist consultants", "Targeted shortlists in 2-3 weeks", "End-to-end candidate care"],
  },
  {
    icon: Briefcase, title: "Training",
    desc: "Leadership and capability development programs designed for newly promoted leaders and high-potential teams.",
    bullets: ["Executive coaching (coming soon)", "Leadership masterclasses", "Custom in-house programs"],
  },
];

function Services() {
  return (
    <>
      <section className="bg-subtle-gradient">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-28">
          <h1 className="font-display text-5xl font-bold md:text-6xl">Services</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Three integrated practices, one obsession: helping you build leadership teams that deliver.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl space-y-8 px-4 py-20 md:px-6">
        {SERVICES.map((s, i) => (
          <div key={s.title} className={`grid gap-8 rounded-3xl border border-border bg-card p-10 shadow-soft md:grid-cols-3 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div>
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-brand-gradient text-primary-foreground">
                <s.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold">{s.title}</h2>
            </div>
            <div className="md:col-span-2">
              <p className="text-lg text-muted-foreground">{s.desc}</p>
              <ul className="mt-6 space-y-3">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
