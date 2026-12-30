export type ProjectCategory =
  "software" | "academic" | "learning" | "problem-solving";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  /** Optional path to a real screenshot in /public (e.g. "/projects/ecosync.png"). */
  image?: string;
  imageAlt?: string;
  /** Academic term label (e.g. "1-1"). */
  academicTerm?: string;
  /** Associated course label/code. */
  courseLabel?: string;
};

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  software: "Software",
  academic: "Academic",
  learning: "Learning & Coursework",
  "problem-solving": "Problem Solving",
};

export const projects: Project[] = [
  // Software Projects
  {
    id: "ecosync",
    title: "EcoSync",
    category: "software",
    description:
      "EcoSync is a role-based waste management platform that connects customers, operators, and administrators in one streamlined workflow. From pickup requests to collection, payment, and recycling insights — EcoSync makes waste operations transparent, trackable, and efficient.",
    githubUrl: "https://github.com/BadhonPain/EcoSync",
    liveUrl: "https://eco-sync-lac.vercel.app/",
    image: "/images/ecosync.png",
    imageAlt: "EcoSync platform preview",
  },
  {
    id: "wedplan",
    title: "WedPlan",
    category: "software",
    description:
      "WedPlan brings couples, wedding professionals, and administrators together in one thoughtfully designed platform. Couples can explore approved services and send booking requests. Vendors can publish and manage their services, respond to requests, and upgrade to Premium. Administrators moderate listings, manage accounts, and review verified subscription transactions.",
    githubUrl: "https://github.com/BadhonPain/WedPlan-client",
    liveUrl: "https://wed-plan-client-beta.vercel.app/",
    image: "/images/wedplan.png",
    imageAlt: "WedPlan platform preview",
  },
  {
    id: "booknook",
    title: "BookNook",
    category: "software",
    description:
      "A neighborhood library on the web. Discover a good read, share a book, and keep stories moving.",
    githubUrl: "https://github.com/BadhonPain/BookNook-client",
    liveUrl: "https://book-nook-client-cyan.vercel.app/",
    image: "/images/booknook.png",
    imageAlt: "BookNook web app preview",
  },
  {
    id: "loge-achi",
    title: "Loge Achi",
    category: "software",
    description:
      "Loge Achi is a full-stack e-commerce platform connecting customers and sellers through a single shopping experience. Explore a product catalog, manage orders, apply to become a seller, and run marketplace operations through dedicated role-based dashboards.",
    githubUrl: "https://github.com/BadhonPain/Loge_Achi_dot_com",
    liveUrl: "https://loge-achi-dot-com.vercel.app/",
    image: "/images/logeachi.png",
    imageAlt: "Loge Achi e-commerce platform preview",
  },

  // Academic Projects
  {
    id: "angry-birds",
    title: "Angry Birds",
    category: "academic",
    description:
      "Custom remake of the classic Angry Birds game using iGraphics.h for BUET CSE_102 Project. Features multiple birds, physics-based gameplay, and dynamic block interactions.",
    githubUrl: "https://github.com/BadhonPain/Angry_Birds_project",
    academicTerm: "1-1",
  },
  {
    id: "algovista",
    title: "AlgoVista",
    category: "academic",
    description:
      "AlgoVista is a premium, high-performance Desktop Application built with JavaFX, designed to transform abstract Data Structures and Algorithms (DSA) into immersive, cinematic visual experiences.",
    githubUrl: "https://github.com/BadhonPain/AlgoVista",
    academicTerm: "1-2",
  },

  // Learning & Coursework
  {
    id: "dsagenesis",
    title: "DSAGenesis",
    category: "learning",
    description:
      "DSA Genesis is my personal, structured repository for everything related to Data Structures & Algorithms at BUET. It spans two semesters — from C++ fundamentals to advanced graph algorithms — and serves as both a learning journal and a reference archive.",
    githubUrl: "https://github.com/BadhonPain/DSA_Genesis",
    courseLabel: "CSE 105 & CSE 207",
  },
  {
    id: "oopverse",
    title: "OOPverse",
    category: "learning",
    description:
      "A premium, interactive, bilingual (C++ & Java) learning workspace covering 14 progressive modules of Object-Oriented Programming — from structs and encapsulation all the way to multithreading, networking, and code testing.",
    githubUrl: "https://github.com/BadhonPain/OOPverse",
    courseLabel: "CSE 107",
  },
  {
    id: "rust-learning",
    title: "Rust Learning",
    category: "learning",
    description: "My ongoing Rust learning repository.",
    githubUrl: "https://github.com/BadhonPain/Rust-Learning",
  },
  {
    id: "pylibs",
    title: "PyLibs",
    category: "learning",
    description: "Learning Python language fundamentals and libraries.",
    githubUrl: "https://github.com/BadhonPain/PyLibs",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    category: "learning",
    description: "My Machine Learning learning repository.",
    githubUrl: "https://github.com/BadhonPain/Machine_Learning",
  },
  {
    id: "cse-101",
    title: "CSE 101",
    category: "learning",
    description: "Coursework repository for CSE 101.",
    githubUrl: "https://github.com/BadhonPain/Sea_Of_C",
    courseLabel: "CSE 101",
  },
  {
    id: "cse-102",
    title: "CSE 102",
    category: "learning",
    description: "Coursework repository for CSE 102.",
    githubUrl: "https://github.com/BadhonPain/CSE_102",
    courseLabel: "CSE 102",
  },
  {
    id: "cse-106",
    title: "CSE 106",
    category: "learning",
    description: "Coursework repository for CSE 106.",
    githubUrl: "https://github.com/BadhonPain/CSE_106",
    courseLabel: "CSE 106",
  },
  {
    id: "cse-108",
    title: "CSE 108",
    category: "learning",
    description: "Coursework repository for CSE 108.",
    githubUrl: "https://github.com/BadhonPain/CSE_108",
    courseLabel: "CSE 108",
  },
  {
    id: "cse-208",
    title: "CSE 208",
    category: "learning",
    description: "Coursework repository for CSE 208.",
    githubUrl: "https://github.com/BadhonPain/CSE_208",
    courseLabel: "CSE 208",
  },
  {
    id: "cse-215",
    title: "CSE 215",
    category: "learning",
    description: "Coursework repository for CSE 215.",
    githubUrl: "https://github.com/BadhonPain/DB-Learning",
    courseLabel: "CSE 215",
  },
  {
    id: "cse-216",
    title: "CSE 216",
    category: "learning",
    description: "Coursework repository for CSE 216.",
    githubUrl: "https://github.com/BadhonPain/CSE_216",
    courseLabel: "CSE 216",
  },

  // Problem Solving
  {
    id: "leetcode",
    title: "LeetCode",
    category: "problem-solving",
    description: "Competitive programming and problem-solving practice.",
    githubUrl: "https://github.com/BadhonPain/Leetcode_Crunches",
  },
  {
    id: "codeforces",
    title: "Codeforces",
    category: "problem-solving",
    description: "Competitive programming and problem-solving practice.",
    githubUrl: "https://github.com/BadhonPain/CodeForces_Problems",
  },
];
