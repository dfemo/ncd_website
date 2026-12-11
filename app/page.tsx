import Link from "next/link";
import { Page, Sheet } from "@/components/PageFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { Bubble, Cube, Cup, Envelope, Heart, Orb, Pencil } from "@/components/Illustrations";
import { PORTAL_URL } from "@/lib/site";

export default function Home() {
  return (
    <Page>
      {/* Hero */}
      <Sheet withHeader>
        <div className="px-6 pt-10 text-center sm:pt-14">
          <h1 className="display mx-auto max-w-4xl text-[2.6rem] sm:text-7xl">
            Bringing Every Branch Together in Faith
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
            One home for the youth of New Covenant District — from Headquarter and Ikorodu to Italy, the USA and Manchester.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={`${PORTAL_URL}/signup`} className="rounded-xl bg-violet px-7 py-3.5 text-sm text-white shadow-lg shadow-violet/30 transition hover:-translate-y-0.5">
              Join the Youth
            </a>
            <a href={`${PORTAL_URL}/login`} className="rounded-xl border border-line px-7 py-3.5 text-sm transition hover:bg-soft">
              Member Log in
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-16 h-[320px] max-w-5xl sm:h-[420px]">
          <div className="absolute inset-x-[4%] top-6 h-full rotate-[-1.5deg] rounded-[2.5rem] bg-sun" />
          <div className="absolute inset-x-[2%] top-12 h-full rotate-[-3deg] rounded-[2.5rem] bg-rose" />
          <div className="absolute inset-x-[3%] top-16 h-full rotate-[-5deg] overflow-hidden rounded-[2.5rem] bg-violet-deep">
            <Orb className="float absolute left-[14%] top-[8%] w-[46%] max-w-[300px] [--r:5deg]" />
            <Heart className="float-slow absolute right-[12%] top-[6%] w-[32%] max-w-[260px] [--r:4deg]" />
            <svg className="absolute bottom-[34%] left-[46%] w-[16%]" viewBox="0 0 100 20" aria-hidden>
              <path d="M2 4c30 4 60 8 96 14" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
            </svg>
          </div>
        </div>
      </Sheet>

      {/* What we do */}
      <Sheet className="px-6 py-16 sm:px-12 sm:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-muted">What we do</p>
          <h2 className="display text-4xl sm:text-5xl">Connect, Serve and Grow</h2>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3 md:items-start">
          <FeatureCard
            title="Fellowship Across Every Branch"
            label="Connect with members"
            number="01"
            color="bg-ember"
            art={<Cup className="absolute -right-2 -top-4 w-24 rotate-12" />}
            className="md:mt-14"
          />
          <FeatureCard
            title="Events, Camps and Programmes"
            label="Gather together"
            number="02"
            color="bg-rose"
            art={<Heart className="absolute -right-3 -top-6 w-28 rotate-12" />}
          />
          <FeatureCard
            title="Give, Share and Help One Another"
            label="Gifts & wishlist"
            number="03"
            color="bg-violet"
            art={<Envelope className="absolute -right-6 top-4 w-32" />}
            className="md:mt-14"
          />
        </div>
      </Sheet>

      {/* District at a glance */}
      <Sheet className="px-6 py-16 sm:px-12 sm:py-20">
        <h2 className="display mx-auto mb-12 max-w-xl text-center text-4xl sm:text-5xl">One District, Many Branches</h2>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          <div className="rounded-[1.75rem] bg-soft p-6">
            <h3 className="text-2xl">A Year Together</h3>
            <div className="mt-5 rounded-2xl bg-white p-4">
              <div className="mb-4 flex gap-2 text-xs">
                <span className="rounded-full bg-ink px-3 py-1 text-white">by branch</span>
                <span className="rounded-full border border-ink/20 px-3 py-1">by programme</span>
              </div>
              <svg viewBox="0 0 400 160" className="w-full" aria-label="Illustrative chart of activity through the year">
                {[30, 70, 110].map((y) => (
                  <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#ececef" strokeDasharray="3 4" />
                ))}
                <path d="M0 70C40 70 50 140 90 130S130 60 160 95 210 110 240 80 290 20 320 45 370 100 400 110" fill="none" stroke="#f3cf4f" strokeWidth="4" strokeLinecap="round" />
                <line x1="240" x2="240" y1="80" y2="150" stroke="#f3cf4f" strokeDasharray="3 3" />
                <circle cx="240" cy="80" r="6" fill="#f3cf4f" />
                <rect x="150" y="48" width="80" height="24" rx="12" fill="#0b0b0f" />
                <text x="190" y="64" textAnchor="middle" fontSize="11" fill="#fff">Youth Week</text>
              </svg>
              <div className="mt-2 flex justify-between text-[0.7rem] text-muted">
                {["Jan", "Mar", "May", "Jul", "Sep", "Nov"].map((m) => <span key={m}>{m}</span>)}
              </div>
            </div>
            <div className="mt-6 grid grid-cols-[2fr_2fr_1fr] gap-2">
              <span className="h-2 rounded-full bg-violet" />
              <span className="h-2 rounded-full bg-rose" />
              <span className="h-2 rounded-full bg-sun/50" />
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-soft p-6">
            <h3 className="text-2xl">Where We Are</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-[200px_1fr]">
              <div className="space-y-4">
                <div className="rounded-2xl bg-sun p-4">
                  <p className="text-xs">Branches & sub-branches</p>
                  <p className="mt-6 text-5xl">10</p>
                </div>
                <div className="rounded-2xl bg-rose p-4 text-white">
                  <p className="text-xs">Countries</p>
                  <p className="mt-6 text-5xl">4</p>
                </div>
              </div>
              <div>
                <div className="flex flex-wrap gap-1 rounded-full border border-ink/15 p-1 text-xs">
                  {["Nigeria", "Italy", "USA", "UK"].map((c, i) => (
                    <span key={c} className={`rounded-full px-3 py-1 ${i === 0 ? "bg-ink text-white" : ""}`}>{c}</span>
                  ))}
                </div>
                <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
                  {["Headquarter", "LOCM", "Ikorodu", "Agbede", "Ita Oluwo", "Ondo", "VOG", "Italy", "USA", "Manchester"].map((b) => (
                    <li key={b} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose" />{b}
                    </li>
                  ))}
                </ul>
                <Link href="/about/branches" className="mt-4 inline-block text-sm underline underline-offset-4">See all branches →</Link>
              </div>
            </div>
          </div>
        </div>
      </Sheet>

      {/* Call to action */}
      <Sheet className="p-4 sm:p-8">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-[2rem] bg-periwinkle px-6 py-14 text-white sm:px-14 md:grid-cols-2">
          <div className="relative z-10 text-center md:text-left">
            <h2 className="display text-4xl sm:text-5xl">Reach More Youth and Grow in Faith Together.</h2>
            <a href={`${PORTAL_URL}/signup`} className="mt-8 inline-block rounded-xl border border-white/70 px-7 py-3 text-sm transition hover:bg-white hover:text-periwinkle">
              Create your member account
            </a>
          </div>
          <div className="relative h-64 sm:h-80">
            <span className="absolute left-[18%] top-[10%] h-4 w-4 rounded-full bg-sun" />
            <span className="absolute left-[30%] top-[18%] h-28 w-28 rounded-full bg-violet-deep" />
            <Cube className="float absolute left-[34%] top-[26%] w-44 [--r:-8deg]" />
            <Pencil className="float-slow absolute right-[10%] top-0 h-64 rotate-[28deg] [--r:28deg]" />
          </div>
        </div>
      </Sheet>

      {/* Youth Speaks teaser */}
      <Sheet tone="dark" withHeader className="min-h-[560px]">
        <div className="grain pointer-events-none absolute inset-0 opacity-40" />
        <Pencil className="absolute left-[38%] top-[8%] hidden h-[520px] rotate-[38deg] md:block" />
        <Bubble className="float absolute left-[8%] top-[28%] w-48 sm:w-60" />
        <Cube className="float-slow absolute bottom-10 right-[8%] w-28" />
        <Cube className="float absolute bottom-24 right-[22%] w-20" tint="#f9c6ea" />
        <div className="relative z-10 ml-auto max-w-md px-6 pb-16 pt-24 sm:mr-12">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-white/60">Youth Speaks</p>
          <h2 className="display text-4xl sm:text-5xl">Your Voice. Your Story.</h2>
          <p className="mt-4 text-white/75">Testimonies, reflections and conversations from young people across the district.</p>
          <Link href="/youth-speaks" className="mt-8 inline-block rounded-xl bg-white px-6 py-3 text-sm text-ink transition hover:-translate-y-0.5">
            Read Youth Speaks
          </Link>
        </div>
      </Sheet>

      <SiteFooter />
    </Page>
  );
}

function FeatureCard({
  title, label, number, color, art, className = "",
}: { title: string; label: string; number: string; color: string; art: React.ReactNode; className?: string }) {
  return (
    <article className={`rounded-[1.75rem] bg-soft p-3 pt-7 transition hover:-translate-y-1 ${className}`}>
      <h3 className="mb-14 px-4 text-lg leading-snug">{title}</h3>
      <div className={`relative overflow-hidden rounded-2xl ${color} p-5 text-white`}>
        {art}
        <p className="relative text-sm text-white/85">{label}</p>
        <p className="relative mt-4 text-7xl font-light leading-none sm:text-8xl">{number}</p>
        <span className="absolute bottom-4 right-4 text-xs" aria-hidden>→</span>
      </div>
    </article>
  );
}
