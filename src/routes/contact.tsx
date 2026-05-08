import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Mail, Phone } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — HeadHunt" },
      { name: "description", content: "Get in touch with Talent Match for executive search and recruitment partnerships." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="bg-subtle-gradient">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-28">
          <h1 className="font-display text-5xl font-bold md:text-6xl">Let's talk</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Tell us about your hiring need — we'll respond within one business day.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="space-y-6 md:col-span-2">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-semibold">Office</div>
                <div className="text-sm text-muted-foreground">District 1, Ho Chi Minh City, Vietnam</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-sm text-muted-foreground">hello@talentmatch.vn</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-semibold">Phone</div>
                <div className="text-sm text-muted-foreground">+84 28 0000 0000</div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe title="Map" className="h-64 w-full" loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=106.69%2C10.77%2C106.71%2C10.78&layer=mapnik" />
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-4 rounded-2xl border border-border bg-card p-8 shadow-soft md:col-span-3">
            {sent ? (
              <div className="grid h-full place-items-center text-center">
                <div>
                  <div className="font-display text-2xl font-bold">Thank you!</div>
                  <p className="mt-2 text-muted-foreground">We've received your message and will get back to you shortly.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Full name" required><input required className="input" /></Field>
                  <Field label="Company" required><input required className="input" /></Field>
                  <Field label="Email" required><input required type="email" className="input" /></Field>
                  <Field label="Phone"><input className="input" /></Field>
                </div>
                <Field label="How can we help?" required>
                  <textarea required rows={5} className="input resize-none" />
                </Field>
                <p className="text-xs text-muted-foreground">Protected by reCAPTCHA (to be enabled).</p>
                <button className="w-full rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:bg-primary/90">
                  Send message
                </button>
              </>
            )}
          </form>
        </div>
      </section>
      <style>{`.input{width:100%;border-radius:0.5rem;border:1px solid var(--color-border);background:var(--color-background);padding:0.625rem 0.75rem;font-size:0.875rem;outline:none;transition:all .2s}.input:focus{border-color:var(--color-primary);box-shadow:0 0 0 3px color-mix(in oklab,var(--color-primary) 15%,transparent)}`}</style>
    </>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}{required && <span className="text-primary"> *</span>}</span>
      {children}
    </label>
  );
}
