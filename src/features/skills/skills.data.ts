/** @format */

import {
  Code2,
  Database,
  GitBranch,
  Layers3,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Boxes,
} from "lucide-react";

export const skills = [
  {
    name: "React",
    category: "Core",
    icon: Code2,
    position: "left-[2%] top-[11%]",
    description:
      "A component-based library for building interactive user interfaces.",
  },
  {
    name: "Next.js",
    category: "Core",
    icon: Boxes,
    position: "left-[54%] top-[4%]",
    description:
      "A React framework for production web applications and full-stack experiences.",
  },
  {
    name: "TypeScript",
    category: "Core",
    icon: Terminal,
    position: "left-[27%] top-[2%]",
    description: "Typed JavaScript for safer, clearer application development.",
  },
  {
    name: "JavaScript",
    category: "Core",
    icon: Layers3,
    position: "right-[-1%] top-[43%]",
    description: "The language behind interactive behavior across the web.",
  },
  {
    name: "Tailwind CSS",
    category: "UI & Styling",
    icon: Palette,
    position: "right-[5%] top-[11%]",
    description:
      "Utility-first CSS for building consistent, responsive interfaces.",
  },
  {
    name: "Supabase",
    category: "Data & Backend",
    icon: Server,
    position: "right-[8%] bottom-[18%]",
    description: "Open-source backend tools for auth, data, and storage.",
  },
  {
    name: "PostgreSQL",
    category: "Data & Backend",
    icon: Database,
    position: "left-[27%] bottom-[2%]",
    description: "A relational database for structured, dependable application data.",
  },
  {
    name: "Git / GitHub",
    category: "Development",
    icon: GitBranch,
    position: "left-[1%] bottom-[11%]",
    description: "Version control and collaboration for shipping software.",
  },
  {
    name: "Vite",
    category: "Development",
    icon: Workflow,
    position: "left-[-1%] top-[43%]",
    description: "Fast development tooling and optimized production builds.",
  },
  {
    name: "AI-Assisted Software Development",
    category: "Development",
    icon: Sparkles,
    position: "left-[54%] bottom-[2%]",
    mobileWide: true,
    description:
      "AI-assisted workflows for exploring, building, and refining software.",
  },
];
