import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import HomeServicesOverview from "@/components/home/HomeServicesOverview";
import HomeConversionBand from "@/components/home/HomeConversionBand";
import TrustProofSection from "@/components/home/TrustProofSection";
import StudioProfiles from "@/components/home/StudioProfiles";
import GameShowcaseSection from "@/components/home/GameShowcaseSection";
import FounderProofSection from "@/components/home/FounderProofSection";
import Testimonials from "@/components/Testimonials";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { homePageJsonLdGraph } from "@/lib/page-jsonld";
import { companyInfo, seoContent, siteUrl } from "@/lib/constants";
import { metaDescription } from "@/lib/seo-meta";
import { openGraphShareImages, SITE_OG_ALT, twitterSummaryLarge } from "@/lib/share-metadata";

const homeShare = openGraphShareImages("/opengraph-image", SITE_OG_ALT);

const Process = dynamic(() => import("@/components/Process"), {
  loading: () => (
    <section
      id="process"
      className="min-h-[32rem] py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white overflow-x-hidden"
      aria-busy="true"
      aria-label="Loading process"
    />
  ),
});

const Contact = dynamic(() => import("@/components/Contact"), {
  loading: () => (
    <section
      id="contact"
      className="min-h-[28rem] py-16 md:py-24 bg-white overflow-x-hidden"
      aria-busy="true"
      aria-label="Loading contact"
    />
  ),
});

export const metadata: Metadata = {
  title: { absolute: seoContent.title },
  description: metaDescription(seoContent.description),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: seoContent.title,
    description: metaDescription(seoContent.description),
    url: `${siteUrl}/`,
    type: "website",
    siteName: companyInfo.name,
    ...homeShare.openGraph,
  },
  twitter: {
    ...twitterSummaryLarge,
    title: seoContent.title,
    description: metaDescription(seoContent.description),
  },
};

export default function HomePage() {
  return (
    <>
      <PageJsonLd id="jsonld-home" graph={homePageJsonLdGraph()} />
      <Hero />
      <HomeConversionBand />
      <StudioProfiles />
      <GameShowcaseSection />
      <TrustProofSection />
      <HomeServicesOverview />
      <Process />
      <Testimonials />
      <FounderProofSection />
      <Contact />
    </>
  );
}
