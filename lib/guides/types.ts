/* Shape of a public chapter guide (/physics/<slug>).
   Content comes from aceraa-core: data/kg/chapters/*.json (concepts,
   skills, misconceptions), data/questions/*.json (PYQs) and the NCERT
   chapter text. Maths is written as plain Unicode so it stays readable
   to people and to search engines without a maths renderer. */

export type GuideSkill = {
  title: string;
  /* conceptual | procedural | representation | application */
  type: string;
  /* Skills from earlier chapters (or this one) that this one stands on. */
  needs?: string[];
};

export type GuideQuestion = {
  source: string; // "JEE Main 2022, 26 July, Shift 1"
  body: string;
  options?: { label: string; body: string; correct?: boolean }[];
  answer?: string; // for numerical questions
  hints: string[];
  solution: string;
  skills: string[];
};

export type Guide = {
  slug: string;
  subject: "Physics";
  order: number; // chapter number in Aceraa's knowledge graph
  title: string; // "Laws of Motion"
  /* <title> and <h1>; written for what students search. */
  seoTitle: string;
  h1: string;
  description: string;
  /* Two or three sentences that answer the page's main question outright. */
  summary: string;
  ncertChapter: string;
  published: string;
  modified: string;
  laws?: { name: string; ncert: string; ncertRef: string; meaning: string; formula: string }[];
  concepts: { title: string; skills: GuideSkill[] }[];
  mistakes: { title: string; why: string; fix: string; check: string }[];
  fbdSteps?: { title: string; body: string }[];
  studyOrder: string[];
  questions: GuideQuestion[];
  faq: { q: string; a: string }[];
  /* Which interactive labs to show, in order. */
  labs: ("incline" | "lift")[];
};

export type GuideStub = {
  slug: string;
  title: string;
  order: number;
  live: boolean;
};
