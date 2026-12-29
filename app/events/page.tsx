import type { Metadata } from "next";
import { Motif, type MotifKind } from "@/components/Motif";
import { Banner, Section } from "@/components/PageFrame";
import { Pending } from "@/components/Placeholder";

export const metadata: Metadata = { title: "Events" };

// Sample programme types; replace with the district calendar (or feed from the API) when ready.
const EVENTS: { kind: string; title: string; when: string; where: string; tone: string; motif: MotifKind }[] = [
  { kind: "District", title: "District Youth Convention", when: "Date to be announced", where: "Headquarter", tone: "bg-plum", motif: "people" },
  { kind: "Retreat", title: "Youth Camp & Retreat", when: "Date to be announced", where: "Venue to be announced", tone: "bg-teal", motif: "tent" },
  { kind: "Online", title: "Cross-Branch Prayer Night", when: "Monthly", where: "Online — all branches", tone: "bg-indigo", motif: "cross" },
  { kind: "Outreach", title: "Community Outreach Day", when: "Date to be announced", where: "Every branch", tone: "bg-bronze", motif: "globe" },
];

export default function EventsPage() {
  return (
    <>
      <Banner title="Events" lead="Conventions, camps, prayer nights and outreach across the district." />
      <Section>
        <p className="mb-10 text-center"><Pending>Sample listings, to be replaced with the district calendar.</Pending></p>
        <ul className="grid gap-4 md:grid-cols-2">
          {EVENTS.map((e) => (
            <li key={e.title} className="grid grid-cols-[110px_1fr] bg-soft sm:grid-cols-[180px_1fr]">
              <div className={`relative grid min-h-44 place-items-center overflow-hidden font-display text-lg text-white sm:text-xl ${e.tone}`}>
                <Motif kind={e.motif} className="absolute inset-0 h-full w-full opacity-20" />
                <span className="relative">{e.kind}</span>
              </div>
              <div className="self-center p-5 sm:p-7">
                <h2 className="text-2xl">{e.title}</h2>
                <p className="mt-3">{e.when}</p>
                <p className="text-muted">{e.where}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
