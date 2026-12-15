export const profile = {
  name: "Rafiaah Rehana",
  role: "Java & Full-Stack Developer",
  location: "Dhaka, Bangladesh",
  tagline: "Building scalable applications. Solving real-world problems.",

summary:
  "I'm a Java and Full-Stack Developer focused on building reliable, scalable web applications using Java, Spring Boot, Angular, and PostgreSQL. I developed ZuhooCMS, an all-in-one multi-tenant SaaS platform that brings business operations together through integrated modules, secure REST APIs, and role-based access control. Through the IsDB-BISEW IT Scholarship Programme, I'm continuously strengthening my software development skills and deepening my understanding of building production-oriented applications.",

email: "rafiaahrehana@gmail.com",
  github: "github.com/rafiaahrehana",
  githubUrl: "https://github.com/rafiaahrehana",
  linkedin: "linkedin.com/in/rafiaahrehana",
  linkedinUrl: "https://linkedin.com/in/rafiaahrehana",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I came to software from chemistry — an M.Sc. and B.Sc. spent thinking in systems, reactions, and cause and effect. That habit of mind carried over directly: backend development is its own kind of systems thinking, just with requests instead of reagents.",
    "Over the past year I've been building ZuhooCMS, a multi-tenant company management platform, from the database up: designing the schema, securing the API with Spring Security and JWT, and getting an Angular dashboard to reflect changes in real time over WebSocket. I'm now formalizing that experience through a Java Full Stack Development diploma under the ldbs-BISEW IT Scholarship Program, and looking for a Java Full Stack Developer role where I can keep building things that hold up under real use.",
  ],
  achievements: [
    "Completed Java Full Stack Development training with hands-on experience in Java, Spring Boot, REST APIs, and front-end technologies.",
    "Developed and implemented full-stack web applications as part of course projects.",
    "Built RESTful APIs using Spring Boot and integrated them with databases using Spring Data JPA and Hibernate.",
    "Implemented user authentication and authorization using Spring Security and JWT.",
    "Gained practical experience in database design, API integration, debugging, and application development.",
    "Applied OOP, exception handling, collections, and core Java concepts in real-world projects.",
  ],
};

// The primary, most technically substantial project — rendered as a full
// case study rather than a collapsed card. Every claim here is scoped to
// what's actually implemented; nothing here is a metric or a guess.
export const featuredProject = {
  name: "ZuhooCMS",
  subtitle: "Company Management System — Multi-Tenant SaaS Platform",
  stack: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "JWT",
    "Angular",
    "PostgreSQL",
    "MySQL",
    "JPA / Hibernate",
    "WebSocket (STOMP)",
    "Docker",
  ],
  repo: "github.com/rafiaahrehana/Project-ZuhooCMS",
  repoUrl: "https://github.com/rafiaahrehana/Project-ZuhooCMS",
  liveUrl: null,
  overview:
    "ZuhooCMS is a multi-tenant company management platform — a single Spring Boot + Angular system that lets separate organizations run their day-to-day operations (legal, office, finance, IT, HR) on shared infrastructure, with each tenant's data kept isolated.",
  problem:
    "Small and mid-sized companies typically juggle separate tools for HR, finance, documents, and internal requests — none of which talk to each other, and none of which are affordable to run per-organization from scratch.",
  solution:
    "ZuhooCMS centralizes those workflows into one multi-tenant platform: each organization gets an isolated workspace on the same deployment, with a Spring Boot REST API, an Angular dashboard, and role-based access so the right people see the right modules.",
  modules: [
    "Legal & Compliance",
    "Office Management",
    "Finance & Accounting",
    "IT & Technology",
    "HR & Recruitment",
    "Requests",
    "Tasks",
    "Workflows",
    "Documents",
    "Notifications",
  ],
  architecture: ["Angular Frontend", "REST API (JWT)", "Spring Boot", "PostgreSQL / MySQL"],
  features: [
    "Multi-tenant data model so each organization's records stay isolated on shared infrastructure.",
    "Role-based dashboards spanning Legal, Office, Finance, IT, and HR modules.",
    "Cross-module request, task, and workflow tracking with document attachments.",
    "Live in-app notifications and dashboard updates pushed over STOMP/WebSocket.",
    "Reporting views built with Chart.js against real transactional data.",
  ],
  security:
    "Every endpoint sits behind Spring Security. Authentication is stateless via JWT, and authorization is role-based — what a user can see and act on depends on their assigned role within their tenant.",
  database:
    "Core schemas are modeled in PostgreSQL and MySQL and mapped through Spring Data JPA and Hibernate, with tenant-scoped queries so one organization's data is never visible to another.",
  challenges:
    "Keeping tenant data properly isolated while still sharing one codebase and deployment was the central design problem — every query and every JWT claim had to carry tenant context consistently. Getting the Angular dashboard to reflect backend changes in real time meant wiring STOMP over WebSocket end to end rather than falling back on polling.",
  result:
    "A working multi-tenant platform covering ten operational modules, with token-based auth, role-based authorization, and a live-updating dashboard — built and maintained as an ongoing personal project, not a course exercise.",
};

export const projects = [
  {
    name: "ZuhooCMS Mobile",
    subtitle: "Companion Mobile Application",
    stack: ["Flutter", "Dart", "Android", "REST API"],
    repo: null,
    repoUrl: null,
    points: [
      "Extended ZuhooCMS to mobile with a Flutter app for on-the-go access.",
      "Built a native Android companion app alongside the Flutter client.",
      "Connected both clients to the same Spring Boot REST API backend.",
      "Designed reusable, responsive Flutter UI components.",
    ],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["Java", "JavaScript", "Dart", "HTML5", "CSS3"] },
  {
    title: "Backend",
    items: [
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "JWT",
      "REST APIs",
      "Microservices",
      "Maven",
      "Node.js",
    ],
  },
  { title: "Frontend", items: ["Angular", "Flutter", "Bootstrap", "Responsive UI"] },
  { title: "Database", items: ["PostgreSQL", "MySQL"] },
  {
    title: "Tools & DevOps",
    items: ["Git", "GitHub", "GitHub Actions", "GitLab CI/CD", "Jenkins", "Docker", "Podman", "AWS (basic)", "Splunk"],
  },
  { title: "Operating Systems", items: ["Linux", "Windows"] },
];

// What I offer — each item maps directly to a skill/tool already listed
// above or demonstrated in ZuhooCMS. Nothing here is aspirational.
export const services = [
  {
    icon: "Server",
    title: "Backend Development",
    description: "REST APIs built with Java and Spring Boot, secured with Spring Security and JWT authentication.",
  },
  {
    icon: "Layers",
    title: "Full-Stack Applications",
    description: "End-to-end features connecting an Angular front end to a Spring Boot back end.",
  },
  {
    icon: "Database",
    title: "Database Design",
    description: "Relational schemas in PostgreSQL and MySQL, mapped through Spring Data JPA and Hibernate.",
  },
  {
    icon: "ShieldCheck",
    title: "API Security & Auth",
    description: "Token-based authentication and role-based authorization for REST endpoints.",
  },
  {
    icon: "MonitorSmartphone",
    title: "Responsive Frontends",
    description: "Bootstrap and Angular interfaces that adapt cleanly across devices.",
  },
  {
    icon: "Box",
    title: "Containerized Setups",
    description: "Docker-based development and deployment environments for consistent builds.",
  },
];

export const timeline = [
  {
    when: "Nov 2025 — Sep 2026",
    title: "Java Full Stack Development",
    place: "CCSL, under the ldbs-BISEW IT Scholarship Program",
    detail: "Sharpening backend fundamentals — Java, Spring Boot, REST APIs, database design — alongside the ZuhooCMS build.",
  },
  {
    when: null,
    title: "M.Sc. in Chemistry",
    place: "Eden Mohila College, Dhaka",
    detail: null,
  },
  {
    when: null,
    title: "B.Sc. in Chemistry",
    place: "Eden Mohila College, Dhaka",
    detail: null,
  },
];

export const languages = "Bengali (native) · English (professional working proficiency)";
