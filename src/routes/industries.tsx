import { createFileRoute, Link } from "@tanstack/react-router";
import { INDUSTRIES } from "@/lib/jobs-data";
import { Building2 } from "lucide-react";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industry Expertise — HeadHunt" },
      { name: "description", content: "Specialist headhunting practices across FMCG, Retail, IT, Real Estate, Manufacturing and more." },
    ],
  }),
  component: Industries,
});

function Industries() {
  return (
    <>
      <section className="bg-subtle-gradient">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-28">
          <h1 className="font-display text-5xl font-bold md:text-6xl">Industry Expertise</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Deep, function-aligned consultant teams across the industries that matter most to Vietnam's growth.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {INDUSTRIES.map((i) => (
            <Link key={i} to="/jobs" search={{ industry: i }}
              className="group rounded-2xl border border-border bg-card p-8 text-center transition-smooth hover:border-primary hover:shadow-elegant">
              <Building2 className="mx-auto h-10 w-10 text-primary transition-smooth group-hover:scale-110" />
              <div className="mt-4 font-semibold">{i}</div>
              <div className="mt-1 text-xs text-muted-foreground">View open roles →</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
