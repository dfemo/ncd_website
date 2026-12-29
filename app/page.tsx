import Image from "next/image";
import Link from "next/link";
import { BranchFinder } from "@/components/BranchFinder";
import { FinderMosaic } from "@/components/FinderMosaic";
import { Banner, Section } from "@/components/PageFrame";
import { Tile, type TileProps } from "@/components/Tile";
import { RuledHeading } from "@/components/ui";
import { getBranches } from "@/lib/branches";
import { PORTAL_URL } from "@/lib/site";

const TILES: TileProps[] = [
  { title: "One district family", text: "Young people in every branch, growing together in faith, friendship and service. Meet the district and the people who lead it.", href: "/about", tone: "bg-plum", motif: "people", className: "sm:col-span-2" },
  { title: "Events", text: "Conventions, camps, prayer nights and outreach.", href: "/events", tone: "bg-teal", motif: "tent" },
  { title: "Youth Speaks", text: "Testimonies and honest conversations from every branch.", href: "/youth-speaks", tone: "bg-steel", motif: "speech" },
  { title: "Give, share and help", text: "Pass on what you no longer need, or help meet a fellow member’s wish. Join the members’ portal to take part.", href: `${PORTAL_URL}/signup`, tone: "bg-indigo", motif: "leaves", className: "sm:col-span-2" },
  { title: "Media", text: "Photos, videos and sermons.", href: "/media", tone: "bg-bronze", motif: "music" },
  { title: "Branches", text: "From Headquarter to Manchester.", href: "/about/branches", tone: "bg-wine", motif: "globe" },
];

const link = "text-wine underline underline-offset-4 hover:no-underline";

export default async function Home() {
  const branches = await getBranches();
  return (
    <>
      <Banner>
        <h1 className="flex flex-col items-center justify-center gap-x-6 gap-y-3 text-4xl uppercase leading-[1.1] tracking-wide sm:flex-row sm:text-left sm:text-5xl">
          <Image src="/crest.png" alt="" width={121} height={129} priority className="h-28 w-auto" />
          <span>New Covenant<br />District Youth</span>
        </h1>
      </Banner>

      <FinderMosaic>
        <h2 className="mb-6 text-3xl sm:text-4xl">Find a youth fellowship near you.</h2>
        <BranchFinder names={branches.flatMap((b) => [b.name, ...b.subBranches.map((s) => s.name)])} />
        <p className="mt-5"><Link href="/about/branches" className={link}>See all branches</Link></p>
      </FinderMosaic>

      <Section className="text-center">
        <RuledHeading center>What are you looking for?</RuledHeading>
        <p className="mx-auto mt-8 max-w-xl leading-relaxed">
          Wherever you live, there is a place for you in New Covenant District. Our branches span Nigeria, Italy, the USA and the
          United Kingdom, and every one of them has a youth fellowship ready to welcome you.
        </p>
      </Section>

      <div className="grid px-3 sm:grid-cols-2 sm:px-4 lg:grid-cols-4">
        {TILES.map((t) => <Tile key={t.title} {...t} />)}
      </div>

      <Section className="grid gap-12 md:grid-cols-2 md:gap-8">
        <div>
          <RuledHeading>New to the youth fellowship?</RuledHeading>
          <p className="mt-6 leading-relaxed">
            Create a free member account and choose your branch. Once you are approved you can meet other members, share items and
            post a wish. <a href={`${PORTAL_URL}/signup`} className={link}>Join the Youth</a>.
          </p>
        </div>
        <div>
          <RuledHeading>Already on your branch&rsquo;s list?</RuledHeading>
          <p className="mt-6 leading-relaxed">
            If your branch has given you an activation code, you already have an account waiting. Use the code to set your password.{" "}
            <a href={`${PORTAL_URL}/activate`} className={link}>Activate your account</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
