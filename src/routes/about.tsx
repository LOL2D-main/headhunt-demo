import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — HeadHunt" },
      { name: "description", content: "Our vision, mission and core values as a leading executive search firm in Vietnam." },
    ],
  }),
  component: About,
});

function About() {
  const pillars = [
    { icon: Eye, title: "Vision", text: "To be the most trusted leadership talent partner in Southeast Asia." },
    { icon: Target, title: "Mission", text: "Connect ambitious organizations with the leaders who shape their future." },
    { icon: Heart, title: "Values", text: "Integrity, excellence, partnership, and an unwavering bias for outcomes." },
  ];
  return (
    <>
      <section className="bg-subtle-gradient">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-28">
          <h1 className="font-display text-5xl font-bold md:text-6xl">About HeadHunt</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            We are a boutique executive search firm built by senior practitioners who care deeply about long-term outcomes — for our clients, our candidates, and the talent ecosystem in Vietnam.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-8 shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-brand-gradient text-primary-foreground">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
