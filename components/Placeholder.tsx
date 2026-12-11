/** Marks content waiting for the district's real copy or photos. */
export function Pending({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md bg-sun/40 px-1.5 py-0.5 text-[0.95em]">{children}</span>;
}
