import type { Metadata } from "next";
import { Page, PageIntro, Sheet } from "@/components/PageFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { Bubble } from "@/components/Illustrations";
import { Pending } from "@/components/Placeholder";

export const metadata: Metadata = { title: "Youth Speaks" };

const STORIES = [
  { topic: "Faith", title: "Finding my place in the fellowship", tone: "bg-violet" },
  { topic: "Career", title: "Faith at work: lessons from my first job", tone: "bg-ember" },
  { topic: "Diaspora", title: "Staying connected from abroad", tone: "bg-rose" },
  { topic: "Service", title: "What outreach taught me about love", tone: "bg-periwinkle" },
];

export default function YouthSpeaksPage() {
  return (
    <Page>
      <Sheet withHeader tone="dark">
        <div className="grain pointer-events-none absolute inset-0 opacity-40" />
        <Bubble className="float absolute right-[8%] top-28 hidden w-56 md:block" />
        <div className="relative max-w-2xl px-6 pb-20 pt-12 sm:px-12">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-white/60">Youth Speaks</p>
          <h1 className="display text-5xl sm:text-7xl">Your Voice. Your Story.</h1>
          <p className="mt-6 text-lg text-white/75">Testimonies, reflections and honest conversations from young people in every branch.</p>
        </div>
      </Sheet>
      <Sheet>
        <PageIntro title="Latest Stories" lead={<Pending>Sample topics, to be replaced with published stories.</Pending>} />
        <ul className="grid gap-4 px-6 pb-14 sm:grid-cols-2 sm:px-12">
          {STORIES.map((s) => (
            <li key={s.title} className="rounded-[1.75rem] bg-soft p-3">
              <div className={`h-40 rounded-2xl ${s.tone}`} />
              <div className="p-4">
                <p className="text-xs uppercase tracking-[0.15em] text-muted">{s.topic}</p>
                <h2 className="mt-2 text-xl">{s.title}</h2>
              </div>
            </li>
          ))}
        </ul>
      </Sheet>
      <SiteFooter />
    </Page>
  );
}
