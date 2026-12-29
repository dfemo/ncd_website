import type { Metadata } from "next";
import { Motif } from "@/components/Motif";
import { Banner, Section } from "@/components/PageFrame";
import { Tile } from "@/components/Tile";
import { RuledHeading } from "@/components/ui";
import { NAV } from "@/lib/site";

export const metadata: Metadata = { title: "About NCD" };

const about = NAV.find((n) => n.href === "/about")!;
const looks = [
  { tone: "bg-plum", motif: "cross" },
  { tone: "bg-teal", motif: "book" },
  { tone: "bg-steel", motif: "globe" },
] as const;

export default function AboutPage() {
  return (
    <>
      <Banner
        title="About New Covenant District Youth"
        lead="Young people in branches across Nigeria, Italy, the USA and the United Kingdom, growing together in faith, friendship and service."
      />
      <Section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <RuledHeading>Our purpose</RuledHeading>
          <p className="mt-6 leading-relaxed">
            To raise a generation of young believers who know God, love one another across every branch, and serve their communities.
            The district youth brings branches together through shared programmes, events, mentoring and practical care for one another.
          </p>
        </div>
        <div className="h-72 overflow-hidden bg-wine text-white">
          <Motif kind="arches" className="h-full w-full opacity-60" />
        </div>
      </Section>
      <div className="grid px-3 sm:px-4 md:grid-cols-3">
        {about.children!.map((c, i) => (
          <Tile key={c.href} title={c.label} text={c.description} href={c.href} {...looks[i]} />
        ))}
      </div>
    </>
  );
}
