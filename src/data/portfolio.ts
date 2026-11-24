// All portfolio content lives here. Edit this file to update the site —
// no 3D code needs to change.

export const profile = {
  name: "VasanthaKumar",
  shortName: "Vasanth",
  roles: ["Frontend Developer", "React Developer", "UI Engineer"],
  tagline:
    "I build modern, scalable and user-focused web applications with React, JavaScript and clean UI engineering.",
  location: "Namakkal, Tamil Nadu, India",
  email: "akashvasanthmech@gmail.com",
  phone: "+91 9025546765",
  resume: "/Vasanthakumar_Frontend_Developer_Resume.pdf",
  photo: "/img/vasu.png",
  yearsExperience: 2,
};

export const about = {
  bio: "Frontend Developer with 2+ years of experience building responsive, user-focused web applications using HTML, CSS, JavaScript and React. I focus on clean UI, reusable components and scalable code — and my path here started on the shop floor as a CNC programmer, so I care about precision.",
  highlights: [
    "Responsive UI Development",
    "Cross Browser Compatibility",
    "Pixel Perfect UI Implementation",
  ],
  education: [
    { degree: "Bachelor of Mechanical Engineering", place: "Paavai Engineering College", years: "2016 – 2020" },
    { degree: "Higher Secondary School", place: "State Board", years: "2015 – 2016" },
  ],
};

export type Skill = { name: string; level: number; color: string; short: string };

export const skills: Skill[] = [
  { name: "HTML", level: 95, color: "#e34f26", short: "HTML" },
  { name: "CSS", level: 90, color: "#2965f1", short: "CSS" },
  { name: "JavaScript", level: 75, color: "#f7df1e", short: "JS" },
  { name: "Bootstrap", level: 80, color: "#7952b3", short: "BS" },
  { name: "React", level: 70, color: "#61dafb", short: "React" },
  { name: "Git / GitHub", level: 70, color: "#f05032", short: "Git" },
  { name: "REST API", level: 60, color: "#22c55e", short: "API" },
  { name: "Node.js", level: 60, color: "#5fa04e", short: "Node" },
  { name: "MongoDB", level: 70, color: "#47a248", short: "Mongo" },
  { name: "Figma", level: 70, color: "#a259ff", short: "Figma" },
  { name: "WordPress", level: 70, color: "#21759b", short: "WP" },
  { name: "Shopify", level: 60, color: "#96bf48", short: "Shopify" },
];

export const experience = [
  {
    period: "Oct 2024 – May 2026",
    role: "Frontend Web Developer",
    company: "Trasol Technologies and Events",
    place: "Namakkal, TN",
    description:
      "Built responsive, scalable web apps with HTML, CSS, JavaScript and React. Improved UI performance and converted Figma designs into pixel-perfect interfaces.",
  },
  {
    period: "Mar 2024 – Sep 2024",
    role: "Frontend Developer Intern",
    company: "Cognitive i It Solutions",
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
    period: "Nov 2021 – Sep 2023",
    role: "CNC Programmer",
    company: "Turnface Industries",
    place: "Chennai",
    description:
      "Programmed CNC machines and optimised production — then made the switch into software development.",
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
  github: string;
};

export const projects: Project[] = [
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
  instagram: "https://www.instagram.com/jin_woo_sung_7/",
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
