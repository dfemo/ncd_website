"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { BranchNode } from "@/lib/branches";
import { BranchFinder } from "./BranchFinder";

const tones = ["bg-plum", "bg-teal", "bg-steel", "bg-indigo", "bg-wine", "bg-bronze"];

const matches = (b: BranchNode, q: string) =>
  [b.name, b.code, b.location].some((v) => v?.toLowerCase().includes(q));

export function BranchResults({ branches }: { branches: BranchNode[] }) {
  return <BranchList branches={branches} query={useSearchParams().get("q")?.trim() ?? ""} />;
}

export function BranchList({ branches, query = "" }: { branches: BranchNode[]; query?: string }) {
  const q = query.toLowerCase();
  const shown = q ? branches.filter((b) => matches(b, q) || b.subBranches.some((s) => matches(s, q))) : branches;
  const names = branches.flatMap((b) => [b.name, ...b.subBranches.map((s) => s.name)]);

  return (
    <>
      <div className="mx-auto max-w-2xl">
        <BranchFinder key={query} names={names} defaultValue={query} />
        {q && (
          <p role="status" className="mt-5 text-center">
            {shown.length ? `Showing branches matching “${query}”. ` : `No branch matches “${query}”. Try a different town. `}
            <Link href="/about/branches" className="text-wine underline underline-offset-4">Show all branches</Link>
          </p>
        )}
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((b) => (
          <li key={b.id} className="flex flex-col bg-soft">
            <div className={`p-7 text-white ${tones[branches.indexOf(b) % tones.length]}`}>
              <h2 className="text-3xl">{b.name}</h2>
              <p className="mt-2 min-h-6">{b.location}</p>
            </div>
            {b.subBranches.length > 0 && (
              <div className="px-7 py-5">
                <h3 className="text-lg">Sub-branches</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {b.subBranches.map((s) => (
                    <li key={s.id} className={`border-2 bg-white px-3 py-1 ${q && matches(s, q) ? "border-gold" : "border-transparent"}`}>{s.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
