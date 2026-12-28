import { BarChart3, Gamepad2, Layers3, ShieldCheck } from 'lucide-react';
import { companyInfo } from '@/lib/constants';

const proofPoints = [
  {
    icon: Gamepad2,
    title: 'Production-ready delivery',
    copy: 'We build products with the architecture, testing, analytics, and launch requirements needed beyond the demo stage.',
  },
  {
    icon: Layers3,
    title: 'One team across disciplines',
    copy: 'Design, engineering, growth creatives, and technical delivery stay connected under one accountable team.',
  },
  {
    icon: BarChart3,
    title: 'Built around outcomes',
    copy: 'Product decisions are shaped around your users, launch goals, measurable iteration, and long-term maintainability.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear senior ownership',
    copy: 'You get written milestones, regular demos, and direct access to the people responsible for the outcome.',
  },
];

export default function TrustProofSection() {
  return (
    <section className="relative overflow-hidden border-y border-zinc-200 bg-zinc-950 py-20 text-white md:py-24" aria-labelledby="trust-proof-heading">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(244,101,48,0.12),transparent_65%)]" />
      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F46530]">Why HelixCore</p>
        <h2 id="trust-proof-heading" className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">A product partner built around accountability.</h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 md:text-lg">You get a senior-led partner that understands the creative, technical, and commercial sides of bringing a digital product to market.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-4">
          {proofPoints.map(({ icon: Icon, title, copy }) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition hover:border-[#F46530]/50 hover:bg-white/[0.07]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F46530]/15 text-[#F46530]"><Icon className="h-5 w-5" aria-hidden /></div>
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{copy}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-3 text-center text-sm text-zinc-500">
          <span>{companyInfo.experience} building interactive products</span>
          <span className="hidden text-[#F46530] sm:inline">•</span>
          <span>{companyInfo.inHouseTeamCount}-person in-house team</span>
          <span className="hidden text-[#F46530] sm:inline">•</span>
          <span>Remote-first global delivery</span>
        </div>
      </div>
    </section>
  );
}
