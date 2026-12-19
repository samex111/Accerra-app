import type { Guide } from "./types";

/* Source: aceraa-core data/kg/chapters/05-nlm.json (5 concepts, 17 skills,
   8 misconceptions), data/questions/pyq-jee-main-*.json and NCERT Class 11
   Physics, Chapter 4. NCERT statements are quoted word for word and short. */
export const lawsOfMotion: Guide = {
  slug: "laws-of-motion",
  subject: "Physics",
  order: 5,
  title: "Laws of Motion",
  seoTitle: "Laws of Motion for JEE: concepts, free-body diagrams and solved PYQs",
  h1: "Laws of Motion for JEE, understood from the ground up",
  description:
    "Newton's laws of motion for JEE Main and Advanced: NCERT definitions, interactive incline and lift labs, how to draw free-body diagrams, 8 common mistakes and solved PYQs.",
  summary:
    "Laws of Motion is one idea used three ways: the net external force on a body decides its acceleration (F = ma), forces always come in pairs acting on two different bodies, and with no net force nothing about the motion changes. Almost every JEE mistake in this chapter is not a formula problem but a free-body-diagram problem: a missing force, a force on the wrong body, or the wrong component.",
  ncertChapter: "NCERT Class 11 Physics, Chapter 4",
  published: "2026-12-19",
  modified: "2026-12-19",

  laws: [
    {
      name: "First law (inertia)",
      ncert:
        "Every body continues to be in its state of rest or of uniform motion in a straight line unless compelled by some external force to act otherwise.",
      ncertRef: "NCERT Class 11 Physics, §4.4",
      meaning:
        "If the net external force on a body is zero, its acceleration is zero: it stays at rest or keeps moving with uniform velocity. In everyday life a push is needed to keep things moving only because friction is acting against them.",
      formula: "F_net = 0  ⇔  a = 0",
    },
    {
      name: "Second law",
      ncert:
        "The rate of change of momentum of a body is directly proportional to the applied force and takes place in the direction in which the force acts.",
      ncertRef: "NCERT Class 11 Physics, §4.5",
      meaning:
        "Momentum is mass times velocity, p = mv, a vector. For a body of fixed mass this becomes F = ma, where F is the vector sum of the real external forces. It is a vector law, so apply it separately along each axis you choose.",
      formula: "F = dp/dt = ma",
    },
    {
      name: "Third law",
      ncert: "To every action, there is always an equal and opposite reaction.",
      ncertRef: "NCERT Class 11 Physics, §4.6",
      meaning:
        "Forces occur in pairs between two bodies: the force on A by B is equal and opposite to the force on B by A. The two act at the same instant and on different bodies, so they never cancel each other.",
      formula: "F(A on B) = −F(B on A)",
    },
  ],

  concepts: [
    {
      title: "Newton's laws",
      skills: [
        { title: "Explain inertia and the first law", type: "conceptual" },
        {
          title: "Define momentum and state the second law as rate of change of momentum",
          type: "conceptual",
          needs: ["Velocity (Motion in One Dimension)"],
        },
        {
          title: "Apply F_net = ma along chosen axes",
          type: "procedural",
          needs: ["Adding vectors by components (Vectors)", "Acceleration (Motion in One Dimension)", "Identify the forces on a body"],
        },
        { title: "Identify action-reaction pairs and the bodies they act on", type: "conceptual" },
        {
          title: "Find the net force from position or velocity as a function of time",
          type: "procedural",
          needs: ["Apply F_net = ma", "Instantaneous velocity and acceleration (Motion in One Dimension)"],
        },
      ],
    },
    {
      title: "Free-body diagrams",
      skills: [
        {
          title: "Draw a correct free-body diagram",
          type: "representation",
          needs: ["Action-reaction pairs", "Scalars and vectors (Vectors)", "Identify the forces on a body"],
        },
        {
          title: "Resolve forces on an inclined plane",
          type: "procedural",
          needs: ["Resolving a vector into components (Vectors)", "Draw a correct free-body diagram"],
        },
        {
          title: "Choose the system and separate internal forces from external ones",
          type: "representation",
          needs: ["Draw a correct free-body diagram"],
        },
      ],
    },
    {
      title: "Systems of bodies",
      skills: [
        {
          title: "Solve connected bodies with strings and pulleys",
          type: "application",
          needs: ["Apply F_net = ma", "Draw a correct free-body diagram"],
        },
        {
          title: "Write constraint relations between accelerations",
          type: "application",
          needs: ["Connected bodies", "Velocity (Motion in One Dimension)"],
        },
        {
          title: "Use a pseudo force in an accelerated frame",
          type: "application",
          needs: ["Apply F_net = ma", "Relative velocity (Motion in Two Dimensions)"],
        },
        {
          title: "Find the contact force between blocks pushed together",
          type: "application",
          needs: ["Apply F_net = ma", "Choose the system"],
        },
      ],
    },
    {
      title: "Common forces in mechanics",
      skills: [
        { title: "Identify the forces on a body: weight, normal reaction, tension, spring force and friction", type: "conceptual" },
        { title: "Use the spring force F = −kx", type: "procedural", needs: ["Identify the forces on a body", "Linear equations (Maths for Physics)"] },
        {
          title: "Find the normal reaction and apparent weight in a lift",
          type: "application",
          needs: ["Apply F_net = ma", "Draw a correct free-body diagram"],
        },
      ],
    },
    {
      title: "Equilibrium of a particle",
      skills: [
        {
          title: "Solve the equilibrium of a particle under concurrent forces",
          type: "procedural",
          needs: ["Draw a correct free-body diagram", "Adding vectors by components (Vectors)"],
        },
        {
          title: "Use the triangle of forces and Lami's theorem",
          type: "procedural",
          needs: ["Equilibrium under concurrent forces", "Sine rule (Maths for Physics)"],
        },
      ],
    },
  ],

  mistakes: [
    {
      title: "Thinks a force is needed to keep a body moving",
      why: "Daily life says so: stop pedalling and the cycle stops. But that is friction and air acting, not motion running out.",
      fix: "A force changes velocity; it is not needed to keep it. With zero net force, a moving body keeps moving with the same velocity.",
      check: "Ask: what is the acceleration? If it is zero, the net force is zero, however fast the body moves.",
    },
    {
      title: "Draws the net force along the velocity instead of along the acceleration",
      why: "Velocity is what you see, so it feels like the force must point that way.",
      fix: "F = ma links force to acceleration, never to velocity. A ball thrown upwards moves up while the net force on it points down.",
      check: "Is the body speeding up, slowing down or turning? The net force points the way the velocity is changing.",
    },
    {
      title: "Thinks a body keeps the force of whatever pushed it",
      why: "It feels as if a thrown ball carries the throw with it.",
      fix: "Once contact ends, that force is gone. After leaving your hand, the ball feels only gravity (and air resistance).",
      check: "For every arrow on your diagram, name the body that is touching or pulling it right now.",
    },
    {
      title: "Adds ma to the free-body diagram as one more force",
      why: "ma appears in the equation, so it seems to belong on the diagram.",
      fix: "ma is the result of the forces, not one of them. In an inertial frame, draw only real forces, then write ΣF = ma.",
      check: "Every arrow must have an 'on A by B'. 'ma by …' has no B, so it is not a force.",
    },
    {
      title: "Puts action and reaction on the same body",
      why: "Two equal and opposite forces on one body look like a third-law pair.",
      fix: "A third-law pair is always 'A on B' and 'B on A': two different bodies. That is why they never cancel.",
      check: "Swap the two bodies in the name of the force. The force you get is its pair, and it acts on the other body.",
    },
    {
      title: "Calls weight and normal reaction an action-reaction pair",
      why: "For a book on a table they are equal and opposite.",
      fix: "Weight is the Earth pulling the book; its pair is the book pulling the Earth. The normal reaction is the table pushing the book; its pair is the book pushing the table. Weight and normal reaction are equal only when there is no vertical acceleration, and that comes from the second law.",
      check: "Put the book in an accelerating lift. If the two forces stop being equal, they were never a third-law pair.",
    },
    {
      title: "Takes mg cos θ as the component along the incline",
      why: "Students memorise 'cos for the base' from triangles and carry it over.",
      fix: "Along the incline the component is mg sin θ; into the incline it is mg cos θ. The angle between the weight and the normal to the incline is θ.",
      check: "Try θ = 0, a flat floor. Nothing should pull the block along it, and sin 0 = 0.",
    },
    {
      title: "Takes the normal reaction as mg even when the body accelerates vertically",
      why: "N = mg is true so often that it starts to feel like a rule.",
      fix: "N = mg only when there is no vertical acceleration. In a lift accelerating upwards at a, N = m(g + a); accelerating downwards, N = m(g − a).",
      check: "Write ΣF = ma vertically every time, even when you expect N = mg.",
    },
  ],

  fbdSteps: [
    { title: "Pick one body", body: "Draw it alone, as a dot or a box, cut free from everything around it." },
    { title: "Add the field forces", body: "Weight mg, straight down. Nothing else acts at a distance in mechanics problems." },
    {
      title: "Add one force per contact",
      body: "Go round the body. Every surface it touches gives a normal reaction (and friction if rough); every string gives a tension pulling away from the body; every spring gives kx.",
    },
    { title: "Name each force 'on A by B'", body: "If you cannot name the B, the force is not real. This removes ma and 'the force of motion'." },
    {
      title: "Choose axes along the acceleration",
      body: "On an incline, take axes along and perpendicular to the slope, so the acceleration lies along one axis.",
    },
    { title: "Write ΣF = ma on each axis", body: "One equation per axis. Count unknowns and equations before you start solving." },
  ],

  studyOrder: [
    "Identify the forces on a body",
    "Inertia and the first law",
    "Momentum, and the second law as dp/dt",
    "F_net = ma along chosen axes",
    "Action-reaction pairs",
    "Drawing a correct free-body diagram",
    "Force from x(t) or v(t)",
    "Spring force F = −kx",
    "Forces on an inclined plane",
    "Equilibrium under concurrent forces",
    "Triangle of forces and Lami's theorem",
    "Choosing the system: internal vs external forces",
    "Connected bodies: strings and pulleys",
    "Constraint relations between accelerations",
    "Contact force between blocks",
    "Normal reaction and apparent weight in a lift",
    "Pseudo force in an accelerated frame",
  ],

  questions: [
    {
      source: "JEE Main 2024, 31 January, Shift 2",
      body: "Two blocks of masses m₁ and m₂ hang from the two ends of an ideal string passing over an ideal fixed pulley. If the acceleration of the blocks is g/8, find m₁/m₂ (with m₁ > m₂).",
      options: [
        { label: "A", body: "9/7", correct: true },
        { label: "B", body: "8/7" },
        { label: "C", body: "5/7" },
        { label: "D", body: "9/8" },
      ],
      hints: ["Write F = ma for each block, or use the Atwood machine result.", "Solve for the ratio of the masses."],
      solution:
        "For an Atwood machine a = (m₁ − m₂)g / (m₁ + m₂) = g/8. So 8m₁ − 8m₂ = m₁ + m₂, which gives 7m₁ = 9m₂ and m₁/m₂ = 9/7.",
      skills: ["Connected bodies"],
    },
    {
      source: "JEE Main 2023, 24 January, Shift 1",
      body: "Statement I: An elevator can go up or down with uniform speed when its weight is balanced with the tension of its cable. Statement II: Force exerted by the floor of an elevator on the foot of a person standing on it is more than his/her weight when the elevator goes down with increasing speed. Choose the correct answer.",
      options: [
        { label: "A", body: "Both Statement I and Statement II are false" },
        { label: "B", body: "Statement I is true but Statement II is false", correct: true },
        { label: "C", body: "Both Statement I and Statement II are true" },
        { label: "D", body: "Statement I is false but Statement II is true" },
      ],
      hints: ["Uniform speed means zero acceleration.", "Which way is the acceleration when the lift speeds up on its way down?"],
      solution:
        "Uniform speed means zero acceleration, so the net force is zero and T = W: Statement I is true. Going down with increasing speed, the acceleration a points down, so W − N = (W/g)a and N = W(1 − a/g), which is less than W: Statement II is false.",
      skills: ["Apparent weight in a lift", "First law"],
    },
    {
      source: "JEE Main 2022, 26 July, Shift 1",
      body: "A monkey of mass 50 kg climbs on a rope which can withstand a tension T of 350 N. If the monkey initially climbs down with an acceleration of 4 m/s² and then climbs up with an acceleration of 5 m/s², choose the correct option (g = 10 m/s²).",
      options: [
        { label: "A", body: "T = 700 N while climbing upward" },
        { label: "B", body: "T = 350 N while going downward" },
        { label: "C", body: "Rope will break while climbing upward", correct: true },
        { label: "D", body: "Rope will break while going downward" },
      ],
      hints: ["Apply the second law to the monkey in each case.", "Compare each tension with 350 N."],
      solution:
        "Going down: mg − T = ma, so T = 50(10 − 4) = 300 N, which the rope can bear. Going up: T − mg = ma, so T = 50(10 + 5) = 750 N, more than 350 N. The rope breaks while the monkey climbs up.",
      skills: ["F_net = ma", "Apparent weight"],
    },
    {
      source: "JEE Main 2023, 24 January, Shift 1",
      body: "A weightless pulley P is fixed at the top of a double inclined frictionless surface. A block of mass 4 kg lies on the face inclined at 60° to the horizontal and a block of mass 1 kg lies on the other face, inclined at 30°. The blocks are joined by a massless string passing over P. The tension in the string will be (g = 10 m/s²):",
      options: [
        { label: "A", body: "(4√3 + 1) N" },
        { label: "B", body: "4(√3 + 1) N", correct: true },
        { label: "C", body: "4(√3 − 1) N" },
        { label: "D", body: "(4√3 − 1) N" },
      ],
      hints: ["Write F = ma along the incline for each block.", "Both blocks have the same magnitude of acceleration."],
      solution:
        "Along the inclines: 4g sin 60° − T = 4a and T − 1·g sin 30° = 1·a. Substituting a = T − 5 into the first: 20√3 − T = 4(T − 5), so 5T = 20√3 + 20 and T = 4(√3 + 1) N.",
      skills: ["Connected bodies", "Forces on an incline"],
    },
    {
      source: "JEE Main 2022, 29 June, Shift 1",
      body: "A block of metal weighing 2 kg is resting on a frictionless plane. It is struck by a jet releasing water at a rate of 1 kg/s and at a speed of 10 m/s. The initial acceleration of the block, in m/s², will be:",
      options: [
        { label: "A", body: "3" },
        { label: "B", body: "6" },
        { label: "C", body: "5", correct: true },
        { label: "D", body: "4" },
      ],
      hints: ["Force is the rate at which the water's momentum changes.", "Each second, 1 kg of water loses 10 m/s."],
      solution:
        "The water loses its horizontal momentum on hitting the block, so the force is F = dp/dt = v·(dm/dt) = 10 × 1 = 10 N. Then a = F/M = 10/2 = 5 m/s².",
      skills: ["Momentum", "Second law"],
    },
    {
      source: "JEE Main 2022, 27 June, Shift 2",
      body: "A mass of 10 kg is suspended vertically by a rope of length 5 m from the roof. A force of 30 N is applied at the middle point of the rope in the horizontal direction. The angle made by the upper half of the rope with the vertical is θ = tan⁻¹(x × 10⁻¹). The value of x is ____. (g = 10 m/s²)",
      answer: "3",
      hints: ["Draw the free-body diagram of the midpoint of the rope.", "Balance horizontal and vertical components separately."],
      solution:
        "The lower half hangs vertically with tension 100 N. For the midpoint, with T the tension in the upper half: T sin θ = 30 and T cos θ = 100. So tan θ = 0.3 = 3 × 10⁻¹ and x = 3.",
      skills: ["Equilibrium under concurrent forces"],
    },
    {
      source: "JEE Main 2022, 28 July, Shift 2",
      body: "A uniform metal chain of mass m and length L passes over a massless and frictionless pulley. It is released from rest with a part of its length l hanging on one side and the rest, L − l, on the other side. When l = L/x, the acceleration of the chain is g/2. The value of x is:",
      options: [
        { label: "A", body: "6" },
        { label: "B", body: "2" },
        { label: "C", body: "1.5" },
        { label: "D", body: "4", correct: true },
      ],
      hints: [
        "Treat the two hanging lengths as two masses on a pulley.",
        "The net driving force is the difference of their weights; the whole chain accelerates.",
      ],
      solution:
        "With λ the mass per unit length, the two parts act like an Atwood machine: a = [λ(L − l) − λl]g / (λL) = (L − 2l)g / L. Setting a = g/2 gives l = L/4, so x = 4.",
      skills: ["Connected bodies", "Choosing the system"],
    },
  ],

  faq: [
    {
      q: "What is the best way to learn Laws of Motion for JEE?",
      a: "Learn to draw free-body diagrams before you learn problem types. Start with identifying forces, then the three laws, then inclines and equilibrium, then pulleys and constraints, and only then lifts and pseudo forces. Most wrong answers in this chapter come from a wrong diagram, not a wrong formula.",
    },
    {
      q: "Is Laws of Motion in NCERT Class 11?",
      a: "Yes. It is Chapter 4 of NCERT Class 11 Physics. Constraint relations and pseudo forces go beyond the NCERT text but are part of the JEE Main syllabus.",
    },
    {
      q: "Do action and reaction forces cancel each other?",
      a: "No. They are equal and opposite but act on two different bodies. Forces cancel only when they act on the same body.",
    },
    {
      q: "Why is the normal reaction not always equal to mg?",
      a: "N = mg only when there is no vertical acceleration and no other vertical force. In a lift accelerating upwards at a, N = m(g + a). On an incline, N = mg cos θ. Always write the second law along the vertical instead of assuming it.",
    },
    {
      q: "What is a pseudo force?",
      a: "In a frame that is itself accelerating with acceleration a, you can use Newton's laws if you add an imaginary force −ma on every body. It has no 'by B', so it is not a real force, and you never use it together with a ground-frame equation.",
    },
    {
      q: "Which chapters do I need before Laws of Motion?",
      a: "Vectors (adding and resolving into components) and Motion in One Dimension (velocity and acceleration). For pseudo forces, also relative velocity from Motion in Two Dimensions.",
    },
  ],

  labs: ["incline", "lift"],
};
