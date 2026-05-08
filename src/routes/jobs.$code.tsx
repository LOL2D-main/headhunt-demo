import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { JOBS, SALARY_BANDS } from "@/lib/jobs-data";
import { ArrowLeft, MapPin, Briefcase, DollarSign, Calendar, Share2, Check } from "lucide-react";

export const Route = createFileRoute("/jobs/$code")({
  loader: ({ params }) => {
    const job = JOBS.find((j) => j.code === params.code);
    if (!job) throw notFound();
    return { job };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.job.title} (${loaderData.job.code}) — HeadHunt` },
      { name: "description", content: loaderData.job.description },
      { property: "og:title", content: `${loaderData.job.title} — HeadHunt` },
      { property: "og:description", content: loaderData.job.description },
    ] : [],
  }),
  component: JobDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Job not found</h1>
      <Link to="/jobs" className="mt-6 inline-flex text-primary">← Back to all jobs</Link>
    </div>
  ),
});

function JobDetail() {
  const { job } = Route.useLoaderData();
  const [showApply, setShowApply] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <Link to="/jobs" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> All jobs
      </Link>
      <div className="mt-6 rounded-3xl border border-border bg-card p-8 shadow-soft md:p-12">
        <div className="text-xs font-mono text-muted-foreground">{job.code}</div>
        <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">{job.title}</h1>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location}</span>
          <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4" />{job.industry} · {job.function}</span>
          <span className="inline-flex items-center gap-1.5"><DollarSign className="h-4 w-4" />{SALARY_BANDS.find(s=>s.value===job.salaryBand)?.label}</span>
          <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" />Posted {job.postedDate}</span>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {[job.level, job.employment, job.jobType, job.workMode].map((t) => (
            <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{t}</span>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="font-display text-2xl font-semibold">Job description</h2>
          <p className="mt-3 text-muted-foreground">{job.description}</p>
        </div>
        <div className="mt-8">
          <h2 className="font-display text-2xl font-semibold">Requirements</h2>
          <ul className="mt-3 space-y-2">
            {job.requirements.map((r: string) => (
              <li key={r} className="flex gap-3 text-sm"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{r}</li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <button onClick={() => setShowApply(true)}
            className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-smooth hover:bg-primary/90">
            Apply for this role
          </button>
          <button onClick={() => navigator.share?.({ title: job.title, url: window.location.href }).catch(() => {})}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-smooth hover:border-primary hover:text-primary">
            <Share2 className="h-4 w-4" /> Share
          </button>
        </div>
      </div>

      {showApply && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4" onClick={() => setShowApply(false)}>
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card p-8 shadow-elegant" onClick={(e) => e.stopPropagation()}>
            {submitted ? (
              <div className="text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-gradient text-primary-foreground"><Check className="h-6 w-6" /></div>
                <h3 className="mt-4 font-display text-2xl font-bold">Application sent!</h3>
                <p className="mt-2 text-muted-foreground">A confirmation email is on its way. Our team will review your CV shortly.</p>
                <button onClick={() => setShowApply(false)} className="mt-6 rounded-md bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground">Close</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-3">
                <h3 className="font-display text-2xl font-bold">Apply: {job.title}</h3>
                <Field label="Full name" required><input required className="input2" /></Field>
                <div className="grid gap-3 md:grid-cols-2">
                  <Field label="Year of birth" required><input required type="number" min={1950} max={2010} className="input2" /></Field>
                  <Field label="Mobile" required><input required className="input2" /></Field>
                </div>
                <Field label="Email" required><input required type="email" className="input2" /></Field>
                <Field label="Strengths" required><textarea required rows={3} className="input2 resize-none" /></Field>
                <Field label="Expected salary (USD)" required><input required className="input2" /></Field>
                <Field label="CV attachment" required>
                  <input required type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
                    className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-secondary file:px-4 file:py-2 file:text-sm file:font-medium" />
                </Field>
                <button className="w-full rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:bg-primary/90">
                  Submit application
                </button>
              </form>
            )}
            <style>{`.input2{width:100%;border-radius:0.5rem;border:1px solid var(--color-border);background:var(--color-background);padding:0.5rem 0.75rem;font-size:0.875rem;outline:none}.input2:focus{border-color:var(--color-primary);box-shadow:0 0 0 3px color-mix(in oklab,var(--color-primary) 15%,transparent)}`}</style>
          </div>
        </div>
      )}
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}{required && <span className="text-primary"> *</span>}</span>
      {children}
    </label>
  );
}
