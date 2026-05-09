// src/data/portfolio.ts
// All your personal content lives here.
// To update your portfolio, you only ever edit THIS file.

export const personal = {
  name: "Your Name",                           // ← change this
  title: "Full-Stack Developer",
  tagline: "Building AI-powered web apps. Available for freelance.",
  email: "your@email.com",                     // ← change this
  github: "https://github.com/yourusername",   // ← change this
  linkedin: "https://linkedin.com/in/yourname",// ← change this
  location: "Your City, Country",
}

// The type annotation ensures every project has the same shape.
// If you forget a field, TypeScript shows an error immediately.
export type Project = {
  id: string
  title: string
  description: string
  tags: string[]
  liveUrl?: string    // The ? means optional — not all projects are deployed yet
  githubUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: "todo-app",
    title: "Todo App",
    description: "Task manager with filtering, localStorage persistence, and clean TypeScript architecture.",
    tags: ["React", "TypeScript", "localStorage"],
    liveUrl: "https://todo-app-yourname.vercel.app", // ← your real URL from Project 1
    githubUrl: "https://github.com/yourusername/todo-app",
    featured: true,
  },
  // We'll add more projects here as we build them throughout the course
]

export type Skill = {
  name: string
  category: "frontend" | "backend" | "tools"
  level: "learning" | "comfortable" | "strong"
}

export const skills: Skill[] = [
  { name: "React",       category: "frontend", level: "strong" },
  { name: "TypeScript",  category: "frontend", level: "comfortable" },
  { name: "Next.js",     category: "frontend", level: "comfortable" },
  { name: "CSS",         category: "frontend", level: "strong" },
  { name: "Node.js",     category: "backend",  level: "comfortable" },
  { name: "MongoDB",     category: "backend",  level: "learning" },
  { name: "OpenAI API",  category: "backend",  level: "learning" },
  { name: "Git",         category: "tools",    level: "strong" },
  { name: "Vercel",      category: "tools",    level: "comfortable" },
]