import Link from "next/link";
import { Logo } from "./Logo";
import { NAV, PORTAL_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="rounded-[2rem] bg-ink px-6 py-12 text-white sm:px-12">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm text-white/60">
            <span className="mb-2 block font-medium italic text-rose">&ldquo;Shaping Every Race&rdquo;</span>
            New Covenant District Youth — one fellowship across every branch, growing in faith, friendship and service.
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-white/40">Explore</p>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-white/80 hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-white/40">Members</p>
          <ul className="space-y-2 text-sm">
            <li><a href={`${PORTAL_URL}/login`} className="text-white/80 hover:text-white">Member log in</a></li>
            <li><a href={`${PORTAL_URL}/signup`} className="text-white/80 hover:text-white">Join the youth</a></li>
            <li><a href={`${PORTAL_URL}/activate`} className="text-white/80 hover:text-white">Activate your account</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">© New Covenant District Youth. All rights reserved.</p>
    </footer>
  );
}
