export type ProjectStatus = "shipped" | "in-progress" | "concept";

export interface Project {
  slug: string;
  name: string;
  year: string;
  status: ProjectStatus;
  summary: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "ambientops-fnol-copilot",
    name: "AmbientOps: FNOL Copilot",
    year: "2026",
    status: "shipped",
    summary:
      "Human-in-the-loop copilot for insurance first-notice-of-loss calls. It turns a live transcript into a grounded claim recommendation.",
    highlights: [
      "Policy lookup and weather-evidence checks through replaceable server-side adapters",
      "Deterministic rules run before any model output is shown",
      "No payout, CRM update, or email runs without an explicit human decision",
      "Transcripts accepted in English, French, and Moroccan Arabic",
    ],
    stack: ["Next.js", "TypeScript", "OpenAI Agents SDK", "CopilotKit", "Zod", "Vitest"],
    repo: "https://github.com/ferd-aboubakr/Inssurance-FNOL-v3-",
    featured: true,
  },
  {
    slug: "myagriflow",
    name: "myAgriFlow: FieldNode Agent Loop",
    year: "2026",
    status: "shipped",
    summary:
      "Mistral Workflows worker that runs an agent loop for field operations: a router step, then a validator step in a bounded retry loop that escalates to a human.",
    highlights: [
      "Bounded loop (default two passes) with escalation instead of unbounded retries",
      "Every run written to a Notion run log and pushed to a dashboard API",
      "Local tests with all side effects mocked",
      "Container image built through a managed deployment",
    ],
    stack: ["Python", "Mistral Workflows", "Docker", "Notion API"],
    repo: "https://github.com/ferd-aboubakr/myAgriFlow",
    featured: true,
  },
  {
    slug: "fieldnode-irrigation",
    name: "FieldNode: Irrigation Monitoring",
    year: "2026",
    status: "shipped",
    summary:
      "Mobile-first dashboard for monitoring farm irrigation pumps in Morocco's Oriental region. It reads a static JSON feed and falls back to an embedded synthetic dataset.",
    highlights: [
      "Map view with OpenStreetMap and satellite layers, with status-coded pump markers",
      "Charts and alerts from the readings feed",
      "Works without a backend, and keeps working when the feed is unreachable",
      "All readings in the demo are synthetic and labelled as such",
    ],
    stack: ["React", "Vite", "TypeScript", "Leaflet", "Recharts", "Express", "Cloudflare Workers"],
    repo: "https://github.com/ferd-aboubakr/DashboardApp",
    featured: true,
  },
  {
    slug: "kif-kif",
    name: "Kif-Kif",
    year: "2025",
    status: "shipped",
    summary:
      "Enterprise circular-economy architecture with a Laravel backend, Alpine.js interactions, and a Tailwind CSS interface.",
    highlights: ["Server-rendered Laravel backend with lightweight Alpine.js interactions"],
    stack: ["Laravel", "Alpine.js", "Tailwind CSS"],
    featured: true,
  },
  {
    slug: "sprint-2-lms-api",
    name: "LMS Catalog API",
    year: "2026",
    status: "shipped",
    summary:
      "Read-only course catalog REST API for a learning management system, built as the Phase 1 backend of a three-phase project.",
    highlights: [
      "Category, Course, Module, and Resource models with unique ordering rules",
      "Validation middleware, a health route, and OpenAPI documentation",
      "Seed script with published, draft, and archived sample courses",
      "Automated test suite with an in-memory MongoDB",
    ],
    stack: ["Node.js", "Express 5", "MongoDB", "Mongoose", "Swagger UI", "Docker Compose"],
    repo: "https://github.com/ferd-aboubakr/Sprint-2---Youcode",
    featured: false,
  },
  {
    slug: "easycoloc",
    name: "EasyColoc",
    year: "2026",
    status: "shipped",
    summary:
      "Shared-housing expense platform. It calculates who owes whom, controls access by role, and invites members with secure tokens.",
    highlights: [
      "Automatic debt calculation between roommates",
      "Role-based access control with spatie/laravel-permission",
      "Secure token-based invitations and a member reputation system",
    ],
    stack: ["PHP", "Laravel", "Eloquent ORM", "MySQL", "Tailwind CSS"],
    repo: "https://github.com/ferd-aboubakr/Plateforme-Web-de-Gestion-de-Colocation-EasyColoc",
    featured: false,
  },
  {
    slug: "digiglow",
    name: "DigiGlow",
    year: "2026",
    status: "shipped",
    summary:
      "Modular frontend work built with Next.js, React, and TypeScript, including category filtering and company search, built with AI-assisted workflows.",
    highlights: ["Dynamic category filtering and search", "Design updates applied from client feedback"],
    stack: ["Next.js", "React", "TypeScript"],
    featured: false,
  },
  {
    slug: "oasis-tech",
    name: "Oasis-Tech",
    year: "Concept",
    status: "concept",
    summary:
      "AgriTech concept for autonomous soil monitoring: embedded sensing, connected microcontrollers, and cloud telemetry. Prototype phase.",
    highlights: [
      "Sensor nodes on STM32 and ESP32 boards",
      "LoRaWAN uplink to a cloud telemetry service",
      "Analytics on the cloud side, planned for future prototyping",
    ],
    stack: ["STM32", "ESP32", "LoRaWAN", "Cloud telemetry"],
    featured: false,
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  { title: "AI & agent workflows", items: ["LLM APIs", "OpenAI Agents SDK", "MCP", "OpenRouter", "Evaluation test sets", "Human-in-the-loop design"] },
  { title: "Back-end & APIs", items: ["Node.js", "Express", "NestJS", "PHP", "Laravel", "REST", "JWT", "Python"] },
  { title: "Front-end", items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Vite"] },
  { title: "Data, DevOps & embedded", items: ["MongoDB", "MySQL", "Docker", "GitHub Actions", "Vercel", "STM32", "ESP32"] },
];

export const credentials: string[] = [
  "ServiceNow Certified System Administrator (CSA), 04/2026",
  "ServiceNow Certified Implementation Specialist, Data Foundations (in progress)",
  "LFC108 Cybersecurity Essentials, Linux Foundation",
  "Cybersecurity track, Applied Computer Science Program (ACSP), UM6P",
];

export const leadership: string[] = [
  "Vice President, BDE",
  "President, USEC Cybersecurity Club, YouCode Nador",
];
