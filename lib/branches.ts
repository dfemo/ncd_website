import { cacheLife } from "next/cache";
import { API_URL } from "./site";

export type BranchNode = { id: string; name: string; code: string; location: string | null; subBranches: BranchNode[] };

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

export async function getBranches(): Promise<BranchNode[]> {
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
