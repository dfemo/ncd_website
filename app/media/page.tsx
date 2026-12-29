import type { Metadata } from "next";
import { Motif, type MotifKind } from "@/components/Motif";
import { Banner, Section } from "@/components/PageFrame";

export const metadata: Metadata = { title: "Media" };

const TILES: { label: string; tone: string; motif: MotifKind; span?: string }[] = [
  { label: "Convention highlights", tone: "bg-plum", motif: "people", span: "sm:col-span-2 sm:row-span-2" },
  { label: "Choir & worship", tone: "bg-teal", motif: "music" },
  { label: "Camp moments", tone: "bg-bronze", motif: "tent" },
  { label: "Outreach", tone: "bg-steel", motif: "globe" },
  { label: "Sermons & talks", tone: "bg-wine", motif: "book" },
];

export default function MediaPage() {
  return (
    <>
      <Banner title="Media" lead="Photos, videos and sermons from across the district. Albums will appear here as branches upload them." />
      <Section>
        <div className="grid auto-rows-[210px] sm:grid-cols-2 lg:grid-cols-4">
          {TILES.map((t) => (
            <figure key={t.label} className={`relative flex items-end overflow-hidden p-6 text-white ${t.tone} ${t.span ?? ""}`}>
              <Motif kind={t.motif} className="absolute inset-0 h-full w-full opacity-25" />
              <figcaption className="relative font-display text-2xl">{t.label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
