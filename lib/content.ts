/* Everything the landing page says lives here, so copy can change
   without touching layout. Sources: aceraa-core docs/vision.md,
   docs/mvp-v1.md and docs/mvp-v2-plan.md. */

export const site = {
  /* Where "Join the beta" goes. Swap for the app or a waitlist form. */
  joinUrl: "mailto:founder@aceraa.in?subject=Aceraa%20beta%20invite",
  /* YouTube video id of the product film, e.g. "dQw4w9WgXcQ".
     Leave empty until the film is public; the section then shows a poster. */
  filmYoutubeId: "Afn-PiSEj18",
  contactEmail: "founder@aceraa.in",
  socials: [] as { label: string; href: string }[],
};

export const nav = [
  { href: "#problem", label: "The problem", note: "Same score, different student" },
  { href: "#how", label: "How it works", note: "Practise, diagnose, fix, re-test" },
  { href: "#product", label: "Inside Aceraa", note: "The product, screen by screen" },
  { href: "#mvp", label: "What ships first", note: "The MVP, part by part" },
  { href: "#research", label: "The research", note: "Five dimensions of a learner" },
  { href: "#film", label: "The film", note: "Why we are building this" },
  { href: "#syllabus", label: "Syllabus", note: "Mechanics in depth" },
  { href: "#principles", label: "Our rules", note: "Principles that hold everywhere" },
  { href: "#faq", label: "Questions", note: "Straight answers" },
] as const;

export const hero = {
  kicker: "JEE Physics · Private beta",
  title: ["Every wrong answer", "has a reason."],
  body:
    "Aceraa is a JEE Physics platform that finds the real reason behind each mistake, fixes that one thing, and checks days later that the fix held.",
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
      "Not the whole chapter again. The tutor picks how to teach it for you: a diagram, an interactive animation, or a worked contrast with your own wrong step.",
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
  { icon: "message", title: "Tutor chat", body: "A streaming tutor that already knows your weak skills. Send a photo or a PDF." },
  { icon: "sparkles", title: "Live animations", body: "The tutor can build an interactive explanation and show it right in the chat." },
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
    q: "How do I get in?",
    a: "Aceraa is in a private beta with a small group of students. Join the list and we will reach out as places open.",
  },
];
