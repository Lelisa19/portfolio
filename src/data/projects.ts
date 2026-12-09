export type ProjectStatus = "Finished" | "In Progress";

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  /** Optional path or URL to a project screenshot (e.g. "/screenshots/app.png") */
  screenshot?: string;
  technologies: string[];
  githubUrl: string;
  /** Optional live deployment URL; Live Demo button is hidden when omitted/empty */
  liveUrl?: string;
  status: ProjectStatus;
  isPublic?: boolean;
}

export const projects: Project[] = [
  {
    id: "job-progress-tracker",
    title: "Job Progress Tracker",
    description:
      "A centralized web application for managing workers, tasks, QR-based attendance, and payments, helping employers track job progress while giving workers clear visibility into tasks and earnings.",
    category: "Full-Stack",
    screenshot: "",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB"],
    githubUrl: "https://github.com/Lelisa19/job-progress-tracker",
    liveUrl: "",
    status: "Finished",
    isPublic: true,
  },
  {
    id: "organization-member-management",
    title: "Organization Member Management System",
    description:
      "A multi-organization management platform supporting role-based access, member onboarding, custom attributes, event tracking, subscription payments, and ID/OTP verification.",
    category: "Full-Stack",
    screenshot: "",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "MongoDB",
    ],
    githubUrl: "https://github.com/Lelisa19/organization-member-management",
    liveUrl: "",
    status: "Finished",
    isPublic: true,
  },
  {
    id: "secured-note-and-task-management-system",
    title: "Secure Note and Task Management System",
    description:
      "A secure SaaS platform (SecureFlow) for managing encrypted personal notes, tasks, and reminders alongside collaborative workspaces, project sharing, and platform administration.",
    category: "SaaS",
    screenshot: "",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "MySQL",
    ],
    githubUrl:
      "https://github.com/Lelisa19/secured-note-and-task-management-system",
    liveUrl: "",
    status: "Finished",
    isPublic: true,
  },
  {
    id: "workconnect-platform",
    title: "WorkConnect Platform",
    description:
      "A universal job and skill platform connecting skilled and non-skilled workers with employers.",
    category: "Full-Stack",
    screenshot: "",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com/Lelisa19/workconnect",
    liveUrl: "",
    status: "Finished",
    isPublic: true,
  },
  {
    id: "ai-powered-education-platform",
    title: "AI-Powered Education Platform",
    description:
      "A multi-tenant educational management and learning platform for schools to manage students, teachers, courses, enrollments, payments, live classes, assessments, and AI-assisted learning.",
    category: "AI & EdTech",
    screenshot: "",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
    ],
    githubUrl: "https://github.com/Lelisa19/AI_Powered_Education_Platform",
    liveUrl: "",
    status: "In Progress",
    isPublic: true,
  },
  {
    id: "online-fashion-delivery",
    title: "Online Fashion Delivery",
    description:
      "An e-commerce storefront application featuring category browsing, flash sales, new arrivals, and a persistent client-side shopping cart with dynamic order calculations.",
    category: "E-Commerce",
    screenshot: "",
    technologies: ["React", "React Router", "Vite", "JavaScript", "CSS"],
    githubUrl: "https://github.com/Lelisa19/Online-Fashion-Delivery",
    liveUrl: "",
    status: "Finished",
    isPublic: true,
  },
];
