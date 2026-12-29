/** Marks content waiting for the district's real copy or photos. */
export function Pending({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-[#f9e6b8] px-1.5 py-0.5 text-[0.95em] text-ink">{children}</span>;
}
