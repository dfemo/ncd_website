import Image from "next/image";
import Link from "next/link";
import { NAV, PORTAL_URL } from "@/lib/site";
import { Logo } from "./Logo";
import { buttonClass } from "./ui";

const about = NAV.find((n) => n.href === "/about")!;

const columns = [
  { title: "Explore", links: NAV },
  { title: "About us", links: about.children! },
  {
    title: "Members",
    links: [
      { label: "Member log in", href: `${PORTAL_URL}/login` },
      { label: "Join the Youth", href: `${PORTAL_URL}/signup` },
      { label: "Activate your account", href: `${PORTAL_URL}/activate` },
    ],
  },
];

/** Mirrors the header: a wave, a white card, then the wine and gold wash. */
export function SiteFooter() {
  return (
    <footer className="mt-10 text-navy">
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden className="-mb-px block h-16 w-full text-sage sm:h-24">
        <path fill="currentColor" d="M0 96c120 24 190-34 310-30s170 44 290 28S790 8 910 14s180 62 300 52 150-44 230-36v110H0z" />
      </svg>

      <div className="bg-sage px-3 pb-14 sm:px-4">
        <div className="mx-auto flex max-w-[1176px] flex-col items-center gap-6 rounded-[1.25rem] bg-white px-6 py-7 text-center shadow-[0_4px_20px_rgb(23_57_92/0.1)] md:flex-row md:px-9 md:text-left">
          <Image src="/crest.png" alt="" width={121} height={129} className="h-20 w-auto" />
          <div className="flex-1 text-ink">
            <h2 className="text-2xl">There is a place for you here</h2>
            <p className="mt-1 text-muted">Create a free account and connect with the youth in your branch.</p>
          </div>
          <a href={`${PORTAL_URL}/signup`} className={buttonClass}>Join the Youth</a>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1176px] gap-x-8 gap-y-10 px-3 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1.2fr_1.2fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <div className="inline-block"><Logo /></div>
            <p className="mt-5 max-w-xs leading-relaxed">One fellowship across every branch, growing in faith, friendship and service.</p>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-xl">{c.title}</h2>
              <ul className="mt-3 space-y-0.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1 font-semibold decoration-gold decoration-2 underline-offset-4 hover:underline">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="wash px-6 py-5 text-sm text-white">
        <div className="mx-auto flex max-w-[1152px] flex-col items-center justify-between gap-2 text-center sm:flex-row">
          <p>© New Covenant District Youth. All rights reserved.</p>
          <p className="font-display text-base italic">&ldquo;Shaping Every Race&rdquo;</p>
        </div>
      </div>
    </footer>
  );
}
