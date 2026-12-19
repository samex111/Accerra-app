import { lawsOfMotion } from "./laws-of-motion";
import type { Guide, GuideStub } from "./types";

/* Every published guide. Add a chapter here and it gets a page,
   a sitemap entry and a link from /physics. */
export const guides: Guide[] = [lawsOfMotion];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export const guideHref = (slug: string) => `/physics/${slug}`;

/* The chapters in Aceraa's knowledge graph, in order (aceraa-core
   data/kg/chapters). A chapter is a link once its guide exists. */
const chapterList: [string, string][] = [
  ["maths-for-physics", "Maths for Physics"],
  ["units-and-dimensions", "Units, Dimensions and Measurement"],
  ["vectors", "Vectors"],
  ["motion-in-one-dimension", "Motion in One Dimension"],
  ["motion-in-two-dimensions", "Motion in Two Dimensions"],
  ["laws-of-motion", "Laws of Motion"],
  ["friction", "Friction"],
  ["work-energy-and-power", "Work, Energy and Power"],
  ["circular-motion", "Circular Motion"],
  ["centre-of-mass-and-collisions", "Centre of Mass and Collisions"],
  ["rotational-motion", "Rotational Motion"],
];

export const physicsChapters: GuideStub[] = chapterList.map(([slug, title], order) => ({
  slug,
  title,
  order,
  live: guides.some((g) => g.slug === slug),
}));
