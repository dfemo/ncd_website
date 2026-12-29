import { Motif, type MotifKind } from "./Motif";

// left/top/width/height in % of the frame. Later tiles overlap earlier ones.
const tiles: [MotifKind, string, number, number, number, number][] = [
  ["arches", "bg-bronze", 30, 14, 42, 34],
  ["music", "bg-teal/70", 8, 10, 9, 11],
  ["globe", "bg-steel/70", 30, 3, 9, 11],
  ["leaves", "bg-plum/70", 84, 11, 9, 11],
  ["people", "bg-steel", 2, 20, 23, 30],
  ["book", "bg-plum", 22, 16, 17, 26],
  ["speech", "bg-gold", 39, 10, 13, 17],
  ["cross", "bg-wine", 54, 0, 26, 32],
  ["tent", "bg-teal", 77, 20, 14, 18],
  ["arches", "bg-indigo", 84, 36, 14, 30],
  ["cross", "bg-indigo", 0, 57, 25, 28],
  ["tent", "bg-bronze", 5, 80, 13, 16],
  ["people", "bg-wine", 19, 70, 22, 22],
  ["leaves", "bg-teal", 40, 76, 13, 17],
  ["globe", "bg-gold/70", 34, 89, 9, 11],
  ["music", "bg-steel", 54, 64, 26, 28],
  ["book", "bg-plum", 78, 70, 18, 23],
  ["speech", "bg-wine/70", 68, 88, 9, 11],
];

/** The finder panel, framed by a scatter of overlapping tiles. */
export function FinderMosaic({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto flex min-h-[540px] w-full max-w-[1060px] items-center justify-center px-4 md:min-h-[660px]">
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        {tiles.map(([kind, tone, left, top, width, height], i) => (
          <div key={i} className={`absolute overflow-hidden text-white ${tone}`} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}>
            <Motif kind={kind} className="h-full w-full opacity-60" />
          </div>
        ))}
      </div>
      <div className="relative w-full max-w-[860px] bg-white px-5 py-9 text-center sm:px-8">{children}</div>
    </div>
  );
}
