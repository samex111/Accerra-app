import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/landing/closing";
import { SiteHeader } from "@/components/landing/site-header";
import { GuidePage } from "@/components/guides/guide-page";
import { getGuide, guideHref, guides } from "@/lib/guides";
import { guideJsonLd, shareImage } from "@/lib/seo";

/* Only chapters with a written guide exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ chapter: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ chapter: string }> }): Promise<Metadata> {
  const guide = getGuide((await params).chapter);
  if (!guide) return {};
  const url = guideHref(guide.slug);
  return {
    title: { absolute: guide.seoTitle },
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: guide.seoTitle,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.modified,
      ...shareImage.openGraph,
    },
    twitter: { ...shareImage.twitter, title: guide.seoTitle, description: guide.description },
  };
}

export default async function ChapterGuide({ params }: { params: Promise<{ chapter: string }> }) {
  const guide = getGuide((await params).chapter);
  if (!guide) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: guideJsonLd(guide) }} />
      <SiteHeader />
      <main>
        <GuidePage guide={guide} />
      </main>
      <SiteFooter />
    </>
  );
}
