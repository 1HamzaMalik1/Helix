import { services, type Service } from "@/lib/constants";

export type NavServiceGroup = {
  title: string;
  description: string;
  slugs: readonly string[];
  featured?: boolean;
};

/** Groupings for mega menus, footer columns, and homepage service bands — edit slugs only; titles are display copy. */
export const NAV_SERVICE_GROUPS: readonly NavServiceGroup[] = [
  {
    title: "Game Development",
    description: "From a playable prototype to a launch-ready game and live operations",
    slugs: ["unity-game-development", "game-development", "mobile-console-porting", "live-operations"],
    featured: true,
  },
  {
    title: "Game Growth Creatives",
    description: "The trailers, ads, store assets, and ASO support that help games get discovered",
    slugs: ["video-ads-development", "playable-ads-development", "store-listing-creatives", "aso-support"],
    featured: true,
  },
  {
    title: "Product Development",
    description: "AI products, web applications, automation, and ecommerce platforms",
    slugs: ["ai-development", "web-development", "automation-services", "ecommerce-development"],
  },
] as const;

export function getNavServiceGroups(): {
  title: string;
  description: string;
  featured?: boolean;
  items: Service[];
}[] {
  return NAV_SERVICE_GROUPS.map((group) => ({
    title: group.title,
    description: group.description,
    featured: group.featured,
    items: group.slugs
      .map((slug) => services.find((s) => s.slug === slug))
      .filter((s): s is Service => Boolean(s)),
  })).filter((g) => g.items.length > 0);
}
