export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export type ExploringItem = {
  name: string;
  context: string;
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description:
      "Languages used for coursework, problem solving, and projects.",
    items: ["C", "C++", "Java", "JavaScript", "TypeScript", "Python"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Tools for building responsive, accessible interfaces.",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Tools for application logic and APIs.",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Data storage systems for application data.",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Everyday tools for development and collaboration.",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"],
  },
];

export const exploringItems: ExploringItem[] = [
  {
    name: "Rust",
    context: "Learning the language and its ownership model.",
  },
  {
    name: "Systems programming",
    context: "Understanding lower-level software and how systems work.",
  },
  {
    name: "scikit-learn",
    context: "Exploring practical machine learning workflows.",
  },
  {
    name: "Machine learning fundamentals",
    context: "Building a foundation in core ML concepts.",
  },
];
