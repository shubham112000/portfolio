export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const profile = {
  name: "Subham Agarwal",
  role: "Software Engineer / Builder",
  tagline:
    "I design and ship full-stack web apps — from idea and architecture through to a deployed URL.",
  about:
    "I'm a software engineer who enjoys turning fuzzy ideas into working, deployed products. I work across the stack: React and TypeScript on the front end, Node and PostgreSQL on the back end. This portfolio is itself a project — built with React, Vite, and Tailwind.",
  email: "you@example.com",
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ] satisfies SocialLink[],
};

export const projects: Project[] = [
  {
    id: "task-manager",
    title: "Task Manager",
    description:
      "A full-stack personal task manager with accounts, task CRUD, status filtering, and a REST API. React + TypeScript front end, Node/Express + PostgreSQL back end with JWT auth.",
    tags: ["React", "TypeScript", "Node", "Express", "PostgreSQL", "JWT"],
    repoUrl: "https://github.com/",
  },
  {
    id: "portfolio",
    title: "Developer Portfolio",
    description:
      "This site — a fast, responsive single-page portfolio built with React, Vite, and Tailwind CSS, deployed as a static site.",
    tags: ["React", "Vite", "Tailwind", "TypeScript"],
    repoUrl: "https://github.com/",
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    description:
      "A data-visualization dashboard with charts, key metrics, and interactive filtering built from a sample data source.",
    tags: ["React", "Charts", "Data Viz", "Tailwind"],
    repoUrl: "https://github.com/",
  },
];
