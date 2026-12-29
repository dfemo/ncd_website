export type MotifKind = "arches" | "cross" | "book" | "people" | "globe" | "tent" | "speech" | "music" | "leaves";

const art: Record<MotifKind, React.ReactNode> = {
  arches: [0, 1, 2, 3].map((i) => (
    <path key={i} d={`M${20 + i * 18} 150V${82 + i * 8}C${20 + i * 18} ${48 + i * 12} ${62 + i * 9} ${22 + i * 15} 100 ${4 + i * 19}C${138 - i * 9} ${22 + i * 15} ${180 - i * 18} ${48 + i * 12} ${180 - i * 18} ${82 + i * 8}V150`} />
  )),
  cross: (
    <>
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d="M100 22V-90" transform={`rotate(${i * 15} 100 62)`} />
      ))}
      <path d="M93 32h14v20h20v14h-20v44H93V66H73V52h20z" fill="currentColor" stroke="none" />
    </>
  ),
  book: (
    <>
      <path d="M100 46C80 30 50 28 22 34v74c28-6 58-4 78 12 20-16 50-18 78-12V34c-28-6-58-4-78 12zM100 46v74" />
      {[52, 66, 80].map((y) => <path key={y} d={`M36 ${y - 4}c18-3 36-1 50 6M164 ${y - 4}c-18-3-36-1-50 6`} />)}
    </>
  ),
  people: (
    <g fill="currentColor" stroke="none">
      {[[30, 74], [100, 62], [170, 74]].map(([x, y]) => (
        <g key={x} opacity={x === 100 ? 1 : 0.6}>
          <circle cx={x} cy={y} r="17" />
          <path d={`M${x - 34} 150c0-40 14-54 34-54s34 14 34 54z`} />
        </g>
      ))}
    </g>
  ),
  globe: (
    <>
      <circle cx="100" cy="72" r="58" />
      <ellipse cx="100" cy="72" rx="26" ry="58" />
      <path d="M42 72h116M100 14v116M50 43h100M50 101h100" />
    </>
  ),
  tent: (
    <>
      <path d="M12 118L100 26l88 92zM100 26l-24 92M100 26l24 92M100 26V12M0 118h200" />
      <circle cx="166" cy="32" r="11" fill="currentColor" stroke="none" />
    </>
  ),
  speech: (
    <>
      <path d="M22 24h108v58H66L44 102V82H22z" />
      <path d="M144 48h36v52h-18v18l-20-18H84V94" />
      <path d="M38 44h76M38 60h50" />
    </>
  ),
  music: (
    <>
      {[40, 54, 68, 82, 96].map((y) => <path key={y} d={`M-10 ${y}c50-26 80 26 120 4s60-18 100 0`} />)}
      <path d="M72 92V36l52-10v54" strokeWidth="4" />
      <ellipse cx="62" cy="93" rx="11" ry="8" fill="currentColor" stroke="none" />
      <ellipse cx="114" cy="81" rx="11" ry="8" fill="currentColor" stroke="none" />
    </>
  ),
  leaves: (
    <>
      <path d="M100 150V20" />
      {[36, 66, 96].map((y) => (
        <path key={y} d={`M100 ${y + 24}c-12-26-34-32-60-28 8 24 30 36 60 28zM100 ${y + 24}c12-26 34-32 60-28-8 24-30 36-60 28z`} />
      ))}
    </>
  ),
};

/** Line artwork used where the site will later carry photographs. */
export function Motif({ kind, className = "" }: { kind: MotifKind; className?: string }) {
  return (
    <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className={className}>
      {art[kind]}
    </svg>
  );
}
