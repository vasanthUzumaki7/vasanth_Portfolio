// All portfolio content lives here. Edit this file to update the site —
// no 3D code needs to change.

export const profile = {
  name: "VasanthaKumar",
  shortName: "Vasanth",
  roles: ["Frontend Developer", "React Developer", "UI Engineer"],
  tagline:
    "I build modern, scalable and user-focused web applications with React, JavaScript and clean UI engineering.",
  location: "Namakkal, Tamil Nadu, India",
  email: "akvasanthviji@gmail.com",
  phone: "+91 9025546765",
  resume: "/Vasanthakumar_Frontend_Developer_Resume.pdf",
  photo: "/img/vasu.png",
  yearsExperience: 2,
};

export const about = {
  bio: "Results-driven Frontend Developer with 2+ years of experience building responsive, scalable web applications. Proficient in HTML5, CSS3, JavaScript, React.js and TypeScript, with experience in reusable components, Redux, dashboards, complex forms, REST APIs and JWT authentication. I began my career as a CNC programmer, bringing a focus on precision to my software work.",
  highlights: [
    "Responsive UI Development",
    "Cross Browser Compatibility",
    "Pixel Perfect UI Implementation",
    "TypeScript, REST APIs & JWT Authentication",
    "Responsive Dashboards and Admin Panels",
  ],
  education: [
    { degree: "Bachelor of Engineering (Mechanical Engineering)", place: "Paavai Engineering College", years: "Aug 2016 – Apr 2020" },
    { degree: "Full Stack MERN Development", place: "Imagecon Academy, Salem", years: "Professional Training" },
  ],
};

export type Skill = { name: string; level: number; color: string; short: string };

export const skills: Skill[] = [
  { name: "HTML", level: 95, color: "#e34f26", short: "HTML" },
  { name: "CSS", level: 90, color: "#2965f1", short: "CSS" },
  { name: "JavaScript", level: 75, color: "#f7df1e", short: "JS" },
  { name: "TypeScript", level: 70, color: "#3178c6", short: "TS" },
  { name: "Bootstrap", level: 80, color: "#7952b3", short: "BS" },
  { name: "Tailwind CSS", level: 70, color: "#06b6d4", short: "TW" },
  { name: "React", level: 70, color: "#61dafb", short: "React" },
  { name: "Redux", level: 55, color: "#764abc", short: "Redux" },
  { name: "Git / GitHub", level: 70, color: "#f05032", short: "Git" },
  { name: "REST API", level: 60, color: "#22c55e", short: "API" },
  { name: "Axios / JWT", level: 65, color: "#5a29e4", short: "Axios" },
  { name: "Node.js", level: 60, color: "#5fa04e", short: "Node" },
  { name: "MongoDB", level: 70, color: "#47a248", short: "Mongo" },
  { name: "MySQL", level: 55, color: "#4479a1", short: "SQL" },
  { name: "PHP", level: 45, color: "#777bb4", short: "PHP" },
  { name: "Figma", level: 70, color: "#a259ff", short: "Figma" },
  { name: "WordPress", level: 70, color: "#21759b", short: "WP" },
  { name: "Shopify", level: 60, color: "#96bf48", short: "Shopify" },
  { name: "Formik / Yup", level: 60, color: "#e36002", short: "Formik" },
  { name: "Postman", level: 65, color: "#ff6c37", short: "Postman" },
  { name: "Claude AI / OpenAI Codex", level: 65, color: "#111827", short: "AI" },
];

export const experience = [
  {
    period: "Oct 2026 – Present",
    role: "React Developer",
    company: "Maestro Technologies Pvt Ltd",
    place: "India",
    description:
      "Develop responsive admin panels and web applications with React and TypeScript. Build CRUD workflows and reusable components, integrate REST APIs, validate complex forms with Formik, and manage JWT authentication with Axios interceptors.",
  },
  {
    period: "Oct 2024 – May 2026",
    role: "Frontend Web Developer",
    company: "Trasol Technologies and Events",
    place: "Namakkal, TN",
    description:
      "Translated Figma designs into responsive, pixel-accurate interfaces and reusable components with HTML, CSS, JavaScript, Bootstrap and React. Integrated REST APIs with Axios, maintained WordPress/PHP themes, and resolved responsive, browser and API issues.",
  },
  {
    period: "Apr 2024 – Sep 2024",
    role: "Frontend Developer Intern",
    company: "Cognitive I IT Solutions (P) Ltd",
    place: "Salem",
    description:
      "Developed responsive UIs with HTML, CSS, Bootstrap and JavaScript, built reusable components and fixed UI bugs.",
  },
  {
    period: "Oct 2023 – Mar 2024",
    role: "Full Stack MERN Training",
    company: "Imagecon Academy",
    place: "Salem",
    description:
      "Trained in MongoDB, Express.js, React.js and Node.js — built full-stack projects and REST APIs.",
  },
  {
    period: "Oct 2021 – May 2023",
    role: "CNC Programmer",
    company: "Turnface Industries",
    place: "Chennai",
    description:
      "Handled CNC programming and machining operations, interpreted engineering drawings and supported production requirements before transitioning into software development.",
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  features: string[];
  tech: string[];
  image: string;
  live?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    title: "LCC Sales — Sales Management Application",
    category: "React · TypeScript",
    description:
      "A role-based sales management application built with React 19, TypeScript and Vite. Includes Admin, Branch Manager and CBE workflows, secure JWT sessions, API-driven modules and responsive data management.",
    features: ["Role-based access and protected routes", "User and customer CRUD with search, filters and pagination", "Customer workflows, product demand and validated forms"],
    tech: ["React 19", "TypeScript", "Vite", "Axios", "Formik", "Yup"],
    image: "/img/Lcc.png",
  },
  {
    title: "Money Expo Abu Dhabi & Online Trading Expo",
    category: "React · Events",
    description:
      "Responsive frontend features for an international fintech event platform, covering event information, speakers, exhibitors and agendas with reusable React components and API-driven content.",
    features: ["Responsive event sections", "Reusable components and React Hooks", "REST API integration and dynamic content"],
    tech: ["React", "JavaScript", "REST APIs", "CSS"],
    image: "/img/MEA.png",
    live: "https://moneyexpoglobal.com/abudhabi/en",
  },
  {
    title: "E-Commerce MERN App",
    category: "Full Stack",
    description:
      "A full-stack e-commerce platform with authentication, cart & wishlist and a checkout flow.",
    features: ["User Authentication", "Cart & Wishlist", "Checkout System"],
    tech: ["React", "Node.js", "MongoDB"],
    image: "/img/projects/Fullstack-ecome.webp",
    github: "https://github.com/vasanthUzumaki7/An-drawings",
  },
  {
    title: "Money Expo Egypt",
    category: "Frontend",
    description: "A responsive event landing page with a modern UI, smooth animations and a clean layout.",
    features: ["Fully Responsive", "Smooth Animations", "Fast UI"],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image: "/img/projects/MEE.webp",
    live: "https://vasanthuzumaki7.github.io/Money-Expo-egypt/",
    github: "https://github.com/vasanthUzumaki7/Money-Expo-egypt",
  },
  {
    title: "Music Player App",
    category: "React",
    description: "An interactive music player with a modern UI and smooth playback controls.",
    features: ["Audio Controls", "Playlist Support", "Fast UI"],
    tech: ["React", "CSS"],
    image: "/img/projects/Music.webp",
    live: "https://music-player-rose-nu.vercel.app/",
    github: "https://github.com/vasanthUzumaki7/music-player",
  },
  {
    title: "Harry Potter Wand Shop",
    category: "Frontend",
    description: "A themed storefront UI with custom visuals, animations and responsive design.",
    features: ["Custom UI", "Responsive", "Animations"],
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/img/projects/HP.webp",
    live: "https://vasanthuzumaki7.github.io/project-2/",
    github: "https://github.com/vasanthUzumaki7/project-2",
  },
  {
    title: "Thai Food Menu App",
    category: "React",
    description: "A food menu UI with a responsive layout and clean, appetising design.",
    features: ["Menu Design", "Responsive", "Smooth UI"],
    tech: ["HTML", "CSS", "React"],
    image: "/img/projects/Thai-food.webp",
    live: "https://project-3-six-dun.vercel.app/",
    github: "https://github.com/vasanthUzumaki7/project-3",
  },
];

export const socials = {
  linkedin: "https://www.linkedin.com/in/vasanthakumar-mern/",
  github: "https://github.com/vasanthUzumaki7/",
  instagram: "https://www.instagram.com/atman_ak_7/",
};

// EmailJS public client identifiers (same as the previous portfolio).
export const emailjs = {
  publicKey: "U6sou0_UPoOKQwWvh",
  serviceId: "service_geodwas",
  templateId: "template_6cmehou",
};

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;
