"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { NAV, PORTAL_URL } from "@/lib/site";

const underline = "border-b-[3px] pb-1 pt-1.5 transition-colors";

/**
 * Utility links sit on the banner and scroll away; the negative sticky offset
 * leaves only the white card pinned. Total height is h-32, which Banner offsets.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky -top-10 z-40 h-32 shrink-0 px-3 font-display sm:px-4">
      <div className="flex h-12 items-center justify-between gap-6 px-3 text-white sm:px-6">
        <p className="whitespace-nowrap italic">&ldquo;Shaping Every Race&rdquo;</p>
        <ul className="flex items-center gap-7">
          <li className="hidden md:block"><Link href="/about/branches" className="hover:underline">Find your branch</Link></li>
          <li className="hidden md:block"><a href={`${PORTAL_URL}/activate`} className="hover:underline">Activate your account</a></li>
          <li>
            <a href={`${PORTAL_URL}/login`} className="flex items-center gap-2 whitespace-nowrap hover:underline">
              Member log in
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M7 2h8.5v14H7M1 9h10M7.5 5.5L11 9l-3.5 3.5" />
              </svg>
            </a>
          </li>
        </ul>
      </div>

      <div
        className="relative flex h-20 items-center justify-between gap-4 rounded-[1.25rem] bg-white px-4 shadow-[0_4px_20px_rgb(84_16_31/0.18)] sm:px-7"
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-lg">
            {NAV.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex items-center gap-1.5 whitespace-nowrap ${underline} ${isActive(item.href) ? "border-gold" : "border-transparent hover:border-gold/50"}`}
                >
                  {item.label}
                  {item.children && (
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className="transition-transform group-hover:rotate-180">
                      <path d="M1.5 3.5L5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    </svg>
                  )}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-5 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="overflow-hidden rounded-xl bg-white py-2 shadow-[0_10px_30px_rgb(84_16_31/0.22)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block px-5 py-3 hover:bg-soft">
                            <span className="block text-lg text-wine">{c.label}</span>
                            <span className="block font-sans text-sm text-muted">{c.description}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
            <li>
              <a href={`${PORTAL_URL}/signup`} className="block whitespace-nowrap rounded-lg bg-wine px-5 py-2.5 text-white transition-colors hover:bg-wine-deep">
                Join the Youth
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="flex h-11 items-center gap-2 px-1 text-lg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
          <svg width="22" height="22" viewBox="0 0 20 20" aria-hidden className="text-wine">
            <path d={open ? "M4 4l12 12M16 4L4 16" : "M2 5h16M2 10h16M2 15h16"} stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Main"
            className="absolute inset-x-0 top-[5.5rem] max-h-[calc(100dvh-9.5rem)] overflow-y-auto rounded-[1.25rem] bg-white p-5 shadow-[0_10px_30px_rgb(84_16_31/0.3)] lg:hidden"
          >
            <ul>
              {NAV.map((item) => (
                <li key={item.href} className="border-b border-line py-1.5">
                  <Link href={item.href} onClick={() => setOpen(false)} className="inline-block py-2 text-xl">
                    <span className={`${underline} ${isActive(item.href) ? "border-gold" : "border-transparent"}`}>{item.label}</span>
                  </Link>
                  {item.children && (
                    <ul className="pb-2 pl-4">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={() => setOpen(false)} className="block py-2 text-lg text-wine">{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <a href={`${PORTAL_URL}/signup`} className="mt-5 block rounded-lg bg-wine py-3 text-center text-lg text-white">Join the Youth</a>
            <a href={`${PORTAL_URL}/activate`} className="mt-1 block py-3 text-center text-lg text-wine">Activate your account</a>
          </nav>
        )}
      </div>
    </header>
  );
}
