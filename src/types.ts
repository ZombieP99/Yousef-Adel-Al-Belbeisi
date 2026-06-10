export interface Project {
  id: string;
  name: string;
  description: string;
  html_url: string;
  homepage?: string;
  topics: string[];
  stargazers_count?: number;
  language?: string;
  isFeatured?: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  duration: string;
  topics: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 - 100
  category: "frontend" | "tools" | "other";
  details: string;
}

export const BIO_DATA = {
  name: "Yousef Adel Al-Belbeisi",
  title: "Front-End Web Developer",
  location: "Deir Al-Balah, Gaza, Palestine",
  email: "yousefadelpp@gmail.com",
  phone: "+972 566 188 262",
  linkedin: "https://linkedin.com/in/yousef-adel-albelbeisi",
  githubUrl: "https://github.com/ZombieP99",
  githubUser: "ZombieP99",
  summary: "Front-End Web Developer from Gaza, Palestine, holding a Bachelor's degree in Web Technology and Information Security. Proficient in HTML5, CSS3, and JavaScript (ES6+), with 10+ JavaScript mini-projects completed independently. Combines solid front-end development skills with a growing command of AI-assisted workflows. Dedicated to building performant, responsive, and pixel-perfect real-world interfaces.",
  education: {
    institution: "Palestine Technical College",
    location: "Nablus, Palestine",
    degree: "Bachelor's Degree in Web Technology and Information Security"
  },
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Professional Working Proficiency" }
  ]
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "The Complete Web Development Masterclass 2026",
    issuer: "Udemy",
    duration: "19.5 hours",
    topics: ["HTML", "CSS", "JavaScript", "Full-Stack concepts"]
  },
  {
    title: "JavaScript: 10 Projects in 10 Days — Beginner-Friendly",
    issuer: "Udemy",
    duration: "6 hours",
    topics: ["Vanilla JavaScript", "DOM Projects", "Event Listeners"]
  },
  {
    title: "UI/UX Design With Figma: 5+ Real World Projects",
    issuer: "Udemy",
    duration: "14.5 hours",
    topics: ["Figma", "UI Design", "UX Research", "Prototyping"]
  },
  {
    title: "200 Days of GenAI Mastery: Elevate Your Work and Life with AI",
    issuer: "Udemy",
    duration: "57.5 hours",
    topics: ["Generative AI", "AI-Assisted Workflows", "Productivity"]
  },
  {
    title: "Communication Skills for Agile Software Developers",
    issuer: "Udemy",
    duration: "1 hour",
    topics: ["Agile communication", "Team Collaboration"]
  }
];

export const SKILLS: Skill[] = [
  // Front-End Core
  { name: "HTML5 & CSS3", level: 95, category: "frontend", details: "Responsive layouts, Flexbox, CSS Grid, custom fluid keyframes" },
  { name: "JavaScript (ES6+)", level: 90, category: "frontend", details: "DOM manipulation, event handling, async/await, fetch API, closures" },
  { name: "React & TypeScript", level: 85, category: "frontend", details: "Hooks, custom state orchestration, modular architectures, static types" },
  { name: "Tailwind CSS", level: 95, category: "frontend", details: "Utility-first design, mobile-first responsive code, customized themes" },
  { name: "Responsive Layouts", level: 95, category: "frontend", details: "Adaptive viewport breakpoints, fluid percentages, flexible units" },
  
  // AI and Productivity
  { name: "AI platforms (ChatGPT, Gemini, DeepSeek)", level: 95, category: "tools", details: "Prompt engineering, pair programming, debugging, AI-assisted development workflows" },
  { name: "Figma UI/UX Design", level: 80, category: "tools", details: "Prototyping, assets wireframing, layout hierarchy, modern component libraries" },
  { name: "Git & GitHub", level: 85, category: "tools", details: "Branches, conflict resolution, repository management, version control" },
  { name: "Google Workspace & Office 365", level: 90, category: "tools", details: "Docs, custom sheets, workspace macros, productivity integrations" },

  // Personal Traits
  { name: "Agile Communication", level: 90, category: "other", details: "Team collaboration, cross-functional syncing, feedback adaptation" },
  { name: "Performance Optimization", level: 85, category: "other", details: "Lazy loading, code minification, bundle optimization, lightweight DOM tree management" },
  { name: "Cross-Browser Compatibility", level: 90, category: "other", details: "Polyfills, flexbox fallbacks, media-query hacks, Safari compatibility testing" }
];

export const STATIC_PROJECTS: Project[] = [
  {
    id: "portfolio",
    name: "Personal Portfolio Website",
    description: "A fully responsive personal portfolio designed from scratch to showcase key front-end skills, projects, certifications, and responsive UI structures.",
    html_url: "https://github.com/ZombieP99/ZombieP99.github.io",
    homepage: "https://ZombieP99.github.io",
    topics: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Responsive Design", "Portfolio"],
    language: "HTML",
    isFeatured: true
  },
  {
    id: "todo-app",
    name: "Live Interactive To-Do Tracker",
    description: "A responsive agenda tracker with item categorization, drag animations, and complete localStorage sync. Featured prominently in the Vanilla JS Mini-Projects bundle.",
    html_url: "https://github.com/ZombieP99/js-todo-app",
    topics: ["JavaScript", "DOM API", "localStorage", "Event Listeners", "Task Management"],
    language: "JavaScript",
    isFeatured: true
  },
  {
    id: "quiz-app",
    name: "Interactive Knowledge Quiz Widget",
    description: "A beautiful interactive quiz widget featuring progress indicators, visual score tallying, score feedback, and dynamic question loading.",
    html_url: "https://github.com/ZombieP99/js-quiz-app",
    topics: ["JavaScript", "Dynamic DOM", "JSON parsing", "Interactive UI"],
    language: "JavaScript",
    isFeatured: true
  },
  {
    id: "css-grid-visualizer",
    name: "Interactive Flexbox & Grid Playground",
    description: "A fully interactive web tool designed to help developers visualize CSS Grid and Flexbox structures in real time by clicking control buttons recursively.",
    html_url: "https://github.com/ZombieP99/grid-visualizer",
    topics: ["Vanilla CSS", "CSS Grid", "Flexbox", "Development Tools"],
    language: "CSS",
    isFeatured: true
  },
  {
    id: "weather-ui",
    name: "Weather Forecast Dashboard",
    description: "Clean minimalist weather dashboard showcasing location queries, dynamic background conditions, and parsed daily wind/humidity metrics.",
    html_url: "https://github.com/ZombieP99/weather-ui",
    topics: ["API Integration", "JSON", "JavaScript", "Async Fetch", "Responsive UI"],
    language: "JavaScript",
    isFeatured: false
  },
  {
    id: "calc-app",
    name: "Glassmorphism Smart Calculator",
    description: "A clean math utility implementing floating-point arithmetic precision, keyboard listening actions, backspace undo states, and responsive glassmorphic borders.",
    html_url: "https://github.com/ZombieP99/js-calculator",
    topics: ["JavaScript", "Mathematics", "DOM API", "Responsive Layout"],
    language: "JavaScript",
    isFeatured: false
  }
];
