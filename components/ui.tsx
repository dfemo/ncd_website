export const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-wine px-6 py-3 font-display text-lg text-white transition-colors hover:bg-wine-deep";

/** Section heading with the short gold rule beneath it. */
export function RuledHeading({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <h2 className={`text-2xl ${center ? "text-center" : ""}`}>
      {children}
      <span aria-hidden className={`mt-5 block h-[3px] w-20 bg-gold ${center ? "mx-auto" : ""}`} />
    </h2>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden className={className}>
      <path d="M2 10h15M11.5 4.5L17 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
