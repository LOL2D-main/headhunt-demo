import { createFileRoute } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";

export const Route = createFileRoute("/experts")({
  head: () => ({
    meta: [
      { title: "Our Headhunting Experts — HeadHunt" },
      { name: "description", content: "Meet the senior consultants behind Talent Match." },
    ],
  }),
  component: Experts,
});

const EXPERTS = [
  { name: "Linh Nguyen", role: "Managing Partner", focus: "C-suite & Board, FMCG / Retail", initials: "LN" },
  { name: "David Tran", role: "Partner, Industrial Practice", focus: "Manufacturing, Supply Chain", initials: "DT" },
  { name: "Mai Pham", role: "Principal, Tech Practice", focus: "IT, Engineering, Product", initials: "MP" },
  { name: "Hoa Le", role: "Principal, Financial Services", focus: "Banking, Real Estate, Finance", initials: "HL" },
];

function Experts() {
  return (
    <>
      <section className="bg-subtle-gradient">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-28">
          <h1 className="font-display text-5xl font-bold md:text-6xl">Our Experts</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Senior practitioners with decades of combined experience placing leaders in Vietnam and across Asia.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {EXPERTS.map((e) => (
            <div key={e.name} className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition-smooth hover:shadow-elegant">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-gradient font-display text-3xl font-bold text-primary-foreground">
                {e.initials}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{e.name}</h3>
              <div className="text-sm text-primary">{e.role}</div>
              <p className="mt-2 text-sm text-muted-foreground">{e.focus}</p>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
