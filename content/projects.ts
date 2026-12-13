import { profile } from "./profile";

type Source = { label: string; path: string };

export type Project = {
  slug: string;
  name: string;
  repository: string;
  branch: string;
  privateRepository?: boolean;
  category: string;
  stack: string[];
  summary: string;
  sections: { title: string; body: string; sources: Source[] }[];
};

export const projects: Project[] = [
  {
    slug: "sentosa-pos",
    name: "Sentosa POS",
    repository: "sentosa-POS-APP",
    branch: "master",
    category: "Retail systems",
    stack: ["Go", "Fiber", "React", "PostgreSQL"],
    summary: "A multi-branch point of sale that connects checkout, stock movements, and reporting.",
    sections: [
      {
        title: "A shared catalog, stock by branch",
        body: "Cashiers work in a branch context. The PostgreSQL schema separates the business catalog from per-branch inventory and uses a separate table to assign users to branches. The API registers routes for checkout, sales history, inventory, and reporting, with role and branch checks applied to the relevant groups.",
        sources: [
          { label: "Initial schema", path: "backend/migrations/001_initial_schema.sql" },
          { label: "API entry point", path: "backend/cmd/server/main.go" },
        ],
      },
      {
        title: "Retrying checkout",
        body: "The checkout API requires an idempotency key. If it finds a stored response for that key and business, it returns the original status and body. That gives the cashier interface a way to retry a request when it loses the response.",
        sources: [{ label: "Checkout handler", path: "backend/internal/handlers/pos/checkout.go" }],
      },
      {
        title: "Two runtimes, one distribution option",
        body: "The React and TypeScript frontend builds with Vite. A Go binary can embed those build artifacts and serve them through Fiber alongside the API. PostgreSQL sits outside the binary, and a separate Go command applies the SQL migrations.",
        sources: [
          { label: "Frontend manifest", path: "frontend/package.json" },
          { label: "Embedded frontend", path: "backend/cmd/server/main.go" },
          { label: "Setup and migrations", path: "README.md" },
        ],
      },
    ],
  },
  {
    slug: "cbt-webapp",
    name: "CBT Web App",
    repository: "cbt-webapp",
    branch: "main",
    category: "Education software",
    stack: ["Go", "Chi", "Next.js", "PostgreSQL"],
    summary: "A computer-based testing platform for Indonesian schools, from question banks to student results.",
    sections: [
      {
        title: "The exam workflow",
        body: "Staff organize questions into banks, schedule exams, and grade essays. Students can save and resume an attempt before submitting. The system stores versioned answers and checks the deadline after obtaining a database lock, so a request that waits for the lock is still subject to the deadline.",
        sources: [
          { label: "Implementation notes", path: "docs/progress.md" },
          { label: "Workflow verification", path: "docs/testing.md" },
        ],
      },
      {
        title: "Local and hosted environments",
        body: "A Go API using Chi and pgx sits behind a Next.js frontend. Docker Compose runs the API and web containers against external PostgreSQL. The Vercel configuration routes both services through one origin. A separate command applies production migrations before traffic reaches the API.",
        sources: [
          { label: "Compose configuration", path: "docker-compose.yml" },
          { label: "Vercel configuration", path: "vercel.json" },
          { label: "Deployment guide", path: "docs/deployment-vercel.md" },
        ],
      },
      {
        title: "Testing the edges of a timed attempt",
        body: "The repository documents PostgreSQL tests for concurrent starts and submissions, stale saves, and deadlines that pass during a lock wait. Browser tests exercise the student attempt and teacher grading flows.",
        sources: [{ label: "Test and load runbook", path: "docs/testing.md" }],
      },
    ],
  },
  {
    slug: "devhub",
    name: "DevHub",
    repository: "DevHub",
    branch: "main",
    category: "Developer tooling",
    stack: ["Rust", "Axum", "Next.js", "PostgreSQL"],
    summary: "A personal developer workspace for GitHub activity, Vercel deployments, snippets, and project notes.",
    sections: [
      {
        title: "Project context in one place",
        body: "DevHub imports repositories after GitHub sign-in. It can match Vercel deployments by repository, and lets users map unmatched imports in project settings. Notes and snippets live alongside provider activity in the workspace.",
        sources: [
          { label: "Workspace setup", path: "README.md" },
          { label: "API contract", path: "openapi.yaml" },
        ],
      },
      {
        title: "Provider work belongs in the API",
        body: "The Next.js frontend sends same-origin requests to a Rust and Axum API via rewrites. The API handles OAuth, provider synchronization, and PostgreSQL access through SQLx. The repository supports a local Tokio server and a Vercel function entry point.",
        sources: [
          { label: "Rust manifest", path: "Cargo.toml" },
          { label: "Vercel entry point", path: "api/index.rs" },
        ],
      },
      {
        title: "Synchronization that can resume",
        body: "The operations guide describes database leases that prevent overlapping sync jobs for the same account and provider. GitHub activity is collected in batches, and provider failures preserve previously cached data. The sync covers recent activity.",
        sources: [
          { label: "Sync behavior", path: "docs/OPERATIONS.md" },
          { label: "Scheduled sync", path: "vercel.json" },
        ],
      },
    ],
  },
  {
    slug: "gemini-os",
    name: "Gemini OS",
    repository: "Gemini-OS",
    branch: "main",
    privateRepository: true,
    category: "Web experiment",
    stack: ["React", "TypeScript", "Vite", "Gemini API"],
    summary: "A browser desktop prototype that streams Gemini-generated app content into a multi-window shell.",
    sections: [
      {
        title: "A desktop shell for generated content",
        body: "React tracks window instances and their stacking order. The shell handles the taskbar, focus, and window controls, while the Gemini service streams content into a window. The prototype explores what happens when the content can change while the interaction model stays familiar.",
        sources: [
          { label: "Desktop state", path: "App.tsx" },
          { label: "Streaming service", path: "services/geminiService.ts" },
        ],
      },
      {
        title: "Browser-local state",
        body: "The file-system service uses localStorage for its virtual files and folders. The shell also persists wallpaper and icon positions. The prototype runs locally.",
        sources: [
          { label: "Virtual file system", path: "services/fileSystemService.ts" },
          { label: "Build configuration", path: "vite.config.ts" },
        ],
      },
    ],
  },
];

export const posProgression = [
  { name: "Kasir-POS-app", year: "2025", detail: "Laravel and Inertia routes for cashier operations, products, transactions, and members." },
  { name: "POS-Koperasi", year: "2025", detail: "Laravel cooperative workflows for administrators, cashiers, and warehouse staff." },
  { name: "POS-UKK", year: "2026", detail: "Separate school accounts and a React interface connected to Laravel through Inertia." },
  { name: "sentosa-POS-APP", year: "2026", detail: "Go and PostgreSQL with explicit branch assignments and per-branch stock." },
];

export function repositoryUrl(project: Project) {
  return `${profile.github}/${project.repository}`;
}
