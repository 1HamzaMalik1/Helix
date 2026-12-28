import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const trailers = [
  {
    name: "Sled Surfer",
    type: "Arcade runner",
    id: "bEjo8mNlmZI",
    image: "/sled-surfer-landscape.png",
    alt: "Sled Surfer Unity game trailer preview",
  },
  {
    name: "Smash Fest",
    type: "Physics puzzle",
    id: "7yciOshiywY",
    image: "/smash-fest-showcase.jpg",
    alt: "Smash Fest Unity game trailer preview",
  },
  {
    name: "Tidy Room",
    type: "Organizing puzzle",
    id: "myLqnKCRGTw",
    image: "/tidy-room-showcase.png",
    alt: "Tidy Room Unity game trailer preview",
  },
] as const;

const projectImages = [
  {
    src: "/hamza-hakim-fps-sniper-mobile-game-project.png",
    alt: "Unity FPS mobile game project built by HelixCore Studio",
  },
  {
    src: "/hamza-hakim-multiplayer-rts-game-project.png",
    alt: "Unity multiplayer strategy game project built by HelixCore Studio",
  },
  {
    src: "/hamza-hakim-tower-defense-game-project.png",
    alt: "Unity tower defense game project built by HelixCore Studio",
  },
  {
    src: "/hamza-hakim-playable-ad-compaign.png",
    alt: "Playable ad creative for a Unity game project",
  },
] as const;

export default function UnityGameMedia() {
  return (
    <section className="border-b border-zinc-200 bg-zinc-950 py-16 text-white md:py-24" aria-labelledby="unity-work-heading">
      <div className="container mx-auto max-w-6xl px-4 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F46530]">See the work in motion</p>
            <h2 id="unity-work-heading" className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Unity games that look ready to launch.</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-base">
              Explore real gameplay trailers and project visuals from HelixCore Studio. The same team can take your idea from the first playable build to the store page and growth creatives.
            </p>
          </div>
          <Link href="#service-project-plan" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F46530] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#e85e2d]">
            Plan a Unity project
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {trailers.map((trailer) => (
            <article key={trailer.name} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/20">
              <div className="aspect-video overflow-hidden bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${trailer.id}?rel=0&modestbranding=1`}
                  title={`${trailer.name} Unity game trailer`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F46530]">{trailer.type}</p>
                <h3 className="mt-2 text-xl font-bold">{trailer.name}</h3>
                <a
                  href={`https://youtu.be/${trailer.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 transition hover:text-white"
                >
                  Watch on YouTube <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">More Unity project work</p>
              <h3 className="mt-2 text-2xl font-bold">2D, 3D, multiplayer, and ad-ready production.</h3>
            </div>
            <Link href="/games" className="inline-flex items-center gap-2 text-sm font-semibold text-[#F46530] hover:text-white">
              Explore selected work <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {projectImages.map((image) => (
              <div key={image.src} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition duration-500 hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
