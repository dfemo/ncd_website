import { Suspense } from "react";
import type { Metadata } from "next";
import { BranchList, BranchResults } from "@/components/BranchResults";
import { Banner, Section } from "@/components/PageFrame";
import { getBranches } from "@/lib/branches";

export const metadata: Metadata = { title: "Branches" };

export default async function BranchesPage() {
  const branches = await getBranches();
  return (
    <>
      <Banner title="Our Branches" lead="Find a youth fellowship near you. Every branch is part of one district family." />
      <Section>
        <Suspense fallback={<BranchList branches={branches} />}>
          <BranchResults branches={branches} />
        </Suspense>
      </Section>
    </>
  );
}
