import Link from "next/link";
import { Logo } from "./Logo";
import { NAV, PORTAL_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-6 border-t border-line pt-12 pb-4">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">
            <span className="mb-2 block font-medium italic text-violet">&ldquo;Shaping Every Race&rdquo;</span>
            New Covenant District Youth — one fellowship across every branch, growing in faith, friendship and service.
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">Explore</p>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-ink/80 hover:text-ink">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">Members</p>
          <ul className="space-y-2 text-sm">
            <li><a href={`${PORTAL_URL}/login`} className="text-ink/80 hover:text-ink">Member log in</a></li>
            <li><a href={`${PORTAL_URL}/signup`} className="text-ink/80 hover:text-ink">Join the youth</a></li>
            <li><a href={`${PORTAL_URL}/activate`} className="text-ink/80 hover:text-ink">Activate your account</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-12 border-t border-line pt-6 text-xs text-muted">© New Covenant District Youth. All rights reserved.</p>
    </footer>
  );
}
