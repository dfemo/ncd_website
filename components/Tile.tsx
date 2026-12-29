import Link from "next/link";
import { Motif, type MotifKind } from "./Motif";
import { Arrow } from "./ui";

export type TileProps = { title: string; text: string; href: string; tone: string; motif: MotifKind; className?: string };

export function Tile({ title, text, href, tone, motif, className = "" }: TileProps) {
  return (
    <Link href={href} className={`group relative flex min-h-64 flex-col overflow-hidden p-7 text-white ${tone} ${className}`}>
      <Motif kind={motif} className="absolute inset-y-0 right-0 h-full w-full opacity-[0.16] transition-transform duration-500 group-hover:scale-105" />
      <h2 className="relative text-3xl sm:text-4xl">{title}</h2>
      <p className="relative mb-6 mt-4 max-w-lg leading-relaxed">{text}</p>
      <span className="relative mt-auto grid h-9 w-9 place-items-center self-end border-2 border-gold transition-colors group-hover:bg-gold group-hover:text-ink">
        <Arrow />
      </span>
    </Link>
  );
}
