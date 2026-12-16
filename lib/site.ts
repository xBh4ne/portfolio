export const SITE_URL = "https://www.jasonbini.dev";
export const SITE_EMAIL = "jasonbini@tuta.io";
export const CV_PATH = "/jasonbini-cv.pdf";
export const GITHUB_URL = "https://github.com/xBh4ne";
export const LINKEDIN_URL = "https://www.linkedin.com/in/jasonbini/";

export const OG_IMAGES = {
  it: "/og/it.png",
  en: "/og/en.png",
} as const;

export const STACK_LABELS: Record<string, string> = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  typescript: "TypeScript",
  tailwind: "Tailwind CSS",
  react: "React",
  nextjs: "Next.js",
  astro: "Astro",
  nodejs: "Node.js",
  git: "Git",
  github: "GitHub",
  figma: "Figma",
  vscode: "VS Code",
};

export const STACK_GROUPS: Record<
  "frontend" | "backend" | "workflow",
  string[]
> = {
  frontend: [
    "html",
    "css",
    "javascript",
    "typescript",
    "tailwind",
    "react",
    "nextjs",
    "astro",
  ],
  backend: ["nodejs"],
  workflow: ["git", "github", "figma", "vscode"],
};

export const SOCIAL_LABELS: Record<string, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
};
