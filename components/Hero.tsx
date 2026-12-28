'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Play, X } from 'lucide-react';
import { companyInfo } from '@/lib/constants';

export default function Hero() {
  const [trailerPlaying, setTrailerPlaying] = useState(false);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative overflow-hidden bg-zinc-950 pt-24 text-white md:pt-28" aria-labelledby="hero-heading">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_78%_18%,rgba(244,101,48,0.16),transparent_58%)]" />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 pb-16 lg:px-8 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.23em] text-[#F46530]"><span className="h-2 w-2 rounded-full bg-[#F46530]" aria-hidden />HelixCore Studio · Product engineering</p>
            <h1 id="hero-heading" className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[4.35rem]">Digital products built for the next stage.</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">We help founders, studios, and product teams turn ambitious ideas into launch-ready AI products, Unity games, web platforms, and growth creatives.</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={scrollToContact} className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#F46530] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#F46530]/20 transition hover:bg-[#e85e2d]">Get a project plan <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden /></button>
              <Link href="#services" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.1]">Explore capabilities <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <a href={companyInfo.calendlyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-zinc-400 transition hover:text-white"><Calendar className="h-4 w-4" aria-hidden />Book a call</a>
            </div>

            <ul className="mt-8 grid gap-3 text-sm text-zinc-300 sm:grid-cols-2">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden /> Senior-led delivery</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden /> Clear milestones and demos</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden /> NDA available on request</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden /> Global remote delivery</li>
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-[#F46530]/10 blur-3xl" aria-hidden />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-zinc-900 shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between border-b border-white/10 bg-black/20 px-5 py-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F46530]">Selected product work</p><p className="mt-1 text-sm font-semibold text-white">Sled Surfer · Unity game development</p></div><span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Trailer</span></div>
              <div className="relative aspect-video overflow-hidden bg-black">
                {trailerPlaying ? <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/bEjo8mNlmZI?autoplay=1&rel=0&modestbranding=1" title="Sled Surfer Unity game trailer" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : <button type="button" onClick={() => setTrailerPlaying(true)} className="absolute inset-0 block w-full text-left" aria-label="Play Sled Surfer Unity game trailer"><img src="/sled-surfer-landscape.png" alt="Sled Surfer Unity game trailer preview" className="h-full w-full object-cover transition duration-700 hover:scale-105" /><span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10" /><span className="absolute inset-0 flex items-center justify-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F46530] text-white shadow-xl transition hover:scale-110 hover:bg-white hover:text-[#F46530]"><Play className="ml-1 h-6 w-6 fill-current" aria-hidden /></span></span><span className="absolute bottom-5 left-5 text-sm font-semibold text-white">Watch the product in motion</span></button>}
                {trailerPlaying ? <button type="button" onClick={() => setTrailerPlaying(false)} className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/60 p-2 text-white" aria-label="Close trailer"><X className="h-4 w-4" aria-hidden /></button> : null}
              </div>
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-black/20"><div className="px-4 py-4"><p className="text-xl font-bold text-white">150+</p><p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">Projects delivered</p></div><div className="px-4 py-4"><p className="text-xl font-bold text-white">5+</p><p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">Years building</p></div><div className="px-4 py-4"><p className="text-xl font-bold text-white">24–48h</p><p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">Plan response</p></div></div>
            </div>
            <p className="mt-4 text-center text-xs text-zinc-500">Games, AI, web products, and creative production under one accountable team.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500"><span>Unity games</span><span className="text-[#F46530]" aria-hidden>•</span><span>AI products</span><span className="text-[#F46530]" aria-hidden>•</span><span>Web platforms</span><span className="text-[#F46530]" aria-hidden>•</span><span>Playable ads</span><span className="text-[#F46530]" aria-hidden>•</span><span>Global delivery</span></div>
      </div>
    </section>
  );
}
