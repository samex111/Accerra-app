/* Everything the /research page says, so copy can change without
   touching layout.

   Every number here was counted from aceraa-core on 24 December 2026:
   - graph size: data/kg (`pnpm kg:validate` plus a count of the chapter files)
   - NCERT passages: data/ncert/class*, past questions: data/questions/pyq-*
   - search results: docs/reports/catalog-agent-eval-2026-12-10.md
   Recount before changing one. */

export const author = {
  name: "Sameer Patel",
  role: "Founder and researcher, Aceraa",
  email: "sameer@aceraa.in",
};

export const paper = {
  path: "/research",
  seoTitle: "Aceraa Research: a knowledge graph that knows the student",
  title: "Connecting a knowledge graph to how each student learns",
  description:
    "Research by Sameer Patel at Aceraa: how a knowledge graph, a map of what each student knows and retrieval combine so an AI agent can teach one student at a time.",
  published: "2026-12-24",
  areas: ["Knowledge graphs", "Student modelling", "Retrieval", "AI tutoring"],
  abstract: [
    "An AI model can explain almost any topic, but it does not know who it is explaining to. Two students who ask the same question about torque may need two different lessons: one is missing the idea, the other cannot split a force into components.",
    "This work joins three things that usually live apart. A knowledge graph holds what there is to learn, one skill at a time, with the skills each one depends on. A student map holds what one student has shown they can do on those same skills. Retrieval brings the right page, past question or known mistake for the exact skill in play. The agent reads all three before it answers.",
    "Sameer Patel designed and built this system at Aceraa. It is running today for JEE Physics.",
  ],
};

/* Graph size, whole graph. */
export const facts = [
  { n: "1,235", label: "skills in the graph" },
  { n: "2,068", label: "links from a skill to one it needs" },
  { n: "13,878", label: "NCERT passages, equations and figures linked to it" },
  { n: "11,138", label: "past JEE Main questions tagged with its skills" },
];

export const subjects = [
  { name: "Physics", scope: "JEE, Class 11 and 12", skills: 452, links: 848 },
  { name: "Chemistry", scope: "JEE, Class 11 and 12", skills: 313, links: 534 },
  { name: "Mathematics", scope: "JEE, Class 11 and 12", skills: 263, links: 470 },
  { name: "Biology", scope: "NEET, Class 11 so far", skills: 207, links: 216 },
];

/* ── The worked example ──────────────────────────────────────
   A real part of the graph: what "torque about an axis" requires.
   `state` is an example student, and `focus` is what the production
   code (knowledge-engine `frontier`) returned for that student.
   Only required links are drawn; supporting links are left out.
   x and y are percentages inside the figure. */
export type NodeState = "demonstrated" | "uncertain" | "check" | "repair" | "unassessed";

export const stateLabel: Record<NodeState, string> = {
  demonstrated: "Demonstrated",
  uncertain: "Uncertain",
  check: "Needs a check",
  repair: "Needs repair",
  unassessed: "Not assessed",
};

/* Kept here, not in the figure: a server component cannot read a plain
   value exported from a client component. */
export const stateSwatch: Record<NodeState, string> = {
  demonstrated: "bg-sage",
  uncertain: "bg-lilac",
  check: "bg-sky",
  repair: "bg-marigold",
  unassessed: "border border-dashed border-current",
};

export const nodes: { id: string; title: string; x: number; y: number; state?: NodeState }[] = [
  { id: "torque", title: "Torque about an axis", x: 50, y: 8 },
  { id: "cross", title: "Cross product", x: 31, y: 29, state: "check" },
  { id: "arm", title: "Moment arm", x: 83, y: 29, state: "uncertain" },
  { id: "allied", title: "Trig beyond 90°", x: 16, y: 50, state: "unassessed" },
  { id: "add", title: "Add vectors by components", x: 50, y: 50, state: "uncertain" },
  { id: "components", title: "Resolve into components", x: 83, y: 71, state: "repair" },
  { id: "unit", title: "Unit vectors", x: 50, y: 71, state: "demonstrated" },
  { id: "trig", title: "Sine, cosine, tangent", x: 42, y: 92, state: "demonstrated" },
];

export const edges: [from: string, needs: string][] = [
  ["torque", "cross"],
  ["torque", "arm"],
  ["cross", "allied"],
  ["cross", "add"],
  ["arm", "components"],
  ["add", "components"],
  ["add", "unit"],
  ["allied", "trig"],
  ["components", "trig"],
];

export const focusPath = ["torque", "arm", "components"];

export const stages = [
  {
    id: "topic",
    tab: "Topic",
    title: "The question becomes a place on the map",
    body: "The student writes the way they talk. The agent finds the skill they mean, even in Hinglish, with a typo, or from a formula.",
  },
  {
    id: "graph",
    tab: "Graph",
    title: "The graph shows what torque stands on",
    body: "Code walks back from torque, at most three links, and returns the seven skills it requires. The AI model reads this result. It can never change the graph.",
  },
  {
    id: "student",
    tab: "Student",
    title: "The student's own map is laid over it",
    body: "Each skill takes the state this student's answers support. Trig beyond 90° was never tested, so it says so. It is not counted as a weakness.",
  },
  {
    id: "sources",
    tab: "Sources",
    title: "Retrieval fetches for the weak skill",
    body: "Resolving a force into components needs repair, and it sits two steps below torque. So that is what the sources are fetched for.",
  },
  {
    id: "agent",
    tab: "Agent",
    title: "The agent checks before it teaches",
    body: "It has the topic, the map, the student and the sources. It asks one question on the skill it suspects, and holds back the solution until the student has tried.",
  },
] as const;

export function stageIndex(id: string) {
  return stages.findIndex((s) => s.id === id);
}

export const example = {
  question: "torque wala sum baar baar galat kyun ho raha hai?",
  translation: "Why do I keep getting torque problems wrong?",
  sources: [
    { kind: "NCERT", text: "Class 11 Physics, §3.5: resolution of vectors" },
    { kind: "Known mistake", text: "Swaps sin and cos when resolving" },
    { kind: "Past question", text: "JEE Main, 15 April 2023, Shift 1" },
  ],
  reply:
    "Before torque, let's check one step it depends on. A vector makes 30° with the y-axis, and its y-component is 2√3. What is its x-component?",
};

/* ── Method ────────────────────────────────────────────────── */
export const states: { state: NodeState; meaning: string }[] = [
  { state: "demonstrated", meaning: "Enough unaided answers are right, and the skill should still be remembered today." },
  { state: "uncertain", meaning: "The student is getting there. Answers go both ways." },
  { state: "check", meaning: "Too few answers to say, or it was strong once and is due for a re-test." },
  { state: "repair", meaning: "Unaided answers show a real gap." },
  { state: "unassessed", meaning: "Never tested. Unknown is not the same as weak." },
];

export const rules = [
  "Only an answered question can change a student's map. Chatting, reading and watching cannot.",
  "The AI proposes a reason for a mistake. A follow-up question has to support it.",
  "NCERT passages are returned in the book's own words, never rewritten.",
  "No solution is shown before the student has tried the question.",
  "Every attempt is kept as it happened, so any map can be rebuilt and explained.",
];

/* Right skill ranked first, out of 133 student-style queries. */
export const searchResults = [
  { method: "Keywords only", first: 75, top3: 84 },
  { method: "Keywords and meaning", first: 89, top3: 97 },
  { method: "Keywords, meaning and an AI model reading the graph", first: 98, top3: 100 },
];

export const limits = [
  {
    title: "We have not shown that students learn more.",
    body: "The results here are about finding the right skill. Whether that raises understanding or marks needs a study with students, and it is the question we most want to answer next.",
  },
  {
    title: "The search test is our own, and small.",
    body: "We wrote the 133 queries and ran them on 10 December 2026, when the graph had 278 searchable nodes. The graph has grown since, so the test has to be repeated at its present size.",
  },
  {
    title: "The student map is an estimate.",
    body: "Aceraa cannot read a mind. It reads answers, and it can be wrong about what they mean. Students can open any skill, see the evidence and disagree.",
  },
  {
    title: "Part of the graph is still a draft.",
    body: "Some Physics links are waiting for a person to check them. They are marked as drafts, and the agent is told to treat them as hints.",
  },
];

/* ── Contribution ──────────────────────────────────────────── */
export const contributions = [
  { area: "Idea", text: "One shared set of skills for the subject, the student and the sources, so that all three can be read together." },
  { area: "Knowledge graph", text: "The structure of subjects, chapters, concepts and skills, and the links between them." },
  { area: "Student map", text: "How each answer updates the skills it tests, and when a skill is due for a re-test." },
  { area: "Retrieval", text: "Search over the graph, NCERT and past questions, in English, Hindi and Hinglish." },
  { area: "Agent", text: "The tools the agent uses to read the graph and the student, and the rules it cannot break." },
];

export const references: { text: string; title: string; venue: string; href: string; use: string }[] = [
  {
    text: "Doignon, J.-P. and Falmagne, J.-C. (1985).",
    title: "Spaces for the assessment of knowledge",
    venue: "International Journal of Man-Machine Studies, 23(2), 175–196.",
    href: "https://doi.org/10.1016/S0020-7373(85)80031-6",
    use: "Describing a learner by which parts of a subject they have mastered.",
  },
  {
    text: "Corbett, A. T. and Anderson, J. R. (1994).",
    title: "Knowledge tracing: Modeling the acquisition of procedural knowledge",
    venue: "User Modeling and User-Adapted Interaction, 4, 253–278.",
    href: "https://doi.org/10.1007/BF01099821",
    use: "Estimating what a student knows from their answers over time.",
  },
  {
    text: "Lewis, P. et al. (2020).",
    title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    venue: "NeurIPS 2020. arXiv:2005.11401.",
    href: "https://arxiv.org/abs/2005.11401",
    use: "Giving a language model sources to read before it answers.",
  },
  {
    text: "Edge, D. et al. (2024).",
    title: "From Local to Global: A Graph RAG Approach to Query-Focused Summarization",
    venue: "arXiv:2404.16130.",
    href: "https://arxiv.org/abs/2404.16130",
    use: "Using a graph, not only text search, to decide what a model reads.",
  },
];

export const bibtex = `@misc{patel2026aceraa,
  author       = {Patel, Sameer},
  title        = {Connecting a knowledge graph to how each student learns},
  year         = {2026},
  month        = dec,
  howpublished = {Aceraa Research},
  url          = {https://www.aceraa.in/research}
}`;
