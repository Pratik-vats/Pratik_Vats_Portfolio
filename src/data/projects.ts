export interface ProjectPreviewRow {
  label: string;
  value: string;
  status?: "ok" | "accent" | "muted";
}

export interface Project {
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: "Java & Spring Boot" | "MERN / Real-Time" | "Full-Stack";
  github: string;
  live?: boolean;
  liveUrl?: string;
  image?: string;
  featured: boolean;
  accent: string;
  previewHeader: string;
  previewTag: string;
  previewRows: ProjectPreviewRow[];
}

export const projects: Project[] = [
  {
    number: "01",
    title: "IssuePilot",
    subtitle: "Team Issue Tracking & SLA Management API",
    description:
      "A RESTful issue-tracking platform supporting project management, ticket assignment, filtering, status workflows, and configurable SLA deadlines.",
    highlights: [
      "Developed a RESTful issue-tracking platform supporting project management, ticket assignment, filtering, status workflows, and configurable SLA deadlines",
      "Implemented JWT-based authentication and role-based, project-level authorization using Spring Security to secure resources based on user roles and project membership",
      "Engineered issue audit history, status transition validation, and optimistic locking to maintain change traceability and prevent conflicting concurrent updates",
    ],
    tech: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Spring Data JPA",
      "PostgreSQL",
    ],
    category: "Java & Spring Boot",
    github: "https://github.com/Pratik-vats/IssuePilot",
    featured: true,
    accent: "#c9a96e",
    previewHeader: "GET /api/v1/projects/core/issues",
    previewTag: "RBAC · Optimistic Locking",
    previewRows: [
      { label: "Auth layer", value: "JWT + Spring Security", status: "ok" },
      { label: "Concurrency", value: "@Version optimistic lock", status: "accent" },
      { label: "Workflow", value: "Validated status transitions", status: "muted" },
      { label: "SLA tracking", value: "Configurable deadlines + audit", status: "muted" },
    ],
  },
  {
    number: "02",
    title: "SpillTheTea",
    subtitle: "Real-Time Anonymous Chat Application",
    description:
      "An anonymous real-time chat application supporting global and user-created public/private rooms, invite links, and live participant tracking.",
    highlights: [
      "Developed an anonymous real-time chat application supporting global and user-created public/private rooms, invite links, and live participant tracking",
      "Implemented bidirectional WebSocket communication using Socket.IO with MongoDB-backed message persistence and retrieval of up to 1,000 recent messages",
      "Built abuse-prevention mechanisms using per-IP connection limits, sliding-window rate limiting, and message payload validation, with automatic reconnection and database failure fallback",
    ],
    tech: ["React", "Node.js", "Express.js", "Socket.IO", "MongoDB"],
    category: "MERN / Real-Time",
    github: "https://github.com/Pratik-vats/SpillTheTea",
    live: true,
    liveUrl: "https://spill-the-tea-green.vercel.app/",
    image: "/images/projects/spillthetea.webp",
    featured: true,
    accent: "#c9a96e",
    previewHeader: "wss://spillthetea · Socket.IO",
    previewTag: "Live · MongoDB",
    previewRows: [
      { label: "Rooms", value: "Global, public & private invites", status: "ok" },
      { label: "Persistence", value: "Up to 1,000 recent messages", status: "accent" },
      { label: "Rate limit", value: "Per-IP cap + sliding window", status: "muted" },
      { label: "Resilience", value: "Auto-reconnect + DB fallback", status: "muted" },
    ],
  },
  {
    number: "03",
    title: "CivSim",
    subtitle: "Multi-Generational Civilization Simulator",
    description:
      "A deterministic civilization simulator modeling multi-generational demographics, dynasties, resource economies, warfare, and evolving world events.",
    highlights: [
      "Developed a deterministic civilization simulator modeling multi-generational demographics, dynasties, resource economies, warfare, and evolving world events",
      "Designed a single-writer simulation engine using a dedicated worker thread to serialize world updates and publish immutable state snapshots for concurrent reads",
      "Built Spring Boot REST APIs and Server-Sent Events (SSE) for simulation control and real-time updates, integrated with an interactive React/TypeScript world map",
    ],
    tech: ["Java 21", "Spring Boot", "React", "TypeScript"],
    category: "Java & Spring Boot",
    github: "https://github.com/Pratik-vats/CivSim",
    live: true,
    liveUrl: "https://civ-sim.vercel.app/",
    image: "/images/projects/civsim.webp",
    featured: true,
    accent: "#c9a96e",
    previewHeader: "stream://civsim/events · SSE",
    previewTag: "Single-Writer Engine",
    previewRows: [
      { label: "Execution", value: "Dedicated single-writer thread", status: "ok" },
      { label: "Reads", value: "Immutable world snapshots", status: "accent" },
      { label: "Transport", value: "Spring Boot REST + SSE stream", status: "muted" },
      { label: "Frontend", value: "React/TypeScript world map", status: "muted" },
    ],
  },
  {
    number: "04",
    title: "Huffman-Based File Compressor",
    subtitle: "Full-Stack Binary Compression Tool",
    description:
      "A full-stack file compression application implementing the Huffman Coding algorithm with custom binary encoding.",
    highlights: [
      "Engineered full-stack compression app implementing Huffman Coding algorithm with custom binary encoding, reducing average file size by 35%",
      "Designed and built REST APIs to handle end-to-end compression/decompression workflows for files up to 10 MB",
      "Architected modular, reusable React components to present real-time compression statistics through a clean UI",
      "Integrated MongoDB for persistent metadata storage, enabling reliable tracking of compression history across 50+ files",
    ],
    tech: ["C++", "React", "Node.js", "MongoDB"],
    category: "Full-Stack",
    github:
      "https://github.com/Pratik-vats/DAA_4_2025_26/tree/main/daa_project",
    featured: false,
    accent: "#c9a96e",
    previewHeader: "POST /api/compress · Huffman",
    previewTag: "Binary Codec",
    previewRows: [
      { label: "Avg reduction", value: "35% smaller output", status: "ok" },
      { label: "Payload limit", value: "Up to 10 MB per file", status: "accent" },
      { label: "Algorithm", value: "C++ custom binary encoding", status: "muted" },
      { label: "History", value: "50+ files tracked in MongoDB", status: "muted" },
    ],
  },
  {
    number: "05",
    title: "CinemaHub",
    subtitle: "Movie Ticket Booking Platform",
    description:
      "A full-stack movie ticket booking platform with secure authentication and a role-based admin dashboard.",
    highlights: [
      "Built full-stack movie ticket booking platform with secure user authentication and role-based admin dashboard",
      "Developed real-time seat booking engine supporting 200+ concurrent seat holds, alongside a rewards feature to drive repeat engagement",
      "Integrated payment workflow for a complete, end-to-end ticket purchase experience",
      "Delivered a fully responsive UI with React and Tailwind CSS for a consistent experience across devices",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    category: "MERN / Real-Time",
    github: "https://github.com/Pratik-vats/CinemaHub",
    live: true,
    liveUrl: "https://cinema-hub-black.vercel.app/",
    image: "/images/projects/cinemahub.webp",
    featured: false,
    accent: "#c9a96e",
    previewHeader: "POST /api/bookings/hold · Seats",
    previewTag: "Live · MERN",
    previewRows: [
      { label: "Concurrency", value: "200+ concurrent seat holds", status: "ok" },
      { label: "Access", value: "User auth + admin dashboard", status: "accent" },
      { label: "Checkout", value: "End-to-end payment + rewards", status: "muted" },
      { label: "UI", value: "Responsive React + Tailwind", status: "muted" },
    ],
  },
  {
    number: "06",
    title: "CuMedConnect",
    subtitle: "Campus Medical & Healthcare Connect Platform",
    description:
      "A campus healthcare platform designed to connect Chandigarh University students and staff with medical support and appointment workflows.",
    highlights: [
      "Centralizes campus healthcare access, appointment scheduling, and patient-doctor coordination",
      "Built with a clean, accessible interface for quick navigation during urgent and routine care",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    category: "Full-Stack",
    github: "https://github.com/Pratik-vats/Cu-MedConnect",
    featured: false,
    accent: "#c9a96e",
    previewHeader: "CuMedConnect · Campus Portal",
    previewTag: "Healthcare Workflow",
    previewRows: [
      { label: "Audience", value: "CU students & medical staff", status: "ok" },
      { label: "Core flow", value: "Appointment scheduling", status: "accent" },
      { label: "Stack", value: "React · Node.js · MongoDB", status: "muted" },
    ],
  },
  {
    number: "07",
    title: "TalentSync",
    subtitle: "Recruitment Management System",
    description:
      "A full-stack recruitment management system built to streamline hiring pipelines, candidate tracking, and job listings.",
    highlights: [
      "Supports end-to-end hiring workflows including job postings, applicant tracking, and candidate status management",
      "Deployed live on Vercel for seamless access by recruiters and applicants",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    category: "Full-Stack",
    github: "https://github.com/Pratik-vats/TalentSync-Recruitment-System",
    live: true,
    liveUrl: "https://recruitment-management-system-delta.vercel.app/",
    image: "/images/projects/talentsync.webp",
    featured: false,
    accent: "#c9a96e",
    previewHeader: "TalentSync · Hiring Pipeline",
    previewTag: "Live · Vercel",
    previewRows: [
      { label: "Pipeline", value: "Job postings & status tracking", status: "ok" },
      { label: "Roles", value: "Recruiter & applicant views", status: "accent" },
      { label: "Deployment", value: "Hosted on Vercel", status: "muted" },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
