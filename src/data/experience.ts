export type JourneyLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type JourneyMilestone = {
  id: string;
  title: string;
  summary: string;
  points: string[];
  links?: JourneyLink[];
};

export type GrowingItem = {
  name: string;
  note: string;
};

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "academic-foundation",
    title: "Academic Foundation",
    summary:
      "Built an early base in computer science through BUET coursework and first programming projects.",
    points: [
      "BUET Computer Science and Engineering undergraduate.",
      "Early programming and C/C++ coursework.",
      "Academic project: Angry Birds using iGraphics.",
    ],
    links: [
      {
        label: "Angry Birds repository",
        href: "https://github.com/BadhonPain/Angry_Birds_project",
        external: true,
      },
    ],
  },
  {
    id: "data-structures-algorithms",
    title: "Data Structures and Algorithms",
    summary:
      "Strengthened problem-solving fundamentals through structured DSA study and visualization work.",
    points: [
      "DSAGenesis — a structured DSA learning repository.",
      "CSE 105 and CSE 207 learning archive.",
      "Algorithm visualization work through AlgoVista.",
    ],
    links: [
      {
        label: "DSAGenesis",
        href: "https://github.com/BadhonPain/DSA_Genesis",
        external: true,
      },
      {
        label: "AlgoVista",
        href: "https://github.com/BadhonPain/AlgoVista",
        external: true,
      },
    ],
  },
  {
    id: "object-oriented-programming",
    title: "Object-Oriented Programming",
    summary:
      "Explored OOP concepts through a progressive, hands-on learning workspace.",
    points: [
      "OOPverse learning workspace.",
      "Practice across C++ and Java.",
      "Progressive modules from core OOP concepts to advanced topics.",
    ],
    links: [
      {
        label: "OOPverse",
        href: "https://github.com/BadhonPain/OOPverse",
        external: true,
      },
    ],
  },
  {
    id: "application-development",
    title: "Application Development",
    summary:
      "Applied fundamentals to full-stack software projects with real user workflows.",
    points: [
      "EcoSync — role-based waste management platform.",
      "WedPlan — wedding planning and service marketplace platform.",
      "BookNook — neighborhood book-sharing web app.",
      "Loge Achi — full-stack e-commerce platform.",
    ],
    links: [
      {
        label: "EcoSync",
        href: "https://github.com/BadhonPain/EcoSync",
        external: true,
      },
      {
        label: "WedPlan",
        href: "https://github.com/BadhonPain/WedPlan-client",
        external: true,
      },
      {
        label: "BookNook",
        href: "https://github.com/BadhonPain/BookNook-client",
        external: true,
      },
      {
        label: "Loge Achi",
        href: "https://github.com/BadhonPain/Loge_Achi_dot_com",
        external: true,
      },
    ],
  },
];

export const currentlyGrowing: GrowingItem[] = [
  {
    name: "Rust",
    note: "Learning the language and its ownership model.",
  },
  {
    name: "Systems programming",
    note: "Building a deeper understanding of lower-level software.",
  },
  {
    name: "Python libraries",
    note: "Exploring practical tools in the Python ecosystem.",
  },
  {
    name: "Machine learning fundamentals",
    note: "Developing a foundation in core ML concepts.",
  },
  {
    name: "DSA practice",
    note: "Continuing problem-solving and algorithm practice.",
  },
];
