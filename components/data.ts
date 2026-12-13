// ✏️ Semua isi website ada di file ini. Ganti bagian bertanda TODO dengan datamu.

export const profile = {
  name: "Bobby Rahman Hartanto",
  shortName: "Bobby",
  role: "Software Engineer",
  bio: "Software engineer who loves turning ideas into real-world products. I enjoy building web applications, collaborating on client projects, and exploring AI engineering. Currently open to internship opportunities and ready to make an impact.",
  photo: "/images/foto-bobby.png",
  email: "bobbyrahmanh123@gmail.com", 
  github: "https://github.com/bobbyrahmanh",
  linkedin: "https://www.linkedin.com/in/bobbyrh", 
  instagram: "https://www.instagram.com/bobbyrh", 
  skills: ["TypeScript", "React", "Next.js", "Python", "NLP", "SQL"], 
  memoji: "/images/memoji.png"
};

export type Project = {
  title: string;
  year: string;
  description: string;
  techStack: string[];
  image: string;
  gallery?: string[];
  demoUrl: string;
  repoUrl: string;
};

export const projects: Project[] = [
  {
    title: "StudentsXCEOs",
    year: "2026",
    description:
      "Worked collaboratively with fellow university students as a Frontend Developer to revamp the StudentsXCEOs website, focusing on responsive UI development, improved user experience, and a modern web interface. Built reusable modular components and optimized layouts across desktop and mobile devices.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/projects/studentsxceos.png",
    gallery: ["/projects/studentsxceos.png"], 
    demoUrl: "https://www.studentsxceos.org/",
    repoUrl: "https://github.com/diayuunr/studentsxceos-revamp",
  },
  {
    title: "Joinmun",
    year: "2025",
    description:
      "As a Junior Front-End Developer, I contributed to the development of several key sections of a landing page, including the About Us, Welcoming Remarks, and Call-to-Action (CTA) sections. I collaborated with the team to implement responsive and user-friendly interfaces, ensuring a cohesive and engaging user experience. Additionally, I focused on writing clean and maintainable code while aligning the design with the overall branding and goals of the project.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/projects/joinmun.png",
    gallery: [], 
    demoUrl: "https://joinmun.vercel.app/", 
    repoUrl: "https://github.com/itjoinmun/joinmun2025",
  },
  {
    title: "Conversindo",
    year: "2026 · Ongoing",
    description:
      "Currently working as a Frontend Developer on the Conversindo company profile website, focusing on crafting a clean, responsive, and engaging web presence that communicates the brand's services and identity effectively. Responsible for translating design concepts into modular, maintainable UI components and ensuring smooth user interactions across desktop and mobile devices.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/projects/conversindo.png",
    gallery: [], 
    demoUrl: "", 
    repoUrl: "",
  },
  {
    title: "Personal Project",
    year: "2025",
    description:
      "Developed an interactive personal website using HTML, CSS, and JavaScript, focusing on creating a visually engaging and meaningful user experience. The project showcases my ability to structure layouts, apply custom styling, and implement smooth interactions. Designed primarily for desktop viewing, this project highlights both my front-end fundamentals and creativity in building a personalized digital experience.",
    techStack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/pororot.png", 
    gallery: [], 
    demoUrl: "https://pororot.vercel.app/", 
    repoUrl: "https://github.com/bobbyrahmanh/girlfriend", 
  },
    {
    title: "SIGNIFY", 
    year: "2026",
    description:
      "SIGNIFY is an AI-powered inclusive web learning platform that helps users learn Indonesian Sign Language (BISINDO) and 6-dot Braille while raising awareness of coastal and tropical forest sustainability. It combines real-time, in-browser AI gesture recognition, an interactive Braille simulator, mini-games, and gamified progress tracking to make inclusive communication engaging and accessible. As Project Lead and Frontend Developer, I led team coordination and repository setup while developing key interactive features—including the Guess the Sign mini-game, Sign Gallery, and responsive UI/UX optimizations for the BISINDO learning module.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/signify.png", 
    gallery: [], 
    demoUrl: "https://www.signify.web.id/", 
    repoUrl: "https://github.com/crispyrinux/it-rush", 
  },
  {
    title: "KAPJ Flow", 
    year: "2026",
    description:
      "KAPJ Flow is a web-based Health Insurance Coordination of Benefits (CoB) simulator built to solve the lack of transparency and fragmented claim coordination between Hospitals, BPJS Kesehatan (primary payer), and Private Insurers (secondary payer). It connects three standalone portals in real time using HL7 FHIR-inspired webhooks, featuring dual-coverage patient management, an interactive Split Bill Calculator, independent payer adjudication workflows, and end-to-end payment reconciliation with full audit trails. Developed with Next.js 15, React 19, TypeScript, Tailwind CSS v4, Go, PostgreSQL, and Docker Compose, I contributed as a Frontend Developer responsible for building interactive workflow interfaces, unifying the design system across all three portals, and integrating live backend APIs.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "React", "Docker"],
    image: "/projects/kapj-flow.png", 
    gallery: [], 
    demoUrl: "https://kapj-hospital-web.vercel.app",
    repoUrl: "https://github.com/Soldaten-Rdt/Coordination-of-Benefits-Insurance-Simulation",
  },
  {
    title: "Core Koperasi", 
    year: "2026",
    description:
      "Core Koperasi is a role-based digital cooperative management web platform designed to streamline operations across members, administrators, managers, and supervisors. Its core features include authentication, member registration and document verification, digital membership cards (KTA), staff and member management, resignation workflows, savings tracking, and role-based access control (RBAC). In this project, I worked as a Frontend Developer & UI/UX Designer, crafting and applying a unified design system across the dashboards and digital KTA, while implementing authentication flows, a multi-role switcher, staff management, and member resignation features integrated with the backend REST API.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Docker", "PostgreSQL"],
    image: "/projects/core-koperasi.png", 
    gallery: [], 
    demoUrl: "https://koperasi.josproperty.id",
    repoUrl: "",
  },
];

export type ExperienceRole = {
  period: string;
  title: string;
  description: string;
};

export type Experience = {
  org: string;
  logo?: string;
  logoFit?: "cover" | "contain";
  roles: ExperienceRole[];
};

export const experiences: Experience[] = [
  {
    org: "Kementerian Komunikasi dan Informatika Kabupaten Kulon Progo", 
    logo: "/logo/kominfo-logo.png", 
    logoFit: "contain",
    roles: [
      {
        period: "09/2026 - Present", 
        title: "Software Engineer Intern",
        description:
          "Built an interactive, role-based public health dashboard consolidating multi-program spreadsheet data into unified visualizations (charts, KPI cards, and filters) with a Super Admin panel to manage public vs. executive (Bupati) content visibility.",
      },
    ],
  },
  {
    org: "OmahTI UGM",
    logo: "/logo/omahti-logo.png",
    roles: [
      {
        period: "2025 - 2026", 
        title: "Senior Staff", 
        description:
          "Facilitated frontend development training sessions and technical workshops for junior team members, equipping them with practical skills to contribute effectively to real-world projects.",
      },
      {
        period: "2024 - 2025",
        title: "Junior Staff", 
        description:
          "Completed structured frontend development training programs to enhance technical proficiency and build readiness for real-world project implementation.",
      },
    ],
  },
  {
    org: "Conversindo", 
    logo: "/logo/conversindo-logo.png", 
    roles: [
      {
        period: "2026", 
        title: "Freelance Web Developer",
        description:
          "Developed a responsive website based on client requirements. Ensured website responsiveness across desktop and mobile devices.",
      },
    ],
  },
  {
    org: "JOINMUN 2025", 
    logo: "/logo/joinmun2025-logo.jpg", 
    roles: [
      {
        period: "2025", 
        title: "Frontend Developer",
        description:
          "As a Junior Front-End Developer, I actively collaborated with team members in developing key sections of the organization's landing page. I contributed to coordinating tasks, aligning project deliverables with the team's objectives, and maintaining effective communication throughout the development process.",
      },
    ],
  },
];


export type Certification = {
  name: string;
  issuer: string;
  period: string;
  logo?: string;
  logoFit?: "cover" | "contain";
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    name: "AWS Certified AI Practitioner",
    logo: "/logo/aws-logo.png",
    logoFit: "cover",
    credentialUrl: "https://www.credly.com/badges/174d2ae4-5c68-45ce-a1f3-9988de066edb/public_url   ",
    issuer: "Amazon Web Services (AWS)",
    period: "Issued Nov 2026 · Expires Nov 2029",
  },
];

export const highlights: { label: string; items: string[] }[] = [
  { label: "Pendidikan", items: ["S1 Ilmu Komputer, Universitas Gadjah Mada"] },
  { label: "Lomba & prestasi", items: ["TODO: tulis lomba / prestasi"] },
  { label: "Kursus & sertifikasi", items: ["TODO: tulis kursus / sertifikasi"] },
];
