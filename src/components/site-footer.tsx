import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-semibold">HeadHunt</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Executive search & professional recruitment, building leadership teams across Vietnam and the region.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/experts" className="hover:text-primary">Our Experts</Link></li>
            <li><Link to="/clients" className="hover:text-primary">Clients</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">For Candidates</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/jobs" className="hover:text-primary">Browse Jobs</Link></li>
            <li><Link to="/industries" className="hover:text-primary">Industries</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Ho Chi Minh City, Vietnam</li>
            <li>hello@talentmatch.vn</li>
            <li><Link to="/contact" className="hover:text-primary">Contact form →</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:px-6">
          <p>© {new Date().getFullYear()} Talent Match. All rights reserved.</p>
          <p>Executive Search · Professional Recruitment · Training</p>
        </div>
      </div>
    </footer>
  );
}
