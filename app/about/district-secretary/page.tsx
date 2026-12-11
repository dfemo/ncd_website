import type { Metadata } from "next";
import { LeaderProfile } from "@/components/LeaderProfile";

export const metadata: Metadata = { title: "The District Secretary" };

export default function SecretaryPage() {
  return (
    <LeaderProfile
      role="The District Secretary"
      accent="bg-rose"
      message={[
        "The District Secretary coordinates communication between branches, keeps district records and supports planning for district-wide programmes.",
        "A full biography and message from the Secretary will appear here.",
      ]}
    />
  );
}
