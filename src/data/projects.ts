/**
 * Single source of truth for all project content.
 *
 * NOTE: `problem`, `solution`, `architecture` and `challenges` are neutral,
 * non-numeric drafts derived from each project's name and category. Replace them
 * with the real details, links and images. Empty `liveUrl`, `githubUrl` and
 * `image` values are handled gracefully by the UI (buttons are hidden and a
 * generated visual is shown). No results or metrics are claimed.
 */
export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  /** Hue (0–360) used for the generated visual and background shift. */
  hue: number;
  problem: string;
  solution: string;
  architecture: ArchitectureNode[];
  challenges: string[];
  result: string;
}

const RESULT_PENDING =
  "Outcome details will be published here once they can be stated accurately.";

export const projects: Project[] = [
  {
    id: "digitalbot",
    index: "01",
    title: "DigitalBot.ai",
    category: "AI / SaaS",
    description:
      "An AI assistant platform that pairs a conversational agent with a web product around it.",
    technologies: ["Next.js", "TypeScript", "Node.js", "AI"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    hue: 92,
    problem:
      "Conversational AI is only useful when it is wrapped in a product people can operate: authentication, history and predictable behaviour.",
    solution:
      "A web application that puts an AI agent behind a clean interface and a typed API layer, with persistence for conversations.",
    architecture: [
      { id: "client", label: "CLIENT", detail: "The browser interface where conversations happen." },
      { id: "next", label: "NEXT.JS", detail: "Renders the UI and hosts server-side routes." },
      { id: "api", label: "API", detail: "Typed endpoints that validate requests and orchestrate work." },
      { id: "agent", label: "AI AGENT", detail: "Handles reasoning and tool use for each request." },
      { id: "db", label: "DATABASE", detail: "Stores users and conversation history." },
    ],
    challenges: [
      "Keeping responses streaming smoothly in the interface.",
      "Structuring agent behaviour so it stays predictable.",
      "Separating UI concerns from agent orchestration.",
    ],
    result: RESULT_PENDING,
  },
  {
    id: "medscan",
    index: "02",
    title: "MedScan",
    category: "Healthcare / AI",
    description:
      "A web app that identifies a medicine from a photo and explains it in English or Hinglish.",
    technologies: ["React", "Supabase", "Gemini", "Tailwind"],
    image: "",
    liveUrl: "https://medscanin.netlify.app",
    githubUrl: "https://github.com/Ansh191124/MedScan",
    featured: true,
    hue: 178,
    problem:
      "Medicine labels and leaflets are hard to read, and the important warnings are easy to miss.",
    solution:
      "Point the camera at a medicine to see its uses, dosage, timing, side effects, warnings and interactions in plain language.",
    architecture: [
      { id: "scan", label: "SCAN", detail: "The camera or an upload provides a photo of the label." },
      { id: "name", label: "GEMINI", detail: "Reads the medicine name from the image." },
      { id: "db", label: "SUPABASE", detail: "Looks the name up and returns stored details." },
      { id: "ai", label: "AI FALLBACK", detail: "Analyses the full image when there is no match, then caches the result." },
    ],
    challenges: [
      "Getting consistent, structured answers from a vision model.",
      "Reusing stored results so repeat scans need less AI work.",
      "Presenting medical information in simple language.",
    ],
    result: RESULT_PENDING,
  },
  {
    id: "amard-twin",
    index: "03",
    title: "AMARD Twin",
    category: "Digital Twin / Team project",
    description:
      "A railway digital twin that simulates trains, signals, platforms and rerouting in real time.",
    technologies: ["React", "TypeScript", "Node.js", "Neo4j", "MongoDB"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    hue: 210,
    problem:
      "Delays, weather and platform conflicts affect each other, which makes a railway network hard to reason about.",
    solution:
      "A simulation engine moves trains across a graph of stations and tracks, and streams every change to a live dashboard.",
    architecture: [
      { id: "graph", label: "NEO4J", detail: "Stores stations and tracks as a graph." },
      { id: "engine", label: "SIMULATION", detail: "Updates movement, signals and safety distances on every tick." },
      { id: "agents", label: "AGENTS", detail: "Handle platforms and trigger rerouting when delays grow." },
      { id: "view", label: "DASHBOARD", detail: "A React interface updated live over Socket.IO." },
    ],
    challenges: [
      "Keeping the simulation and the dashboard in step.",
      "Enforcing safe distances while trains are being rerouted.",
    ],
    result: RESULT_PENDING,
  },
  {
    id: "logistics-erp",
    index: "04",
    title: "Logistics ERP",
    category: "Backend / Enterprise",
    description:
      "An ERP-style system for coordinating logistics operations across records, workflows and users.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    hue: 32,
    problem:
      "Logistics work spans many records and roles, and spreadsheets do not scale to shared, auditable workflows.",
    solution:
      "A role-aware application with a relational data model and an API that keeps workflows consistent.",
    architecture: [
      { id: "client", label: "CLIENT", detail: "Role-specific interfaces for operators and managers." },
      { id: "api", label: "REST API", detail: "Business rules and validation live here." },
      { id: "db", label: "POSTGRESQL", detail: "Relational storage for operational records." },
    ],
    challenges: [
      "Modelling relational data cleanly.",
      "Designing permissions for different roles.",
    ],
    result: RESULT_PENDING,
  },
  {
    id: "dark-pattern-auditor",
    index: "05",
    title: "AI Dark Pattern Auditor",
    category: "AI / Ethics",
    description:
      "An AI-assisted auditor that inspects interfaces for manipulative design patterns.",
    technologies: ["Python", "AI", "Next.js", "TypeScript"],
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: true,
    hue: 330,
    problem:
      "Manipulative interface patterns are subtle, and manual review of them does not scale.",
    solution:
      "A tool that analyses pages with an AI model and reports suspected dark patterns with explanations.",
    architecture: [
      { id: "input", label: "PAGE INPUT", detail: "A page or interface is submitted for review." },
      { id: "analysis", label: "AI ANALYSIS", detail: "A model inspects content and layout for patterns." },
      { id: "report", label: "REPORT", detail: "Findings are presented with reasoning." },
    ],
    challenges: [
      "Explaining findings, not just flagging them.",
      "Avoiding over-confident classification.",
    ],
    result: RESULT_PENDING,
  },
  {
    id: "campusguard",
    index: "06",
    title: "CampusGuard",
    category: "Security / Full-Stack",
    description:
      "An access-control system that shows who is inside a campus right now, using secure QR entry and exit.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "React Native"],
    image: "",
    liveUrl: "https://entrope.vercel.app",
    githubUrl: "https://github.com/Ansh191124/CampusGuard",
    featured: true,
    hue: 142,
    problem:
      "A static student QR code can be photographed, shared and replayed, so it proves very little at a gate.",
    solution:
      "Entry uses short-lived, single-use QR sessions scanned at the gate. The server checks every scan and is the only source of truth.",
    architecture: [
      { id: "student", label: "STUDENT", detail: "Generates a short-lived entry QR on their phone." },
      { id: "gate", label: "GATE DEVICE", detail: "A registered device scans the code." },
      { id: "api", label: "API", detail: "Verifies the signature, session and student in one transaction." },
      { id: "db", label: "POSTGRESQL", detail: "Stores presence, events and the audit log." },
    ],
    challenges: [
      "Stopping replayed and shared codes.",
      "Handling simultaneous scans without corrupting presence.",
      "Updating every open dashboard in real time.",
    ],
    result: RESULT_PENDING,
  },
];

export const getProject = (id: string): Project | undefined =>
  projects.find((p) => p.id === id);
