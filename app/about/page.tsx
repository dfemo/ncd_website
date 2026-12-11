import Link from "next/link";
import type { Metadata } from "next";
import { Page, PageIntro, Sheet } from "@/components/PageFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { NAV } from "@/lib/site";
import { Orb } from "@/components/Illustrations";

export const metadata: Metadata = { title: "About NCD" };

const about = NAV.find((n) => n.href === "/about")!;
const colors = ["bg-ember", "bg-rose", "bg-violet"];

export default function AboutPage() {
  return (
    <Page>
      <Sheet withHeader>
        <PageIntro
          eyebrow="About NCD"
          title="New Covenant District Youth"
          lead="We are the youth fellowship of New Covenant District: young people in branches across Nigeria, Italy, the USA and the United Kingdom, growing together in faith, friendship and service."
        />
        <div className="grid gap-4 px-6 pb-12 sm:px-12 md:grid-cols-3">
          {about.children!.map((c, i) => (
            <Link key={c.href} href={c.href} className={`group relative overflow-hidden rounded-[1.75rem] ${colors[i]} p-6 text-white transition hover:-translate-y-1`}>
              <p className="text-sm text-white/80">0{i + 1}</p>
              <h2 className="mt-16 text-2xl">{c.label}</h2>
              <p className="mt-1 text-sm text-white/80">{c.description}</p>
              <span className="absolute right-6 top-6 transition group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
          ))}
        </div>
      </Sheet>
      <Sheet className="grid items-center gap-8 px-6 py-16 sm:px-12 md:grid-cols-2">
        <div>
          <h2 className="display text-4xl">Our Purpose</h2>
          <p className="mt-4 text-muted">
            To raise a generation of young believers who know God, love one another across every branch, and serve their communities.
            The district youth brings branches together through shared programmes, events, mentoring and practical care for one another.
          </p>
        </div>
        <div className="relative h-64 overflow-hidden rounded-[1.75rem] bg-violet-deep">
          <Orb className="float absolute inset-0 m-auto w-64" />
        </div>
      </Sheet>
      <SiteFooter />
    </Page>
  );
}
