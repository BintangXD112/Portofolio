export const profile = {
  name: "Bintang Caesar",
  role: "Software Engineer",
  location: "Indonesia",
  handle: "BintangXD112",
  github: "https://github.com/BintangXD112",
  linkedin: "https://linkedin.com/in/BintangXD112",
  email: "bintang.caesar71@smk.belajar.id",
  tagline: "Building fast, reliable software from interfaces to infrastructure.",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Lab", href: "/lab" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const experience = [
  { year: "2026", role: "Software engineering", context: "Full-stack work" },
  { year: "2025", role: "Software Engineer Intern", context: "Diskominfo Jawa Barat" },
];

export const interests = [
  { name: "Backend & full-stack", description: "APIs, relational data models, and the workflows they support." },
  { name: "Systems & performance", description: "Low-level programming, concurrency, and measuring where time goes." },
  { name: "Cloud & infrastructure", description: "Deployments, database migrations, and how services recover from failure." },
  { name: "Developer tooling", description: "Command-line utilities and better ways to see what is happening across projects." },
];

export const about = [
  "My work with PHP and JavaScript started with applications that had concrete workflows to get right, such as checkout, stock, and user roles. Working across the interface and database made me pay closer attention to where access rules belong and what happens when a write fails.",
  "My work and interests now span TypeScript, C#, Go, and Rust. Recent projects gave me three different backend problems to work through: branch-level inventory in Sentosa POS, reliable answer saves in a timed exam, and keeping GitHub and Vercel activity in sync in DevHub.",
  "I want to go deeper into systems programming, infrastructure, and performance. The lab is where I work at a smaller scale, from BIOS boot sectors to command-line experiments.",
];
