import type { Metadata } from "next";
import { LeaderProfile } from "@/components/LeaderProfile";

export const metadata: Metadata = { title: "The District Chairman" };

export default function ChairmanPage() {
  return (
    <LeaderProfile
      role="The District Chairman"
      accent="bg-violet-deep"
      message={[
        "The District Chairman provides spiritual oversight and direction for the youth of every branch in New Covenant District.",
        "A full biography and welcome message from the Chairman will appear here.",
      ]}
    />
  );
}
