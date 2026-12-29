import Link from "next/link";
import { Banner, Section } from "@/components/PageFrame";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Banner title="Page not found" lead="This page may have moved, or the address may be mistyped." />
      <Section className="text-center">
        <Link href="/" className={buttonClass}>Go to the home page</Link>
      </Section>
    </>
  );
}
