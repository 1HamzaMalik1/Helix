import type { Metadata } from 'next';
import GameShowcaseSection from '@/components/home/GameShowcaseSection';
import { companyInfo, siteUrl } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Games and Gameplay Trailers | HelixCore Studio',
  description: 'Explore mobile games and gameplay trailers built, published, and marketed by HelixCore Studio.',
  alternates: { canonical: '/games' },
  openGraph: {
    title: 'Games and Gameplay Trailers | HelixCore Studio',
    description: 'Explore mobile games and gameplay trailers built, published, and marketed by HelixCore Studio.',
    url: `${siteUrl}/games`,
    type: 'website',
    siteName: companyInfo.name,
  },
};

export default function GamesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-zinc-950 pt-32 pb-16 text-white md:pt-40 md:pb-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_70%_at_50%_0%,rgba(244,101,48,0.16),transparent_65%)]" />
        <div className="container relative mx-auto max-w-5xl px-4 text-center lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F46530]">HelixCore games</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">Games, trailers, and interactive worlds.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">A selection of mobile experiences developed and presented by our studio—from satisfying puzzle loops to fast-paced arcade action.</p>
        </div>
      </section>
      <GameShowcaseSection />
    </>
  );
}
