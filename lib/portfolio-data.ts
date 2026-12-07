export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "education"
  | "contact";

export interface SkillItem {
  name: string;
  category: "Language" | "Frontend" | "Backend" | "Database" | "AI & Security";
  level: string;
  accent: string;
  badge: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  visualType: "iot" | "assistant" | "security";
  accent: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
  tags: string[];
}

export const PORTFOLIO_PROFILE = {
  brand: "SABARI.",
  greeting: "HEY, I'M",
  name: "SABARI.",
  roles: [
    { label: "Developer.", highlight: true },
    { label: "Technology Enthusiast.", highlight: false },
    { label: "Creative Problem Solver.", highlight: false },
  ],
  speechBubble: "Hey there!\nNice to meet you!",
  availability: "AVAILABLE TO CONNECT",
  aboutEyebrow: "#12141B",
  aboutTitle: "A LITTLE ABOUT ME",
  aboutBio:
    "I'm a postgraduate computer applications student passionate about software development, artificial intelligence and cybersecurity.",
  contactEmail: "sabari.dev@example.com",
  socials: [
    {
      label: "Email",
      value: "sabari.dev@example.com",
      hint: "Direct Inbox",
      href: "mailto:sabari.dev@example.com",
      key: "email" as const,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/sabari",
      hint: "Let's Connect",
      href: "https://linkedin.com",
      key: "linkedin" as const,
    },
    {
      label: "GitHub",
      value: "github.com/sabari",
      hint: "Code & Repos",
      href: "https://github.com",
      key: "github" as const,
    },
    {
      label: "Instagram",
      value: "@sabari.dev",
      hint: "Creative Feed",
      href: "https://instagram.com",
      key: "instagram" as const,
    },
  ],
};

export const SKILLS: SkillItem[] = [
  {
    name: "Python",
    category: "Language",
    level: "Core",
    accent: "#3776AB",
    badge: "PY",
  },
  {
    name: "JavaScript",
    category: "Language",
    level: "Core",
    accent: "#F7DF1E",
    badge: "JS",
  },
  {
    name: "React",
    category: "Frontend",
    level: "Advanced",
    accent: "#61DAFB",
    badge: "RE",
  },
  {
    name: "Next.js",
    category: "Frontend",
    level: "Advanced",
    accent: "#12141B",
    badge: "NX",
  },
  {
    name: "Django",
    category: "Backend",
    level: "Proficient",
    accent: "#092E20",
    badge: "DJ",
  },
  {
    name: "Node.js",
    category: "Backend",
    level: "Advanced",
    accent: "#339933",
    badge: "ND",
  },
  {
    name: "MongoDB",
    category: "Database",
    level: "Proficient",
    accent: "#47A248",
    badge: "MG",
  },
  {
    name: "SQL",
    category: "Database",
    level: "Proficient",
    accent: "#2F4BF0",
    badge: "SQL",
  },
  {
    name: "Cybersecurity",
    category: "AI & Security",
    level: "Focus",
    accent: "#2F4BF0",
    badge: "SEC",
  },
  {
    name: "AI",
    category: "AI & Security",
    level: "Focus",
    accent: "#6366F1",
    badge: "AI",
  },
  {
    name: "Machine Learning",
    category: "AI & Security",
    level: "Focus",
    accent: "#0EA5E9",
    badge: "ML",
  },
  {
    name: "TypeScript",
    category: "Language",
    level: "Advanced",
    accent: "#3178C6",
    badge: "TS",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "iot-ids",
    title: "AI-Based IoT Intrusion Detection System",
    summary:
      "Real-time anomaly and intrusion detection pipeline for IoT networks powered by machine learning classifiers and a live monitoring dashboard.",
    description:
      "Built an end-to-end intrusion detection system that inspects IoT telemetry and packet patterns to flag malicious traffic in real time. Combines Python ML models with a responsive Next.js & Node.js security console.",
    highlights: [
      "Real-time packet & anomaly classification using supervised ML models",
      "Interactive alert stream and device health visualization",
      "REST & WebSocket telemetry ingestion with low-latency flagging",
    ],
    tags: ["AI", "IoT", "Python", "React", "Node.js", "Next.js", "Security"],
    visualType: "iot",
    accent: "#2F4BF0",
  },
  {
    id: "personal-ai",
    title: "Personal AI Assistant",
    summary:
      "Context-aware personal assistant for task automation, natural-language Q&A, and developer workflow acceleration.",
    description:
      "Designed a modular conversational AI assistant integrating NLP intent routing, memory retrieval, and productivity actions inside a clean web interface.",
    highlights: [
      "Natural-language command parsing and multi-turn context handling",
      "Modular tool connectors for notes, reminders, and code snippets",
      "Responsive React & Next.js interface with streaming responses",
    ],
    tags: ["AI", "NLP", "Python", "React", "Node.js", "Next.js"],
    visualType: "assistant",
    accent: "#0EA5E9",
  },
  {
    id: "cybersecurity-suite",
    title: "Cybersecurity Projects",
    summary:
      "Collection of defensive security utilities covering network scanning, log analysis, and vulnerability assessment.",
    description:
      "A suite of practical cybersecurity tools built to audit web endpoints, inspect suspicious logs, and visualize threat vectors for educational and defensive workflows.",
    highlights: [
      "Automated header, port, and configuration hygiene checks",
      "Structured threat scoring and exportable audit summaries",
      "Clean Next.js dashboard for reviewing scan history",
    ],
    tags: ["AI", "IoT", "Python", "Next.js", "Security"],
    visualType: "security",
    accent: "#1E293B",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "BCA — Bachelor of Computer Applications",
    institution: "Undergraduate Computer Applications",
    period: "2020 – 2023",
    description:
      "Built a strong foundation in software engineering, data structures, databases, web development, and object-oriented programming.",
    tags: ["Python", "JavaScript", "SQL", "React", "Web Dev"],
  },
  {
    degree: "MCA — IGNOU",
    institution: "Master of Computer Applications (Postgraduate)",
    period: "2024 – 2026",
    description:
      "Postgraduate specialization in advanced software architecture, artificial intelligence, machine learning, and cybersecurity systems.",
    tags: ["AI", "Machine Learning", "Next.js", "Python", "Security"],
  },
];
