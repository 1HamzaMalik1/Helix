'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ChevronRight, Sparkles, ArrowUpRight, Play, X } from 'lucide-react';
import { companyInfo } from '@/lib/constants';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const [trailerPlaying, setTrailerPlaying] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onPointerMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPointer({
      x: (e.clientX - r.left) / r.width,
      y: (e.clientY - r.top) / r.height,
    });
  }, []);

  const onPointerLeave = useCallback(() => {
    setPointer({ x: 0.5, y: 0.5 });
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const driftX = (pointer.x - 0.5) * 28;
  const driftY = (pointer.y - 0.5) * 22;

  return (
    <section
      ref={sectionRef}
      onMouseMove={onPointerMove}
      onMouseLeave={onPointerLeave}
      className="relative flex min-h-[min(100dvh,920px)] items-center overflow-hidden bg-[#030305] pt-24 pb-20 md:pt-28 md:pb-28"
    >
      {/* Ambient layers */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            background: `
              radial-gradient(ellipse 85% 50% at 50% -15%, rgba(255,255,255,0.06), transparent 50%),
              radial-gradient(ellipse 60% 45% at 100% 35%, rgba(244, 101, 48, 0.06), transparent 45%),
              radial-gradient(ellipse 55% 40% at 0% 75%, rgba(24, 24, 27, 0.5), transparent 50%)
            `,
            transform: `translate(${driftX * 0.4}px, ${driftY * 0.35}px)`,
            transition: 'transform 0.35s ease-out',
          }}
        />
        <div
          className="absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-white/[0.04] blur-[100px] animate-float"
          style={{
            transform: `translate(${driftX}px, ${driftY}px)`,
            transition: 'transform 0.45s ease-out',
          }}
        />
        <div
          className="absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-zinc-800/30 blur-[90px] animate-float-delayed"
          style={{
            transform: `translate(${-driftX * 0.8}px, ${-driftY * 0.6}px)`,
            transition: 'transform 0.5s ease-out',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 20%, transparent 75%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#030305]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-full px-4 lg:px-8">
        <div
          className={`grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20 transition-all duration-1000 ease-out ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="relative">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 backdrop-blur-md"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <Sparkles className="h-3.5 w-3.5 text-zinc-400" aria-hidden />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                Your Vision · Our Expertise
              </span>
            </div>

            <h1 className="max-w-[18ch] text-4xl font-bold leading-snug tracking-tight text-white sm:max-w-none sm:text-5xl lg:text-[3.35rem] xl:text-6xl">
              <span className="inline-block w-full max-w-full bg-gradient-to-br from-white via-white to-zinc-400 bg-clip-text pb-[0.18em] text-transparent [-webkit-text-fill-color:transparent] [-webkit-background-clip:text]">
              Unity games and game creatives
              </span>
              <span className="mt-1.5 block text-white/95">
                built to <span className="text-[#F46530]">convert.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
              HelixCore Studio helps founders and publishers build Unity games, gameplay trailers, playable ads, and store creatives that are ready for launch and growth.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToContact}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#F46530] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/25 transition hover:bg-[#e85e2d]"
              >
                Get a project plan
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
              </button>
              <Link
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-transparent px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/40 hover:bg-white/[0.06]"
              >
                See published work
                <ArrowUpRight className="h-4 w-4 opacity-80" aria-hidden />
              </Link>
              <a
                href={companyInfo.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-zinc-300 underline decoration-white/25 underline-offset-4 transition hover:text-white hover:decoration-[#F46530]"
              >
                Book a call
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-300">
                Senior-led
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-300">
                NDA available
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-300">
                Published on Google Play
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400">
              <span><strong className="text-white">150+</strong> projects delivered</span>
              <span className="hidden text-[#F46530] sm:inline" aria-hidden>•</span>
              <span><strong className="text-white">5+</strong> years building products</span>
              <span className="hidden text-[#F46530] sm:inline" aria-hidden>•</span>
              <span><strong className="text-white">24–48h</strong> project-plan response</span>
            </div>
          </div>

          <div className={`relative transition-all delay-200 duration-1000 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="absolute -inset-4 rounded-[2rem] bg-[#F46530]/10 blur-3xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-zinc-950 shadow-2xl shadow-black/60 ring-1 ring-white/[0.06]">
              <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-5 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F46530]">Featured gameplay</p>
                  <p className="mt-1 text-sm font-semibold text-white">Sled Surfer · Official trailer</p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Watch now</span>
              </div>
              <div className="relative aspect-video overflow-hidden">
                {trailerPlaying ? (
                  <iframe
                    className="h-full w-full"
                    src="https://www.youtube-nocookie.com/embed/bEjo8mNlmZI?autoplay=1&rel=0&modestbranding=1"
                    title="Sled Surfer official trailer"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button type="button" onClick={() => setTrailerPlaying(true)} className="absolute inset-0 block w-full text-left" aria-label="Play Sled Surfer official trailer">
                    <img src="/sled-surfer-landscape.png" alt="Sled Surfer gameplay trailer" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F46530] text-white shadow-xl shadow-black/30 transition hover:scale-110 hover:bg-white hover:text-[#F46530]"><Play className="ml-1 h-6 w-6 fill-current" aria-hidden /></span>
                    </span>
                    <span className="absolute bottom-5 left-5 text-sm font-semibold text-white">See the latest HelixCore game in action</span>
                  </button>
                )}
                {trailerPlaying && <button type="button" onClick={() => setTrailerPlaying(false)} className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/60 p-2 text-white" aria-label="Close trailer"><X className="h-4 w-4" aria-hidden /></button>}
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-zinc-500">Gameplay, creative direction, and launch-ready presentation in one studio.</p>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  );
}
