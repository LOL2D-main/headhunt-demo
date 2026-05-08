import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Our Clients — HeadHunt" },
      { name: "description", content: "Selected clients and testimonials from our partners." },
    ],
  }),
  component: Clients,
});

const LOGOS = ["Nova Group", "Kinetic FMCG", "Halo Retail", "Apex Industrial", "Brightline IT", "Vista Realty", "Orion Bank", "Pacific Logistics"];
const TESTIMONIALS = [
  { quote: "Talent Match delivered a CFO shortlist in three weeks — every candidate would have been a strong hire.", name: "CHRO, Listed FMCG Group" },
  { quote: "Their understanding of our culture made the difference. The placement is now a key member of the executive team.", name: "CEO, Industrial Manufacturer" },
  { quote: "A genuine partner. Honest advice, fast execution, premium candidate experience.", name: "Group HRD, Real Estate Developer" },
];

function Clients() {
  return (
    <>
      <section className="bg-subtle-gradient">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-28">
          <h1 className="font-display text-5xl font-bold md:text-6xl">Our Clients</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Trusted by ambitious organizations — from local champions to global multinationals.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {LOGOS.map((l) => (
            <div key={l} className="grid h-28 place-items-center bg-card font-display text-lg font-semibold text-muted-foreground transition-smooth hover:text-primary">
              {l}
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <h2 className="font-display text-3xl font-bold">What our clients say</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-border bg-card p-8 shadow-soft">
              <Quote className="h-8 w-8 text-primary" />
              <blockquote className="mt-4 text-foreground">{t.quote}</blockquote>
              <figcaption className="mt-6 text-sm font-medium text-muted-foreground">— {t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
