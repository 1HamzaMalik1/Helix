import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Linkedin } from 'lucide-react';
import { companyInfo } from '@/lib/constants';

export default function FounderProofSection() {
  return (
    <section className="border-t border-zinc-200 bg-white py-20 md:py-24" aria-labelledby="founder-proof-heading">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-6 shadow-[0_20px_60px_-35px_rgba(0,0,0,0.3)] md:grid-cols-[0.7fr_1.3fr] md:p-10">
          <div className="relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl bg-zinc-200">
            <Image src="/hamza.png" alt="Hamza Hakim, CEO and Lead Game Developer at HelixCore Studio" fill sizes="(max-width: 768px) 260px, 30vw" className="object-cover" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F46530]">The people behind the work</p>
            <h2 id="founder-proof-heading" className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">Senior attention from the first conversation to launch.</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600">Hamza Hakim leads HelixCore Studio as CEO and Lead Game Developer. Clients work directly with the people responsible for the product, the polish, and the final handoff.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/team" className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-[#F46530]">Meet the team <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <a href={companyInfo.linkedInCeo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-5 py-3 text-sm font-semibold text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"><Linkedin className="h-4 w-4" aria-hidden /> LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
