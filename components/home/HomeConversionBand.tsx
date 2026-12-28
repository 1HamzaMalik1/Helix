import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const outcomes = [
  { label: "Build", detail: "A playable Unity prototype or launch-ready game" },
  { label: "Grow", detail: "Trailers, playable ads, store creatives, and ASO" },
  { label: "Ship", detail: "Clear milestones, testing, publishing, and handoff" },
] as const;

export default function HomeConversionBand() {
  return (
    <section className="border-b border-zinc-200 bg-white py-8 md:py-10" aria-label="What HelixCore can deliver">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_2fr_auto] lg:items-center lg:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F46530]">From idea to launch</p>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-zinc-950 md:text-2xl">One senior-led team for the whole game journey.</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {outcomes.map((outcome) => (
              <li key={outcome.label} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                <span>
                  <strong className="block text-sm text-zinc-950">{outcome.label}</strong>
                  <span className="mt-0.5 block text-xs leading-relaxed text-zinc-500">{outcome.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-[#F46530]"
          >
            Get a project plan
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
