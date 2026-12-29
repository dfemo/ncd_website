/**
 * Full-width wash with a wavy lower edge. It slides up behind the site header,
 * so every page must start with one.
 */
export function Banner({
  title,
  lead,
  children,
}: {
  title?: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative -mt-32 overflow-hidden pt-32 text-white">
      {/* Stops short of the edge so no sliver of colour shows below the wave */}
      <div aria-hidden className="wash absolute inset-x-0 bottom-1 top-0"><div className="rays h-full" /></div>
      <div className="relative mx-auto max-w-3xl px-6 pb-28 pt-9 text-center sm:pb-36">
        {children ?? (
          <>
            <h1 className="text-4xl sm:text-5xl">{title}</h1>
            {lead && <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/90">{lead}</p>}
          </>
        )}
      </div>
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 bottom-0 h-20 w-full text-white sm:h-28">
        <path fill="currentColor" d="M0 22C90 4 150 58 250 62S390 40 470 78s120 20 200 44 130-24 210-42 130 22 230 12 130-60 210-52 70-26 120-22v122H0z" />
      </svg>
    </div>
  );
}

export function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`mx-auto w-full max-w-[1240px] px-4 py-10 sm:px-8 sm:py-14 ${className}`}>{children}</section>;
}
