import { Motif } from "./Motif";
import { Banner, Section } from "./PageFrame";
import { Pending } from "./Placeholder";
import { RuledHeading } from "./ui";

export function LeaderProfile({ role, accent, message }: { role: string; accent: string; message: string[] }) {
  return (
    <>
      <Banner title={role} />
      <Section className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-16">
        <div className={`relative mx-auto grid aspect-[4/5] w-full max-w-sm place-items-center overflow-hidden text-white ${accent}`}>
          <Motif kind="arches" className="absolute inset-0 h-full w-full opacity-30" />
          <p className="relative">Portrait coming soon</p>
        </div>
        <div>
          <RuledHeading><Pending>Name to be provided</Pending></RuledHeading>
          <div className="mt-6 max-w-xl space-y-4 leading-relaxed">
            {message.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </Section>
    </>
  );
}
