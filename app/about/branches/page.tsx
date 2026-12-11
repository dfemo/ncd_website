import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { Page, PageIntro, Sheet } from "@/components/PageFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { API_URL, PORTAL_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Branches" };

type BranchNode = { id: string; name: string; code: string; location: string | null; subBranches: BranchNode[] };

// Used if the API is unreachable at build/render time; mirrors the backend seed.
const FALLBACK: BranchNode[] = [
  { id: "hq", name: "Headquarter", code: "HQ", location: "Lagos, Nigeria", subBranches: [] },
  { id: "locm", name: "LOCM", code: "LOCM", location: null, subBranches: [] },
  {
    id: "ikd", name: "Ikorodu", code: "IKD", location: "Ikorodu, Lagos",
    subBranches: [
      { id: "agb", name: "Agbede", code: "IKD-AGB", location: "Agbede, Ikorodu", subBranches: [] },
      { id: "ito", name: "Ita Oluwo", code: "IKD-ITO", location: "Ita Oluwo, Ikorodu", subBranches: [] },
      { id: "ond", name: "Ondo", code: "IKD-OND", location: "Ondo", subBranches: [] },
    ],
  },
  { id: "vog", name: "VOG", code: "VOG", location: null, subBranches: [] },
  { id: "ita", name: "Italy", code: "ITA", location: "Italy", subBranches: [] },
  { id: "usa", name: "USA", code: "USA", location: "United States", subBranches: [] },
  { id: "man", name: "Manchester", code: "MAN", location: "Manchester, United Kingdom", subBranches: [] },
];

async function getBranches(): Promise<BranchNode[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`${API_URL}/api/branches`);
    if (!res.ok) return FALLBACK;
    const data = (await res.json()) as BranchNode[];
    return data.length ? data : FALLBACK;
  } catch {
    return FALLBACK;
  }
}

const tones = ["bg-violet text-white", "bg-rose text-white", "bg-ember text-white", "bg-periwinkle text-white", "bg-violet-deep text-white", "bg-sun text-ink"];

export default async function BranchesPage() {
  const branches = await getBranches();
  return (
    <Page>
      <Sheet withHeader>
        <PageIntro
          eyebrow="About NCD"
          title="Our Branches"
          lead="Find a youth fellowship near you. Every branch is part of one district family."
        />
        <ul className="grid gap-4 px-6 pb-14 sm:grid-cols-2 sm:px-12 lg:grid-cols-3">
          {branches.map((b, i) => (
            <li key={b.id} className="rounded-[1.75rem] bg-soft p-3">
              <div className={`rounded-2xl p-6 ${tones[i % tones.length]}`}>
                <p className="text-xs opacity-80">{b.code}</p>
                <h2 className="mt-10 text-3xl">{b.name}</h2>
                {b.location && <p className="mt-1 text-sm opacity-80">{b.location}</p>}
              </div>
              {b.subBranches.length > 0 && (
                <div className="px-4 pb-2 pt-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-muted">Sub-branches</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {b.subBranches.map((s) => (
                      <li key={s.id} className="rounded-full bg-white px-3 py-1 text-sm">{s.name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="px-6 pb-14 text-center">
          <a href={`${PORTAL_URL}/signup`} className="inline-block rounded-xl bg-ink px-7 py-3.5 text-sm text-white">Join your branch</a>
        </div>
      </Sheet>
      <SiteFooter />
    </Page>
  );
}
