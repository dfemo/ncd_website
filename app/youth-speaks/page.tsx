import type { Metadata } from "next";
import { Motif, type MotifKind } from "@/components/Motif";
import { Banner, Section } from "@/components/PageFrame";
import { Pending } from "@/components/Placeholder";
import { RuledHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Youth Speaks" };

const STORIES: { topic: string; title: string; tone: string; motif: MotifKind }[] = [
  { topic: "Faith", title: "Finding my place in the fellowship", tone: "bg-plum", motif: "cross" },
  { topic: "Career", title: "Faith at work: lessons from my first job", tone: "bg-teal", motif: "book" },
  { topic: "Diaspora", title: "Staying connected from abroad", tone: "bg-steel", motif: "globe" },
  { topic: "Service", title: "What outreach taught me about love", tone: "bg-bronze", motif: "leaves" },
];

export default function YouthSpeaksPage() {
  return (
    <>
      <Banner title="Youth Speaks" lead="Testimonies, reflections and honest conversations from young people in every branch." />
      <Section>
        <RuledHeading center>Latest stories</RuledHeading>
        <p className="mb-10 mt-7 text-center"><Pending>Sample topics, to be replaced with published stories.</Pending></p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {STORIES.map((s) => (
            <li key={s.title} className="bg-soft">
              <div className={`h-48 overflow-hidden text-white ${s.tone}`}>
                <Motif kind={s.motif} className="h-full w-full opacity-40" />
              </div>
              <div className="p-7">
                <p className="text-wine">{s.topic}</p>
                <h3 className="mt-1 text-2xl">{s.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
