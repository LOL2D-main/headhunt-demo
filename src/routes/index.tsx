import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import { ArrowRight, Briefcase, Users, Building2, Award } from "lucide-react";
import { JOBS, INDUSTRIES } from "@/lib/jobs-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HeadHunt — Executive Search & Headhunting in Vietnam" },
      { name: "description", content: "Premium executive search and professional recruitment in Vietnam. Connecting world-class leaders with high-growth companies." },
    ],
  }),
  component: Home,
});

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl font-bold text-brand-gradient md:text-5xl">{value}</div>
      <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function Home() {
  const services = [
    { icon: Award, title: "Executive Search & Selection", desc: "Confidential search for C-level and Board roles." },
    { icon: Users, title: "Professional Recruitment", desc: "Mid-to-senior management hiring across functions." },
    { icon: Briefcase, title: "Training", desc: "Leadership development programs (coming soon)." },
  ];
  const featured = JOBS.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-subtle-gradient">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6 md:py-28">
          <div>
            <div className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
              Trusted executive search partner
            </div>
            <h1 className="mt-6 font-display text-5xl font-bold leading-tight text-foreground md:text-6xl">
              Leadership talent that <span className="text-brand-gradient">moves business forward</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              HeadHunt partners with ambitious organizations across Vietnam and Asia to identify, attract and place exceptional leaders.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/jobs" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-smooth hover:bg-primary/90">
                Explore Open Roles <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-smooth hover:border-primary hover:text-primary">
                Hire with us
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-brand-gradient opacity-20 blur-2xl" />
            <img src={heroImg} alt="Executive search" width={1600} height={1024}
              className="relative w-full rounded-2xl shadow-elegant" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
          <Stat value="200+" label="Active Mandates" />
          <Stat value="350+" label="Client Companies" />
          <Stat value="15+" label="Industries Served" />
          <Stat value="92%" label="Placement Success" />
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold">Our services</h2>
          <p className="mt-4 text-muted-foreground">End-to-end talent solutions designed for executive impact.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-border bg-card p-8 transition-smooth hover:border-primary hover:shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-accent text-primary transition-smooth group-hover:bg-brand-gradient group-hover:text-primary-foreground">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-4xl font-bold">Industry expertise</h2>
              <p className="mt-3 text-muted-foreground">Specialized practice teams across the sectors that drive Vietnam's economy.</p>
            </div>
            <Link to="/industries" className="hidden text-sm font-medium text-primary md:inline-flex">View all →</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {INDUSTRIES.map((i) => (
              <Link key={i} to="/jobs" search={{ industry: i }} className="group rounded-xl border border-border bg-card p-6 text-center transition-smooth hover:border-primary hover:shadow-soft">
                <Building2 className="mx-auto h-8 w-8 text-primary transition-smooth group-hover:scale-110" />
                <div className="mt-3 text-sm font-medium">{i}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-4xl font-bold">Featured opportunities</h2>
            <p className="mt-3 text-muted-foreground">Hand-picked leadership roles open right now.</p>
          </div>
          <Link to="/jobs" className="hidden text-sm font-medium text-primary md:inline-flex">All jobs →</Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featured.map((j) => (
            <Link key={j.code} to="/jobs/$code" params={{ code: j.code }}
              className="group rounded-2xl border border-border bg-card p-6 transition-smooth hover:border-primary hover:shadow-elegant">
              <div className="text-xs font-mono text-muted-foreground">{j.code}</div>
              <h3 className="mt-2 font-display text-xl font-semibold transition-smooth group-hover:text-primary">{j.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-secondary px-3 py-1">{j.location}</span>
                <span className="rounded-full bg-accent px-3 py-1 text-accent-foreground">{j.industry}</span>
              </div>
              <div className="mt-5 text-sm font-semibold text-primary">View role →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="overflow-hidden rounded-3xl bg-brand-gradient px-8 py-14 text-center text-primary-foreground shadow-elegant md:px-16">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Looking for your next leader?</h2>
          <p className="mx-auto mt-4 max-w-2xl opacity-90">Tell us about the role. We'll respond within 24 hours with a tailored search plan.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-background px-6 py-3 text-sm font-semibold text-primary transition-smooth hover:bg-background/90">
            Start a search <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
