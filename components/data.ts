// ✏️ Semua isi website ada di file ini. Ganti bagian bertanda TODO dengan datamu.

export const profile = {
  name: "Bobby Rahman Hartanto",
  shortName: "Bobby",
  role: "Full Stack Developer",
  bio: "Full-Stack Developer who loves turning ideas into real-world products. I enjoy building web applications, collaborating on client projects, and exploring AI engineering. Currently open to internship opportunities and ready to make an impact.",
  photo: "/images/foto-bobby.png",
  email: "bobby@example.com", // TODO: ganti dengan emailmu
  github: "https://github.com/bobbyrahmanh",
  linkedin: "https://www.linkedin.com/in/bobby-rahman-hartanto", // TODO: ganti dengan URL LinkedIn-mu
  behance: "https://www.behance.net/bobbyrahmanh", // TODO: ganti dengan URL Behance-mu
  skills: ["TypeScript", "React", "Next.js", "Python", "NLP", "SQL"], // TODO: sesuaikan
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
    gallery: ["/projects/studentsxceos.png"], // TODO: tambahkan path screenshot lain jika ada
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
    demoUrl: "https://bobbyrahmanh.github.io/to-do-list-app", 
    repoUrl: "https://github.com/bobbyrahmanh/to-do-list-app",
  },
  {
    title: "Personal Project", // TODO: ganti dengan judul proyekmu
    year: "2025",
    description:
      "Developed an interactive personal website using HTML, CSS, and JavaScript, focusing on creating a visually engaging and meaningful user experience. The project showcases my ability to structure layouts, apply custom styling, and implement smooth interactions. Designed primarily for desktop viewing, this project highlights both my front-end fundamentals and creativity in building a personalized digital experience.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/pororot.png", 
    gallery: [], 
    demoUrl: "https://example.com", 
    repoUrl: "https://github.com/bobbyrahmanh", 
  },
    {
    title: "Nama Proyek Berikutnya", // TODO: ganti dengan judul proyekmu
    year: "2026",
    description:
      "TODO: Ceritakan secara singkat (2–4 kalimat) masalah yang kamu selesaikan, fitur utama yang dibangun, teknologi yang dipakai, serta peranmu di dalam proyek ini.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/signify.png", 
    gallery: [], // TODO: opsional, tambahkan path screenshot tambahan
    demoUrl: "https://example.com", // TODO: ganti dengan URL live demo asli
    repoUrl: "https://github.com/bobbyrahmanh", // TODO: ganti dengan URL repository GitHub
  },
];

export type Experience = { role: string; org: string; period: string; points: string[] };
export const experiences: Experience[] = [
  {
    role: "Staf / Anggota Divisi", // TODO
    org: "Nama Organisasi", // TODO
    period: "2024 – sekarang",
    points: ["Tulis 1–2 hal konkret yang kamu kerjakan.", "Sertakan angka atau dampak jika ada."],
  },
  {
    role: "Panitia / Koordinator", // TODO
    org: "Nama Kepanitiaan", // TODO
    period: "2025",
    points: ["Tanggung jawab utamamu di acara ini."],
  },
];

// Daftar ala CV: prestasi, lomba, kursus, sertifikasi, dll.
export const highlights: { label: string; items: string[] }[] = [
  { label: "Pendidikan", items: ["S1 Ilmu Komputer, Universitas Gadjah Mada"] },
  { label: "Lomba & prestasi", items: ["TODO: tulis lomba / prestasi"] },
  { label: "Kursus & sertifikasi", items: ["TODO: tulis kursus / sertifikasi"] },
];
