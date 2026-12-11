import type { Metadata } from "next";
import { Page, PageIntro, Sheet } from "@/components/PageFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { Cube, Heart, Orb } from "@/components/Illustrations";

export const metadata: Metadata = { title: "Media" };

const TILES = [
  { label: "Convention highlights", tone: "bg-violet-deep", art: <Orb className="w-40" />, span: "sm:col-span-2 sm:row-span-2" },
  { label: "Choir & worship", tone: "bg-rose", art: <Heart className="w-24" />, span: "" },
  { label: "Camp moments", tone: "bg-sun", art: <Cube className="w-20" />, span: "" },
  { label: "Outreach", tone: "bg-ember", art: <Heart className="w-24" />, span: "" },
  { label: "Sermons & talks", tone: "bg-periwinkle", art: <Cube className="w-20" tint="#f9c6ea" />, span: "" },
];

export default function MediaPage() {
  return (
    <Page>
      <Sheet withHeader>
        <PageIntro eyebrow="Media" title="Moments Worth Sharing" lead="Photos, videos and sermons from across the district. Albums will appear here as branches upload them." />
        <div className="grid auto-rows-[180px] gap-4 px-6 pb-14 sm:grid-cols-4 sm:px-12">
          {TILES.map((t) => (
            <figure key={t.label} className={`relative flex items-end overflow-hidden rounded-[1.5rem] ${t.tone} p-5 ${t.span}`}>
              <div className="float absolute right-4 top-4 opacity-90">{t.art}</div>
              <figcaption className="relative rounded-full bg-white/90 px-3 py-1 text-sm text-ink">{t.label}</figcaption>
            </figure>
          ))}
        </div>
      </Sheet>
      <SiteFooter />
    </Page>
  );
}
