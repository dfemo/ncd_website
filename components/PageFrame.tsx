import { Suspense } from "react";
import { SiteHeader } from "./SiteHeader";
import { Logo } from "./Logo";

/** The white rounded "sheet" each section sits on, as in the reference design. */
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
    <section
      className={`relative overflow-hidden rounded-[2rem] ${tone === "dark" ? "bg-violet-deep text-white" : "bg-white"} ${className}`}
    >
      {withHeader && (
        <Suspense
          fallback={
            <div className="flex items-center justify-between px-5 py-5 sm:px-10">
              <Logo light={tone === "dark"} />
            </div>
          }
        >
          <SiteHeader tone={tone} />
        </Suspense>
      )}
      {children}
    </section>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-3 py-3 sm:gap-6 sm:px-6 sm:py-6">{children}</main>;
}

export function PageIntro({ eyebrow, title, lead }: { eyebrow?: string; title: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-16 pt-10 text-center sm:pt-16">
      {eyebrow && <p className="mb-4 text-sm uppercase tracking-[0.2em] text-muted">{eyebrow}</p>}
      <h1 className="display text-4xl sm:text-6xl">{title}</h1>
      {lead && <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">{lead}</p>}
    </div>
  );
}
