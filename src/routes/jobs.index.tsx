import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { JOBS, INDUSTRIES, FUNCTIONS, LEVELS, SALARY_BANDS, VN_CITIES, INTL_COUNTRIES } from "@/lib/jobs-data";
import { Search, MapPin, Briefcase, DollarSign, Calendar } from "lucide-react";
import { z } from "zod";

const searchSchema = z.object({
  q: z.string().optional(),
  industry: z.string().optional(),
  fn: z.string().optional(),
  level: z.string().optional(),
  salary: z.string().optional(),
  loc: z.string().optional(),
});

export const Route = createFileRoute("/jobs/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Open Jobs — HeadHunt" },
      { name: "description", content: "Browse executive and management opportunities across Vietnam and Asia." },
    ],
  }),
  component: JobsList,
});

function JobsList() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState(search.q ?? "");

  const update = (patch: Record<string, string | undefined>) => {
    navigate({ search: (prev: Record<string, string | undefined>) => ({ ...prev, ...patch }) });
  };

  const filtered = useMemo(() => {
    return JOBS.filter((j) => {
      if (search.industry && j.industry !== search.industry) return false;
      if (search.fn && j.function !== search.fn) return false;
      if (search.level && j.level !== search.level) return false;
      if (search.salary && j.salaryBand !== search.salary) return false;
      if (search.loc && !j.location.includes(search.loc)) return false;
      if (q && !(j.title + j.code + j.industry).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    }).sort((a, b) => b.postedDate.localeCompare(a.postedDate));
  }, [search, q]);

  return (
    <>
      <section className="bg-subtle-gradient">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <h1 className="font-display text-5xl font-bold">Open opportunities</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">{JOBS.length} active mandates across industries and geographies.</p>
          <div className="mt-8 flex items-center gap-3 rounded-xl border border-border bg-background p-2 shadow-soft">
            <Search className="ml-2 h-5 w-5 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Search by job code, title or industry"
              className="flex-1 bg-transparent px-2 py-2 text-sm outline-none" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[280px_1fr] md:px-6">
        <aside className="space-y-5 md:sticky md:top-20 md:self-start">
          <FilterGroup label="Industry" value={search.industry}
            options={INDUSTRIES} onChange={(v) => update({ industry: v })} />
          <FilterGroup label="Function" value={search.fn}
            options={FUNCTIONS} onChange={(v) => update({ fn: v })} />
          <FilterGroup label="Level" value={search.level}
            options={LEVELS as readonly string[]} onChange={(v) => update({ level: v })} />
          <FilterGroup label="Salary"
            value={search.salary}
            options={SALARY_BANDS.map((s) => s.value)}
            renderLabel={(v) => SALARY_BANDS.find((s) => s.value === v)?.label ?? v}
            onChange={(v) => update({ salary: v })} />
          <FilterGroup label="Location"
            value={search.loc}
            options={[...VN_CITIES, ...INTL_COUNTRIES]}
            onChange={(v) => update({ loc: v })} />
        </aside>
        <div>
          <div className="mb-4 text-sm text-muted-foreground">{filtered.length} job{filtered.length !== 1 && "s"} found</div>
          <div className="space-y-4">
            {filtered.map((j) => (
              <Link key={j.code} to="/jobs/$code" params={{ code: j.code }}
                className="group block rounded-2xl border border-border bg-card p-6 transition-smooth hover:border-primary hover:shadow-elegant">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-muted-foreground">{j.code}</div>
                    <h2 className="mt-1 font-display text-xl font-semibold transition-smooth group-hover:text-primary">{j.title}</h2>
                  </div>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{j.industry}</span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{j.location}</span>
                  <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4" />{j.function}</span>
                  <span className="inline-flex items-center gap-1.5"><DollarSign className="h-4 w-4" />{SALARY_BANDS.find(s => s.value === j.salaryBand)?.label}</span>
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" />{j.postedDate}</span>
                </div>
              </Link>
            ))}
            {filtered.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
                No jobs match your filters.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function FilterGroup({ label, value, options, onChange, renderLabel }: {
  label: string; value?: string; options: readonly string[];
  onChange: (v: string | undefined) => void; renderLabel?: (v: string) => string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="space-y-1.5">
        <button onClick={() => onChange(undefined)}
          className={`block w-full rounded-md px-2 py-1.5 text-left text-sm transition-smooth ${!value ? "bg-accent text-accent-foreground font-medium" : "hover:bg-secondary"}`}>
          All
        </button>
        {options.map((o) => (
          <button key={o} onClick={() => onChange(o)}
            className={`block w-full rounded-md px-2 py-1.5 text-left text-sm transition-smooth ${value === o ? "bg-accent text-accent-foreground font-medium" : "hover:bg-secondary"}`}>
            {renderLabel ? renderLabel(o) : o}
          </button>
        ))}
      </div>
    </div>
  );
}
