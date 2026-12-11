"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { NAV, PORTAL_URL } from "@/lib/site";

export function SiteHeader({ tone = "light" }: { tone?: "light" | "dark" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dark = tone === "dark";

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="relative z-30 flex items-center justify-between gap-4 px-5 py-5 sm:px-10">
      <Logo light={dark} />

      <nav aria-label="Main" className="hidden lg:block">
        <ul className={`flex items-center gap-1 rounded-2xl px-2 py-1.5 text-[0.9rem] ${dark ? "bg-white" : "bg-soft"}`}>
          {NAV.map((item) => (
            <li key={item.href} className="group relative">
              <Link
                href={item.href}
                className={`flex items-center gap-1 rounded-xl px-4 py-2 transition-colors hover:bg-white hover:text-ink ${
                  isActive(item.href) ? "bg-white font-medium text-ink shadow-sm" : "text-ink/80"
                }`}
                aria-haspopup={item.children ? "true" : undefined}
              >
                {item.label}
                {item.children && (
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className="opacity-60 transition group-hover:rotate-180">
                    <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                )}
              </Link>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full z-40 w-72 -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-2xl border border-line bg-white p-2 shadow-xl shadow-black/5">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-4 py-3 hover:bg-soft">
                          <span className="block text-sm font-medium text-ink">{c.label}</span>
                          <span className="block text-xs text-muted">{c.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="hidden items-center gap-6 lg:flex">
        <a href={`${PORTAL_URL}/login`} className={`text-[0.9rem] ${dark ? "text-white" : "text-ink"} hover:opacity-70`}>
          Log in
        </a>
        <a
          href={`${PORTAL_URL}/signup`}
          className={`rounded-xl px-5 py-2.5 text-[0.9rem] transition hover:-translate-y-0.5 ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}
        >
          Join the Youth
        </a>
      </div>

      <button
        type="button"
        className={`grid h-11 w-11 place-items-center rounded-xl lg:hidden ${dark ? "bg-white text-ink" : "bg-soft text-ink"}`}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
          {open ? (
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <div id="mobile-nav" className="absolute inset-x-3 top-[4.75rem] rounded-3xl border border-line bg-white p-4 shadow-2xl lg:hidden">
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-xl px-4 py-3 text-base hover:bg-soft">
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-2 ml-4 border-l border-line pl-3">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-soft hover:text-ink">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a href={`${PORTAL_URL}/login`} className="rounded-xl border border-line px-4 py-3 text-center text-sm">Log in</a>
            <a href={`${PORTAL_URL}/signup`} className="rounded-xl bg-ink px-4 py-3 text-center text-sm text-white">Join the Youth</a>
          </div>
        </div>
      )}
    </header>
  );
}
