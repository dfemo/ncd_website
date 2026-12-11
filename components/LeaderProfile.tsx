import { Page, Sheet } from "./PageFrame";
import { SiteFooter } from "./SiteFooter";
import { Heart } from "./Illustrations";
import { Pending } from "./Placeholder";

export function LeaderProfile({ role, accent, message }: { role: string; accent: string; message: string[] }) {
  return (
    <Page>
      <Sheet withHeader>
        <div className="grid gap-10 px-6 pb-16 pt-8 sm:px-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] ${accent}`}>
            <Heart className="float absolute -right-6 bottom-6 w-40 opacity-90" />
            <div className="absolute inset-0 grid place-items-center text-center text-white/90">
              <p className="px-8 text-sm">Portrait coming soon</p>
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted">About NCD</p>
            <h1 className="display mt-3 text-5xl sm:text-6xl">{role}</h1>
            <p className="mt-3 text-lg"><Pending>Name to be provided</Pending></p>
            <div className="mt-8 space-y-4 text-muted">
              {message.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </div>
      </Sheet>
      <SiteFooter />
    </Page>
  );
}
