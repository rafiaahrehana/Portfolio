export const profile = {
  name: "Rehana Akter",
  role: "Java Full Stack Developer",
  location: "Dhaka, Bangladesh",
  tagline: "Results-driven, full-stack capable.",
  summary:
    "I build scalable, user-friendly web applications end to end — Java and Spring Boot on the backend, REST APIs connecting to modern front-end technologies like Angular. My reference project, ZuhooCMS, is a real inventory and transaction system with live dashboards and secured endpoints, not a tutorial clone. I care about clean code and steady problem-solving, and I'm continuing to build that habit through the ldbs-BISEW Java Full Stack Development scholarship program.",
  email: "rehanaa2102@gmail.com",
  phone: "+880 1608-800712",
  phoneHref: "+8801608800712",
  github: "github.com/rafiaahrehana",
  githubUrl: "https://github.com/rafiaahrehana",
  linkedin: "linkedin.com/in/raf-rehana",
  linkedinUrl: "https://linkedin.com/in/raf-rehana",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I came to software from chemistry — an M.Sc. and B.Sc. spent thinking in systems, reactions, and cause and effect. That habit of mind carried over directly: backend development is its own kind of systems thinking, just with requests instead of reagents.",
    "Over the past year I've been building ZuhooCMS, a business management system, from the database up: designing the schema, securing the API with Spring Security and JWT, and getting an Angular dashboard to reflect changes in real time over WebSocket. I'm now formalizing that experience through a Java Full Stack Development diploma under the ldbs-BISEW IT Scholarship Program, and looking for a Java Full Stack Developer role where I can keep building things that hold up under real use.",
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

export const projects = [
  {
    name: "ZuhooCMS",
    subtitle: "Business Management System — Web & Backend",
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "Angular", "PostgreSQL", "MySQL", "Docker"],
    repo: "github.com/rafiaahrehana/Project-ZuhooCMS",
    repoUrl: "https://github.com/rafiaahrehana/Project-ZuhooCMS",
    points: [
      "Built a full-stack business management platform: a Spring Boot REST API paired with an Angular admin dashboard.",
      "Modeled core business workflows — inventory, transactions, user management — across PostgreSQL and MySQL schemas.",
      "Secured every endpoint with token-based authentication and role-aware authorization.",
      "Wired up STOMP over WebSocket so dashboard data updates live, without a page refresh.",
      "Visualized business activity with Chart.js reporting dashboards and a responsive Bootstrap UI.",
      "Containerized the services with Docker for a consistent dev and deployment setup.",
    ],
  },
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
  { title: "Frontend Technologies", items: ["HTML5", "CSS3", "Bootstrap", "Angular"] },
  {
    title: "Backend Technologies",
    items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "JWT", "Maven", "Node.js"],
  },
  { title: "Databases", items: ["PostgreSQL", "MySQL"] },
  { title: "Programming & Scripting", items: ["Java", "JavaScript"] },
  { title: "Version Control & CI/CD", items: ["Git", "GitHub", "GitHub Actions", "GitLab CI/CD", "Jenkins"] },
  { title: "Cloud Platforms", items: ["AWS (basic)"] },
  { title: "Web Integration", items: ["REST APIs", "JSON", "API Integration", "Microservices"] },
  { title: "Operating Systems", items: ["Linux", "Windows"] },
  { title: "Monitoring & Performance", items: ["Splunk"] },
  { title: "Containerization & DevOps", items: ["Docker", "Podman"] },
];

export const timeline = [
  {
    when: "Nov 2025 — Sep 2026",
    title: "Java Full Stack Development",
    place: "CCSL, under the ldbs-BISEW IT Scholarship Program",
    detail: "Sharpening backend fundamentals — Java, Spring Boot, REST APIs, database design — alongside the ZuhooCMS build.",
  },
  {
    when: "2022",
    title: "M.Sc. in Chemistry",
    place: "Eden Mohila College, Dhaka",
    detail: null,
  },
  {
    when: "2020",
    title: "B.Sc. in Chemistry",
    place: "Eden Mohila College, Dhaka",
    detail: null,
  },
];

export const languages = "Bengali (native) · English (professional working proficiency)";
