import { RevealObserver } from "@/components/brand/reveal-observer";
import { Faq, Join, SiteFooter } from "@/components/landing/closing";
import { Compare } from "@/components/landing/compare";
import { Features } from "@/components/landing/features";
import { Film } from "@/components/landing/film";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Mvp } from "@/components/landing/mvp";
import { Problem } from "@/components/landing/problem";
import { Research } from "@/components/landing/research";
import { Showcase } from "@/components/landing/showcase";
import { SiteHeader } from "@/components/landing/site-header";
import { Principles, Syllabus } from "@/components/landing/syllabus";
import { homeJsonLd } from "@/lib/seo";

export default function LandingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeJsonLd() }} />
      <SiteHeader />
      <main>
        <Hero />
        <Film />
        <Compare />
        <Features />
        <Problem />
        <HowItWorks />
        <Showcase />
        <Mvp />
        <Research />
        <Syllabus />
        <Principles />
        <Faq />
        <Join />
      </main>
      <SiteFooter />
      <RevealObserver />
    </>
  );
}
