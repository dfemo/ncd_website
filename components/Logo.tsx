import Image from "next/image";
import Link from "next/link";

/** New Covenant crest with the district youth wordmark. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="New Covenant District Youth — home">
      <Image src="/crest.png" alt="" width={121} height={129} priority className="h-12 w-auto" />
      <span className="whitespace-nowrap font-display leading-none">
        <span className="block text-xl text-ink">New Covenant</span>
        <span className="mt-1 block text-sm font-bold uppercase tracking-wide text-wine">District Youth</span>
      </span>
    </Link>
  );
}
