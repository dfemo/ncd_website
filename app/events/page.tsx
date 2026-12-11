import type { Metadata } from "next";
import { Page, PageIntro, Sheet } from "@/components/PageFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { Pending } from "@/components/Placeholder";

export const metadata: Metadata = { title: "Events" };

// Sample programme types; replace with the district calendar (or feed from the API) when ready.
const EVENTS = [
  { kind: "District", title: "District Youth Convention", when: "Date to be announced", where: "Headquarter", tone: "bg-violet" },
  { kind: "Retreat", title: "Youth Camp & Retreat", when: "Date to be announced", where: "Venue to be announced", tone: "bg-rose" },
  { kind: "Online", title: "Cross-Branch Prayer Night", when: "Monthly", where: "Online — all branches", tone: "bg-ember" },
  { kind: "Outreach", title: "Community Outreach Day", when: "Date to be announced", where: "Every branch", tone: "bg-periwinkle" },
];

export default function EventsPage() {
  return (
    <Page>
      <Sheet withHeader>
        <PageIntro
          eyebrow="Events"
          title="Gather, Worship, Serve"
          lead={<>Conventions, camps, prayer nights and outreach across the district. <Pending>Sample listings, to be replaced with the district calendar.</Pending></>}
        />
        <ul className="grid gap-4 px-6 pb-14 sm:px-12 md:grid-cols-2">
          {EVENTS.map((e) => (
            <li key={e.title} className="grid grid-cols-[110px_1fr] gap-4 rounded-[1.75rem] bg-soft p-3 sm:grid-cols-[140px_1fr]">
              <div className={`grid place-items-center rounded-2xl ${e.tone} p-4 text-center text-sm text-white`}>{e.kind}</div>
              <div className="py-3 pr-3">
                <h2 className="text-xl">{e.title}</h2>
                <p className="mt-2 text-sm text-muted">{e.when}</p>
                <p className="text-sm text-muted">{e.where}</p>
              </div>
            </li>
          ))}
        </ul>
      </Sheet>
      <SiteFooter />
    </Page>
  );
}
