/* Search and AI-search facts about Aceraa, in one place.
   Used by app/layout.tsx (metadata + JSON-LD), app/robots.ts,
   app/sitemap.ts and app/manifest.ts.

   Ground rules (Google Search Central, 2026 AI optimisation guide):
   - Google ignores the meta keywords tag and llms.txt; ranking comes
     from visible, useful content, so keywords belong in real copy.
   - Structured data must describe what is visible on the page.
     Never add ratings, prices or reviews that do not exist. */

import { faq, mvp, site } from "@/lib/content";
import type { Guide } from "@/lib/guides/types";
import { author, paper, references } from "@/lib/research";

/* Canonical origin. aceraa.in 308-redirects here, so this is the one URL. */
export const siteUrl = "https://www.aceraa.in";

export const seo = {
  name: "Aceraa",
  /* ≤ 60 characters so Google shows it whole. */
  title: "Aceraa: the AI study app for JEE that remembers you",
  /* ≤ 160 characters. Leads with what it is and who it is for. */
  description:
    "Aceraa is an AI learning app for JEE Main and Advanced, starting with Physics. It remembers every answer, finds why you went wrong, fixes the gap, re-tests it.",
  tagline: "The persistent intelligence layer for learning",
  /* Other ways people write the name. Used only as schema.org alternateName,
     which is how Google and AI assistants learn that these all mean Aceraa. */
  alternateNames: ["Aceraa AI", "Aceraa Intelligence", "Aceraa app", "Accerra", "Acera", "Aceera", "Acerra"],
  twitter: "@AceraaHQ",
  logo: `${siteUrl}/aceraa-logo.jpeg`,
  ogImage: `${siteUrl}/opengraph-image.jpg`,
  locale: "en_IN",
};

/* A page that sets its own openGraph replaces the root one, image included,
   so subpages spread these in. */
export const shareImage = {
  openGraph: { images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Aceraa" }] },
  twitter: { card: "summary_large_image" as const, site: seo.twitter, images: ["/opengraph-image.jpg"] },
};

const film = {
  id: site.filmYoutubeId,
  name: "Aceraa: Building the Intelligence Layer for Every Student",
  uploadDate: "2026-11-22T00:57:53-08:00",
  duration: "PT2M57S",
};

/* Organisation and website: true on every page, so the layout renders it.
   Linked by @id with the page-level graphs below. */
export function siteJsonLd() {
  const org = `${siteUrl}/#organization`;
  return ld({
    "@context": "https://schema.org",
    "@graph": siteGraph(org),
  });
}

function siteGraph(org: string): Record<string, unknown>[] {
  return [
    {
      "@type": "Organization",
      "@id": org,
      name: seo.name,
      alternateName: seo.alternateNames,
      url: siteUrl,
      logo: { "@type": "ImageObject", url: seo.logo, width: 1600, height: 1600 },
      email: site.contactEmail,
      slogan: "Building the Intelligence Layer for Every Student",
      description: seo.description,
      areaServed: { "@type": "Country", name: "India" },
      knowsAbout: [
        "JEE Main",
        "JEE Advanced",
        "JEE Physics",
        "NCERT Physics",
        "Adaptive learning",
        "Knowledge graphs",
        "Spaced repetition",
        "AI tutoring",
      ],
      sameAs: site.socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: seo.name,
      alternateName: seo.alternateNames,
      description: seo.description,
      inLanguage: "en-IN",
      publisher: { "@id": org },
    },
  ];
}

/* Home page only: the page itself, the app it describes, its FAQ and the film. */
export function homeJsonLd() {
  const org = `${siteUrl}/#organization`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#app` },
      primaryImageOfPage: { "@type": "ImageObject", url: seo.ogImage, width: 1200, height: 630 },
    },
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}/#app`,
      name: seo.name,
      alternateName: seo.alternateNames,
      url: siteUrl,
      applicationCategory: "EducationalApplication",
      applicationSubCategory: "AI tutor for JEE Physics",
      operatingSystem: "Web browser",
      description: seo.description,
      publisher: { "@id": org },
      featureList: mvp.map((m) => `${m.title}: ${m.body}`),
      audience: {
        "@type": "EducationalAudience",
        educationalRole: "student",
        audienceType: "JEE Main and JEE Advanced aspirants, Class 11 and 12",
      },
      about: [
        { "@type": "Thing", name: "JEE Physics" },
        { "@type": "Thing", name: "Joint Entrance Examination" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  if (film.id) {
    graph.push({
      "@type": "VideoObject",
      "@id": `${siteUrl}/#film`,
      name: film.name,
      description: "Why we are building Aceraa: two minutes on the vision, and the product behind it.",
      thumbnailUrl: `https://i.ytimg.com/vi/${film.id}/maxresdefault.jpg`,
      uploadDate: film.uploadDate,
      duration: film.duration,
      embedUrl: `https://www.youtube-nocookie.com/embed/${film.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${film.id}`,
      publisher: { "@id": org },
    });
  }

  return ld({ "@context": "https://schema.org", "@graph": graph });
}

/* Escape "<" so no string in the data can close the script tag. */
function ld(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/* ── Chapter guides ──────────────────────────────────────────
   LearningResource + BreadcrumbList + FAQPage for /physics/<slug>. */
export function breadcrumbLd(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteUrl}${path}`,
    })),
  };
}

export function guideJsonLd(guide: Guide) {
  const url = `${siteUrl}/physics/${guide.slug}`;
  return ld({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LearningResource", "Article"],
        "@id": `${url}#guide`,
        url,
        headline: guide.seoTitle,
        name: guide.h1,
        description: guide.description,
        abstract: guide.summary,
        inLanguage: "en-IN",
        isAccessibleForFree: true,
        learningResourceType: ["Study guide", "Interactive simulation", "Practice questions"],
        educationalLevel: ["Class 11", "JEE Main", "JEE Advanced"],
        educationalAlignment: {
          "@type": "AlignmentObject",
          alignmentType: "educationalSubject",
          targetName: guide.ncertChapter,
        },
        audience: { "@type": "EducationalAudience", educationalRole: "student" },
        about: { "@type": "Thing", name: `${guide.title} (Physics)` },
        teaches: guide.concepts.flatMap((c) => c.skills.map((s) => s.title)),
        datePublished: guide.published,
        dateModified: guide.modified,
        author: { "@id": `${siteUrl}/#organization` },
        publisher: { "@id": `${siteUrl}/#organization` },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      breadcrumbLd([
        ["Aceraa", "/"],
        ["JEE Physics", "/physics"],
        [guide.title, `/physics/${guide.slug}`],
      ]),
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: guide.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  });
}

export function hubJsonLd(chapters: { title: string; slug: string; live: boolean }[]) {
  return ld({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/physics#page`,
        url: `${siteUrl}/physics`,
        name: "JEE Physics chapter guides",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${siteUrl}/#website` },
        hasPart: chapters
          .filter((c) => c.live)
          .map((c) => ({ "@type": "LearningResource", name: c.title, url: `${siteUrl}/physics/${c.slug}` })),
      },
      breadcrumbLd([
        ["Aceraa", "/"],
        ["JEE Physics", "/physics"],
      ]),
    ],
  });
}

/* ── Research ────────────────────────────────────────────────
   Article, not ScholarlyArticle: it has not been peer reviewed. */
export function researchJsonLd() {
  const url = `${siteUrl}${paper.path}`;
  return ld({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        headline: paper.title,
        description: paper.description,
        abstract: paper.abstract.join(" "),
        inLanguage: "en-IN",
        isAccessibleForFree: true,
        datePublished: paper.published,
        dateModified: paper.published,
        keywords: paper.areas,
        author: { "@id": `${url}#author` },
        publisher: { "@id": `${siteUrl}/#organization` },
        isPartOf: { "@id": `${siteUrl}/#website` },
        citation: references.map((r) => ({ "@type": "ScholarlyArticle", name: r.title, url: r.href })),
      },
      {
        "@type": "Person",
        "@id": `${url}#author`,
        name: author.name,
        jobTitle: author.role,
        email: author.email,
        url,
        worksFor: { "@id": `${siteUrl}/#organization` },
        knowsAbout: paper.areas,
      },
      breadcrumbLd([
        ["Aceraa", "/"],
        ["Research", paper.path],
      ]),
    ],
  });
}
