/* Everything the landing page says lives here, so copy can change
   without touching layout. Sources: aceraa-core docs/vision.md,
   docs/mvp-v1.md and docs/mvp-v2-plan.md. */

export const site = {
  /* Where "Get started" goes: the app's sign-in page. */
  joinUrl: "https://app.aceraa.in/sign-in",
  /* YouTube video id of the product film, e.g. "dQw4w9WgXcQ".
     Leave empty until the film is public; the section then shows a poster. */
  filmYoutubeId: "Afn-PiSEj18",
  contactEmail: "founder@aceraa.in",
  socials: [
    { label: "Aceraa on LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/aceraa" },
    { label: "Aceraa on X", icon: "x", href: "https://x.com/AceraaHQ" },
  ] as { label: string; icon: "linkedin" | "x"; href: string }[],
};

/* Page order: hero, film, comparison, then the rest. The menu follows it.
   "#…" is a section of the home page, "/…" is a page of its own. */
export const nav = [
  { href: "#film", label: "The film", note: "Why we are building this" },
  { href: "#compare", label: "Compare", note: "Coaching, AI chat, Aceraa" },
  { href: "#features", label: "Features", note: "What Aceraa Intelligence does" },
  { href: "#problem", label: "The problem", note: "Same score, different student" },
  { href: "#how", label: "How it works", note: "Practise, diagnose, fix, re-test" },
  { href: "#product", label: "Inside Aceraa", note: "The product, screen by screen" },
  { href: "#mvp", label: "What ships first", note: "The MVP, part by part" },
  { href: "#research", label: "The student model", note: "Five dimensions of a learner" },
  { href: "#syllabus", label: "Syllabus", note: "Mechanics in depth" },
  { href: "#faq", label: "Questions", note: "Straight answers" },
  { href: "/research", label: "Research", note: "The knowledge graph, by Sameer Patel" },
] as const;

export function navHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

/* ── Comparison ──────────────────────────────────────────────
   m: yes | partly | no. `note` is the short phrase shown
   under the mark on wider screens. Competitors are described
   fairly: where they do something well, they get the mark. */
export type Mark = { m: "yes" | "partly" | "no"; note?: string };
export type Visual = "state" | "graph" | "memory" | "revision" | "evidence";

export const compareColumns = ["Coaching", "AI chatbots", "Question banks", "Aceraa"] as const;
export const compareShort = ["Coach", "AI chat", "Q-bank", "Aceraa"] as const;

export const compareRows: {
  icon: string;
  feature: string;
  detail: string;
  visual?: Visual;
  values: [Mark, Mark, Mark, Mark];
}[] = [
  {
    icon: "brain",
    feature: "Knows where you stand before every conversation",
    detail:
      "Before Aceraa says a word, it reads your current state on exactly the skills in the question: what is strong, what is shaky, what was never tested. Then it answers for you, not for an average student.",
    visual: "state",
    values: [{ m: "partly", note: "In small batches" }, { m: "no", note: "Starts fresh" }, { m: "no" }, { m: "yes" }],
  },
  {
    icon: "network",
    feature: "A knowledge graph of every concept and its prerequisites",
    detail:
      "Every JEE Physics chapter broken into single skills, each linked to what it depends on. Stuck on torque? Aceraa traces back through cross products and components until it finds the piece that is actually missing.",
    visual: "graph",
    values: [{ m: "partly", note: "In the teacher's head" }, { m: "no" }, { m: "partly", note: "Chapter tags" }, { m: "yes" }],
  },
  {
    icon: "history",
    feature: "One memory of your whole preparation",
    detail:
      "Class 11 to the exam, one or two years of learning, in one place: every attempt, every mistake, every conversation. Nothing lives in a notebook you lost in October.",
    visual: "memory",
    values: [{ m: "no", note: "Scattered in notebooks" }, { m: "partly", note: "Loose chat memory" }, { m: "partly", note: "Per app" }, { m: "yes" }],
  },
  {
    icon: "search",
    feature: "Finds why you got it wrong, then checks",
    detail:
      "Aceraa ranks the likely causes of a mistake and confirms the top one with a single targeted question, before it explains anything.",
    values: [{ m: "partly", note: "If you ask" }, { m: "partly", note: "Explains, never verifies" }, { m: "no", note: "Shows the solution" }, { m: "yes" }],
  },
  {
    icon: "revise",
    feature: "Knows what to revise, and what to skip",
    detail:
      "Revision is the hardest thing a student does, because nobody knows what to leave out. Aceraa does: it knows what you have mastered, what is fading, and what is due, so a revision plan takes a minute, not an evening.",
    visual: "revision",
    values: [{ m: "partly", note: "Same plan for all" }, { m: "no" }, { m: "partly", note: "Wrong-answer lists" }, { m: "yes" }],
  },
  {
    icon: "evidence",
    feature: "Every question saved with your reasoning",
    detail:
      "Each question you solve is stored as evidence: your answer, the formula you reached for, your confidence and the help you took. Make the same slip next month and Aceraa shows you the exact step you took last time.",
    visual: "evidence",
    values: [{ m: "no" }, { m: "no" }, { m: "partly", note: "Score only" }, { m: "yes" }],
  },
  {
    icon: "library",
    feature: "JEE PYQs, tagged to exact skills",
    detail: "Seven to eight years of past papers, each question tagged with the skills it tests, so every answer updates the right part of your map.",
    values: [{ m: "yes", note: "Printed modules" }, { m: "no", note: "Not JEE-tagged" }, { m: "yes" }, { m: "yes" }],
  },
  {
    icon: "upload",
    feature: "Your coaching modules become practice",
    detail: "Upload a module or a test PDF. Aceraa extracts the questions, tags them, and adds them to practice that only you can see.",
    values: [{ m: "no" }, { m: "partly", note: "Reads it once" }, { m: "no" }, { m: "yes" }],
  },
  {
    icon: "test",
    feature: "Tests built from your own gaps",
    detail: "Create a test from what you actually need: due re-tests, confirmed gaps and the chapter your coaching is on.",
    values: [{ m: "partly", note: "Same test for all" }, { m: "partly", note: "Unchecked questions" }, { m: "partly", note: "Random sets" }, { m: "yes" }],
  },
  {
    icon: "chat",
    feature: "Doubts at 2 a.m., with a photo or a PDF",
    detail: "Aceraa Intelligence already knows your weak skills. Snap the question, attach the page, ask.",
    values: [{ m: "partly", note: "Class hours" }, { m: "yes" }, { m: "no" }, { m: "yes" }],
  },
  {
    icon: "sparkles",
    feature: "Explanations you can play with",
    detail: "Aceraa can build an interactive animation for one idea and show it right in the chat: drag the angle, watch the components change.",
    values: [{ m: "partly", note: "Whiteboard" }, { m: "partly", note: "Text and images" }, { m: "no" }, { m: "yes" }],
  },
  {
    icon: "shield",
    feature: "Physics you can trust",
    detail: "Questions, answers and solutions are reviewed by Physics experts. The AI proposes; it never gets the last word on what is correct.",
    values: [{ m: "yes" }, { m: "partly", note: "Can be confidently wrong" }, { m: "yes" }, { m: "yes" }],
  },
  {
    icon: "book",
    feature: "The NCERT definition with every explanation",
    detail: "NCERT is the base of every competitive exam in India, and its language is the language of JEE. Every concept in Aceraa is built on its NCERT section, so each explanation can show how NCERT defines it, word for word, before going further.",
    values: [{ m: "partly", note: "Assigned reading" }, { m: "partly", note: "Paraphrases it" }, { m: "no" }, { m: "yes", note: "Word for word" }],
  },
  {
    icon: "link",
    feature: "Works with your coaching, not against it",
    detail: "Tell Aceraa which chapter your batch is on. Your Today plan follows along, so practice backs up the lecture instead of competing with it.",
    values: [{ m: "yes", note: "It is the coaching" }, { m: "no", note: "Doesn't know your batch" }, { m: "no" }, { m: "yes", note: "Follows your chapter" }],
  },
];

export const hero = {
  kicker: "Aceraa Intelligence",
  /* Each line is a list of parts; marked parts are the key words, shown in lilac. */
  title: [
    ["The ", { key: "persistent" }],
    [{ key: "intelligence layer" }],
    ["for learning."],
  ] as (string | { key: string })[][],
  body: "It remembers your entire journey: every answer, every mistake, every revision. Then it uses all of it to decide what you should do next.",
};

export const students = [
  {
    name: "Student A",
    score: "7/10",
    tone: "sage" as const,
    traits: [
      "Knows why the second law works",
      "Draws a clean free-body diagram",
      "Solves problems they have never seen",
      "Slips on arithmetic now and then",
    ],
  },
  {
    name: "Student B",
    score: "7/10",
    tone: "clay" as const,
    traits: [
      "Remembers the formulas",
      "Recognises familiar question patterns",
      "Struggles to draw the free-body diagram",
      "Gets lost when two concepts combine",
    ],
  },
];

export const loop = [
  {
    step: "01",
    title: "Practise",
    line: "Real JEE questions, with your confidence on every answer.",
    detail:
      "Seven to eight years of PYQs, filtered by chapter, year or skill. You say whether you were guessing, unsure or sure, and ask for hints one level at a time. Help is recorded, so an answer reached with heavy help never counts as knowing.",
    tone: "sky" as const,
  },
  {
    step: "02",
    title: "Diagnose",
    line: "Before it explains, Aceraa investigates.",
    detail:
      "It ranks the likely causes of your mistake and tests the top one with a single, targeted question. If the error points to an earlier skill, only that skill is checked. A slip on a skill you already own does not send you backwards.",
    tone: "lilac" as const,
  },
  {
    step: "03",
    title: "Fix",
    line: "A three-minute lesson on the one thing that is missing.",
    detail:
      "Not the whole chapter again. Aceraa picks how to teach it for you: a diagram, an interactive animation, or a worked contrast with your own wrong step.",
    tone: "rose" as const,
  },
  {
    step: "04",
    title: "Re-test",
    line: "Days later, no hints. Only this counts as strong.",
    detail:
      "A fresh question on the same skill, with no help, scheduled after you have had time to forget. If it holds, the skill turns strong. If not, it comes back into your Today plan.",
    tone: "marigold" as const,
  },
];

export const mvp = [
  { icon: "network", title: "Knowledge graph", body: "All 34 JEE Physics chapters mapped, down to single skills and the prerequisites between them." },
  { icon: "library", title: "PYQ bank", body: "Seven to eight years of past papers, every question tagged with the skills it needs." },
  { icon: "target", title: "Practice", body: "Confidence on every answer, a three-step hint ladder, and solutions only after you try." },
  { icon: "brain", title: "Student graph", body: "Each answer updates exactly the skills that question tests. Nothing else moves it." },
  { icon: "stethoscope", title: "AI diagnosis", body: "Ranks why you went wrong, verifies the top cause, then picks how to teach it." },
  { icon: "message", title: "Ask Aceraa", body: "Aceraa Intelligence already knows your weak skills. Send a photo or a PDF." },
  { icon: "sparkles", title: "Live animations", body: "Aceraa can build an interactive explanation and show it right in the chat." },
  { icon: "upload", title: "Your own PDFs", body: "Upload a coaching module; its questions become practice that only you can see." },
  { icon: "calendar", title: "Today plan", body: "Sized to your time, built around re-tests, real gaps and your coaching chapter." },
] as const;

export const dimensions = [
  { n: "01", title: "Conceptual understanding", q: "Do you know why it happens, not only the formula?" },
  { n: "02", title: "Procedural ability", q: "Can you pick and apply the right method, cleanly?" },
  { n: "03", title: "Representation", q: "Can you turn words into a diagram, forces and equations?" },
  { n: "04", title: "Transfer", q: "Can you combine ideas to solve something unfamiliar?" },
  { n: "05", title: "Retention and self-awareness", q: "Does it hold after a week, and was your confidence right?" },
];

export const wrapper = [
  ["Answers the question in front of it", "Checks why you failed before it shows a solution"],
  ["Forgets you by next week", "Keeps evidence for every skill and schedules re-tests"],
  ["The model decides what is true about you", "Your answers decide. The AI only proposes"],
  ["Physics may be confidently wrong", "Questions and solutions are reviewed by Physics experts"],
  ["Help makes practice feel easy", "Help is recorded. Heavy help never counts as knowing"],
];

export const chapters = [
  "Maths for Physics",
  "Units, Dimensions and Measurement",
  "Vectors",
  "Motion in One Dimension",
  "Motion in Two Dimensions",
  "Laws of Motion",
  "Friction",
  "Work, Energy and Power",
  "Circular Motion",
  "Centre of Mass and Collisions",
  "Rotational Motion",
];

export const principles = [
  { title: "Only answers change your map.", body: "Chatting, reading and watching never count as knowing. Only a question you answered moves a skill." },
  { title: "Unknown is not weak.", body: "A skill you have not been tested on shows as unassessed, never as a weakness." },
  { title: "The AI proposes. Evidence decides.", body: "Every diagnosis is a hypothesis until a verification question supports it." },
  { title: "Nothing is ever rewritten.", body: "Every attempt is kept as it happened, so your map can always be rebuilt and explained." },
  { title: "Your uploads stay yours.", body: "Questions from your PDFs never appear in anyone else's practice." },
  { title: "You can disagree.", body: "Open any skill to see the evidence behind its label, and challenge it." },
];

export const faq = [
  {
    q: "Who is Aceraa for?",
    a: "Students preparing for JEE Main and Advanced. We start with Physics, because it is where understanding and marks drift apart the most.",
  },
  {
    q: "Does it replace my coaching?",
    a: "No. Aceraa works alongside it. Tell it which chapter your coaching is on and your Today plan follows along, using practice to find and close the gaps lectures leave behind.",
  },
  {
    q: "Which chapters are ready?",
    a: "The whole JEE Physics syllabus is mapped. Maths for Physics through Rotational Motion has full skills, questions and lessons in the first release; the rest follows chapter by chapter.",
  },
  {
    q: "Is this just a chatbot on top of an AI model?",
    a: "No. The AI can diagnose and explain, but it never decides what you know. Only your answers do, and a diagnosis only counts once a follow-up question confirms it.",
  },
  {
    q: "What does Aceraa store about me?",
    a: "Your Google sign-in, your preparation setup (class, exam, daily time, coaching chapter, test dates) and your answers. Nothing else personal.",
  },
  {
    q: "How do I start?",
    a: "Sign in with your Google account at app.aceraa.in, set up your class, exam and daily study time, and start practising.",
  },
];

/* ── Features ────────────────────────────────────────────────
   The interactive list: pick a feature, its mock plays beside it.
   `id` picks the panel in components/landing/features.tsx. */
export const features = [
  {
    id: "intelligence",
    tab: "Intelligence",
    title: "Aceraa Intelligence",
    line: "Watch it think before it answers.",
    body: "Ask anything. It finds the concept, reads your learning history, decides what you actually need, then pulls the NCERT definition, a question from your own module and your past tests to prove where you stand.",
  },
  {
    id: "graph",
    tab: "Graph",
    title: "Knowledge graph",
    line: "Every concept, and what it stands on.",
    body: "Each chapter is broken into single skills linked to their prerequisites, built on NCERT. Stuck on torque? It walks back through the graph until it finds the one piece that is missing.",
  },
  {
    id: "ncert",
    tab: "NCERT",
    title: "NCERT, word for word",
    line: "The definition JEE is written in.",
    body: "NCERT is the base of every competitive exam in India. With every explanation, Aceraa can show exactly how NCERT states the idea, then builds on it in the language JEE uses.",
  },
  {
    id: "modules",
    tab: "Modules",
    title: "Your modules, understood",
    line: "Upload a coaching module. Get practice.",
    body: "Aceraa reads the PDF, extracts every question, tags each one to the skills it tests, and adds them to practice only you can see.",
  },
  {
    id: "tests",
    tab: "Tests",
    title: "Tests that remember",
    line: "Three months of tests, read together.",
    body: "Every test is kept with the evidence behind it: your answer, your step, your confidence. Aceraa compares them across months and shows you the exact step that keeps repeating.",
  },
  {
    id: "map",
    tab: "Map",
    title: "Your own map",
    line: "See what you know, and what is next.",
    body: "Every skill with its status and the evidence behind it. What is strong, what is shaky, what was never tested, and what to learn next.",
  },
  {
    id: "revision",
    tab: "Revision",
    title: "Revision, on time",
    line: "A nudge just before you forget.",
    body: "Aceraa knows what is fading and what you can skip. It tells you when to revise, what to revise, and builds the session for you.",
  },
  {
    id: "days",
    tab: "Daily",
    title: "Every day, on record",
    line: "Two hundred days, one glance.",
    body: "Every day has a plan, and every plan is kept: what was set, what got done, what was missed and what moved to tomorrow. Open any day to see exactly what happened.",
  },
] as const;
