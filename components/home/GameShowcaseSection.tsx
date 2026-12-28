'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ExternalLink, Play, X } from 'lucide-react';

export type GameShowcase = {
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  youtubeId: string;
  playStoreUrl?: string;
  href?: string;
  tags: string[];
};

export const gameShowcases: GameShowcase[] = [
  {
    name: 'Sled Surfer',
    eyebrow: 'Arcade runner · Android',
    description: 'A fast, character-led arcade experience built around downhill speed, responsive controls, and replayable environments.',
    image: '/sled-surfer-landscape.png',
    youtubeId: 'bEjo8mNlmZI',
    tags: ['Unity', 'Arcade', 'Gameplay trailer'],
  },
  {
    name: 'Smash Fest',
    eyebrow: 'Physics puzzle · Live on Google Play',
    description: 'A cannon-based physics puzzle where smart aim, destruction, and chain reactions turn every level into a satisfying challenge.',
    image: '/smash-fest-showcase.jpg',
    youtubeId: '7yciOshiywY',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.flow.cannonball.smash.carnival',
    href: '/smash-fest',
    tags: ['Unity', 'Puzzle', 'Published'],
  },
  {
    name: 'Tidy Room',
    eyebrow: 'Organizing puzzle · Android',
    description: 'A satisfying sorting and organizing game designed around clear objectives, calming progression, and highly visual gameplay moments.',
    image: '/tidy-room-showcase.png',
    youtubeId: 'myLqnKCRGTw',
    tags: ['Unity', 'Casual', 'Ad creative'],
  },
];

function TrailerCard({ game }: { game: GameShowcase }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_18px_50px_-28px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_-30px_rgba(0,0,0,0.4)]">
      <div className="relative aspect-video overflow-hidden bg-zinc-950">
        {playing ? (
          <div className="absolute inset-0">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${game.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={`${game.name} gameplay trailer`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            <button
              type="button"
              onClick={() => setPlaying(false)}
              className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur-sm transition hover:bg-black/80"
              aria-label={`Close ${game.name} trailer`}
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 block w-full text-left" aria-label={`Play ${game.name} trailer`}>
            <Image src={game.image} alt={`${game.name} gameplay`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />
            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F46530]" aria-hidden />
              Trailer
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F46530] text-white shadow-xl shadow-black/30 transition group-hover:scale-110 group-hover:bg-white group-hover:text-[#F46530]">
                <Play className="ml-1 h-5 w-5 fill-current" aria-hidden />
              </span>
            </span>
            <span className="absolute bottom-5 left-5 right-5 text-lg font-bold text-white">Watch {game.name}</span>
          </button>
        )}
      </div>

      <div className="p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F46530]">{game.eyebrow}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950">{game.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">{game.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {game.tags.map((tag) => <span key={tag} className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-semibold text-zinc-600">{tag}</span>)}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {game.href && <Link href={game.href} className="inline-flex items-center gap-1.5 text-sm font-bold text-zinc-950 transition hover:text-[#F46530]">View case study <ArrowRight className="h-4 w-4" aria-hidden /></Link>}
          {game.playStoreUrl && <a href={game.playStoreUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-500 transition hover:text-zinc-950">Google Play <ExternalLink className="h-3.5 w-3.5" aria-hidden /></a>}
        </div>
      </div>
    </article>
  );
}

export default function GameShowcaseSection() {
  return (
    <section id="work" className="relative overflow-hidden border-t border-zinc-200 bg-gradient-to-b from-white via-zinc-50/70 to-white py-20 md:py-28" aria-labelledby="game-showcase-heading">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(244,101,48,0.08),transparent_60%)]" />
      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F46530]">Selected work</p>
          <h2 id="game-showcase-heading" className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 md:text-5xl">Games built to be played.</h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-600 md:text-lg">Explore the gameplay, polish, and creative thinking behind our latest mobile game projects.</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {gameShowcases.map((game) => <TrailerCard key={game.name} game={game} />)}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-center">
          <p className="text-sm text-zinc-500">Need a game or trailer like these?</p>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-[#F46530]">Start a project <ArrowRight className="h-4 w-4" aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}
