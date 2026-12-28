import Link from "next/link";
import { ArrowRight, Check, Code2, Gamepad2, Gauge, Globe2, Layers3, ShieldCheck } from "lucide-react";

const capabilities = [
  { icon: Gamepad2, title: "2D & 3D gameplay", copy: "Core loops, controls, progression, physics, levels, UI, and polish built around your game concept." },
  { icon: Code2, title: "Production engineering", copy: "Clean Unity architecture, reusable systems, analytics hooks, monetization, and build pipelines." },
  { icon: Gauge, title: "Performance & stability", copy: "Device testing, frame-rate profiling, memory checks, crash investigation, and release hardening." },
  { icon: Globe2, title: "Launch & growth", copy: "Store preparation, gameplay trailers, playable ads, listing creatives, and post-launch iteration." },
] as const;

const deliverables = [
  "A playable milestone before full production",
  "Weekly demos and written progress updates",
  "Unity project and source-code handoff",
  "Testing on agreed target devices and platforms",
  "Analytics, ads, IAP, and platform integrations when required",
  "Launch checklist, release support, and next-step roadmap",
] as const;

const process = [
  ["01", "Scope the game", "Define the core loop, target platform, art direction, risks, and the smallest build worth testing."],
  ["02", "Build the playable", "Review the real interaction early, before the team spends heavily on content and polish."],
  ["03", "Scale production", "Add systems, content, UI, optimization, monetization, and platform requirements in milestones."],
  ["04", "Prepare launch", "Test the build, prepare the release package, and connect the game with growth creatives."],
] as const;

export default function UnityServiceLanding() {
  return (
    <div className="border-b border-zinc-200 bg-white">
      <section className="py-16 md:py-20" aria-labelledby="unity-capabilities-heading">
        <div className="container mx-auto max-w-6xl px-4 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F46530]">Unity development services</p>
            <h2 id="unity-capabilities-heading" className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">Everything needed to turn a Unity idea into a real product.</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 md:text-base">Choose a focused prototype, a production team, or end-to-end delivery. We scope the engagement around the outcome you need—not a vague list of hours.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition hover:-translate-y-0.5 hover:border-[#F46530]/40 hover:bg-white hover:shadow-lg">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950 text-white"><Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden /></span>
                <h3 className="mt-5 text-base font-bold text-zinc-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50 py-16 md:py-20" aria-labelledby="unity-deliverables-heading">
        <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-500">What you receive</p>
            <h2 id="unity-deliverables-heading" className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">A clear engagement, not a black box.</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">Your team stays close to the work through playable milestones, direct communication, and documented handoffs. You always know what is being built and what decision comes next.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {deliverables.map((item) => (
                <div key={item} className="flex gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-zinc-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden /><span>{item}</span></div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-zinc-950 p-7 text-white shadow-xl shadow-zinc-950/10 md:p-8">
            <ShieldCheck className="h-7 w-7 text-[#F46530]" aria-hidden />
            <h3 className="mt-5 text-2xl font-bold">Good fit for</h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-300"><li>• Founders validating a new game idea</li><li>• Publishers needing extra Unity production capacity</li><li>• Studios preparing a mobile or PC release</li><li>• Teams that need both the game and its growth creatives</li></ul>
            <Link href="#service-project-plan" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#F46530] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#e85e2d]">Discuss your game <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="unity-process-heading">
        <div className="container mx-auto max-w-6xl px-4 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F46530]">How the engagement works</p><h2 id="unity-process-heading" className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">From first playable to launch support.</h2></div><span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500"><Layers3 className="h-4 w-4" aria-hidden /> Milestone-based delivery</span></div>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">{process.map(([number, title, copy]) => <li key={number} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"><span className="font-mono text-sm font-bold text-[#F46530]">{number}</span><h3 className="mt-5 text-lg font-bold text-zinc-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-600">{copy}</p></li>)}</ol>
          <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-[#F46530]/20 bg-[#F46530]/[0.06] p-5 md:p-6"><p className="flex-1 text-sm font-semibold text-zinc-800">Already have a game build? We can review the current state and recommend the fastest next milestone.</p><Link href="#service-project-plan" className="inline-flex items-center gap-2 text-sm font-bold text-[#d94f20] hover:text-zinc-950">Get a project plan <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
        </div>
      </section>
    </div>
  );
}
