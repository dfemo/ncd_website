import { Suspense } from "react";
import { SiteHeader } from "./SiteHeader";
import { Logo } from "./Logo";

/**
 * A page section. Light sections sit straight on the white page (no card, no
 * extra background layer); dark sections are a single rounded colour panel.
 * `withHeader` renders the site header above the section, on the page itself.
 */
export function Sheet({
  children,
  className = "",
  tone = "light",
  withHeader = false,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
  withHeader?: boolean;
}) {
  return (
    <>
      {withHeader && (
        <Suspense
          fallback={
            <div className="flex items-center justify-between py-5">
              <Logo />
            </div>
          }
        >
          <SiteHeader />
        </Suspense>
      )}
      <section
        className={`relative ${tone === "dark" ? "overflow-hidden rounded-[2rem] bg-violet-deep text-white" : ""} ${className}`}
      >
        {children}
      </section>
    </>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto flex w-full max-w-[1240px] flex-col gap-6 px-4 pb-6 sm:px-8">{children}</main>;
}

export function PageIntro({ eyebrow, title, lead }: { eyebrow?: string; title: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-2 pb-12 pt-8 text-center sm:pt-12">
      {eyebrow && <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">{eyebrow}</p>}
      <h1 className="display text-3xl sm:text-5xl">{title}</h1>
      {lead && <p className="mx-auto mt-5 max-w-2xl text-base text-muted">{lead}</p>}
    </div>
  );
}
