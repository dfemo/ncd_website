import Image from "next/image";
import Link from "next/link";

/** New Covenant crest with the district youth wordmark. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="New Covenant District Youth — home">
      <Image src="/crest.png" alt="" width={121} height={129} priority className="h-11 w-auto" />
      <span className="whitespace-nowrap leading-none">
        <span className={`block text-[1.05rem] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>New Covenant</span>
        <span className={`mt-1 block text-xs font-medium uppercase tracking-[0.14em] ${light ? "text-rose" : "text-violet"}`}>District Youth</span>
      </span>
    </Link>
  );
}
