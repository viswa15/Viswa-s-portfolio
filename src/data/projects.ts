export type ProjectCategory = 'Full Stack' | 'Backend' | 'Frontend';

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  live: string;
  image: string;
  category: ProjectCategory;
}

export const projects: Project[] = [
  {
    title: "HealthCarePro - Doctor Appointment Booking System(Version 1.0)",
    description: "HealthCare Pro is a user-friendly platform that allows patients to find qualified doctors, view their availability, and book appointments seamlessly. The additional features are yet to be added as it is in development phase.",
    technologies: ["React", "Tailwind CSS","TypeScript","shadcn/ui","Vercel"],
    github: "https://github.com/viswa15/HealthCare-Pro.git",
    live: "https://health-care-pro.vercel.app/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1754121790/Screenshot_2025-08-02_133139_mkafhh.png",
    category : "Frontend"
  },
  {
    title: "Shortlist – AI Resume Analyzer & Job Search",
    description: "A full-stack job-search workspace built around your resume. Gemini analyzes and rates the resume, then the app scores it against job descriptions, writes a tailored resume (exported as a PDF) and a cover letter, and runs a rule-based ATS check. It also finds live jobs ranked by fit, sends email alerts when new ones appear, and tracks applications. It has voice chat and a voice agent that moves around the app (ElevenLabs), a fallback chain across Gemini models and Groq so the AI keeps working when one model is overloaded, and an admin dashboard for monitoring failures, model usage and user feedback.",
    technologies: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL (Neon)", "pgvector", "Google Gemini", "Groq", "ElevenLabs", "Resend", "Jest", "Vercel", "Render"],
    github: "https://github.com/viswa15/resume-analyzer",
    live: "https://shortlist.viswa15.tech/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1797347020/Screenshot_2026-12-15_203217_r2sb2g.png",
    category : "Full Stack"
  },
  {
    title: "Crypto Market Tracker - Cryptocurrency Prices and Trends",
    description: "cryptocurrency dashboard built from the ground up with a focus on clean architecture, performance, and a polished user experience.",
    technologies: ["React.tsx", "Tailwind CSS", "TanStack Query", "Vitest", "Vercel"],
    github: "https://github.com/viswa15/Crypto-Dashboard.git",
    live: "https://crypto-dashboard-fyrn.vercel.app/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1758610237/Screenshot_2025-09-23_113815_qvhlg5.png",
    category : "Frontend"
  },
  {
    title: "Atomic Structure Explorer - Interactive Visualization of Atomic Structures",
    description: "This project is an interactive educational module designed for Class 10 students to learn Atomic Structure in a fun, visual, and engaging way.It combines simulations, animations, quizzes, and interactive diagrams to simplify complex concepts..",
    technologies: ["React", "Tailwind CSS","TypeScript","shadcn/ui", "Vite","Vercel"],
    github: "https://github.com/viswa15/Atomic-Structur-Explorer.git",
    live: "https://atomic-structur-explorer.vercel.app/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1755955526/Screenshot_2025-08-23_185308_npiv25.png",
    category : "Frontend"
  },
  {
    title: "BeMyGuest - A Wedding Guest Booking Service",
    description: "Be My Guest is a full-stack wedding planning web application designed to help couples efficiently organize and share details of their wedding events. The platform allows users to create personalized wedding profiles, manage multi-day event details, and share ceremony guides with guests in a beautifully structured format.",
    technologies: ["React.js", "Material UI", "Node.js", "Express.js", "MongoDB", "Stripe","Render"],
    github: "https://github.com/viswa15/BeMyGuest.git",
    live: "https://bemyguest-8bla.onrender.com/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1742450171/Screenshot_2025-03-20_112555_nuequs.png",
    category : "Full Stack"
  },
  {
    title: "Chatty - A Real-Time Chat Application",
    description: "A real-time messaging platform enabling seamless one-on-one and group communication. Features include secure login, instant message delivery, live status indicators such as “online” and “typing,” emoji support, and persistent chat history. Designed with a responsive interface to ensure a smooth and engaging experience across all devices.",
    technologies: ["React.js","TailwindCSS", "Daisy UI", "Node.js", "Express.js", "MongoDB", "Cloudinary","Render","Vercel"],
    github: "https://github.com/viswa15/Chat-Application.git",
    live: "https://chat-application-five-swart.vercel.app/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1742454050/Screenshot_2025-03-20_123031_l3abc9.png",
    category : "Full Stack"
  },
  {
    title: "EigenLayer Restaking API",
    description: "A backend API simulating the restaking functionality on EigenLayer. It allows users to delegate or restake their ETH tokens with validators.",
    technologies: ["Node.js", "ether.js", "MongoDB", "Express.js","Render"],
    github: "https://github.com/viswa15/EigenLayer-Restaking-API.git",
    live: "",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1753526771/iubrmbszsabubaiv68ma.jpg",
    category : "Backend"
  },
  {
    title: "Advanced Authentication API",
    description: "A secure backend API that supports user registration, login, JWT-based authentication, password hashing, and role-based access.",
    technologies: ["React", "Tailwind CSS", "Node.js", "MongoDB", "Express.js", "Zustand", "Render", "JWT", "Nodemailer"],
    github: "https://github.com/viswa15/Authentication-App",
    live: "",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1742449341/screenshot-for-readme_odqug7.png",
    category : "Backend"
  },
  {
    title: "Blogs Management System",
    description: "A scalable backend API for managing blog content. It supports blog creation, editing, deletion, and user-specific blog feeds.",
    technologies: ["Node.js", "MongoDB", "Express.js", "Nodemailer"],
    github: "https://github.com/viswa15/Blogs-Management-API.git",
    live: "",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1753526600/dadqnouvncrb3did6qdy.png",
    category : "Backend"
  },
  {
    title: "Emoji Game",
    description: "A fun and interactive emoji memory game. The goal is to click each emoji only once. The game resets if an emoji is clicked twice, and a success screen appears on winning.",
    technologies: ["React", "CSS"],
    github: "https://github.com/viswa15/Emoji-Game.git",
    live: "https://emojigametvt.ccbp.tech/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1742454385/68747470733a2f2f6173736574732e636362702e696e2f66726f6e74656e642f636f6e74656e742f72656163742d6a732f656d6f6a692d67616d652d6f75747075742d76322e676966_tgtiyu.gif",
    category : "Frontend"
  },
  {
    title: "NxtTrendz - A E-Commerce Platform",
    description: "NxtTrendz is a fully responsive eCommerce web application that replicates the core features of leading platforms like Amazon and Flipkart. The project emphasizes user-friendly design, route protection, and seamless product exploration, built entirely with modern frontend technologies.",
    technologies: ["React", "Node.js", "Express.js", "Cookies", "SQlite"],
    github: "https://github.com/viswa15/Nxt-trendz.git",
    live: "https://tvtnxttrendz.ccbp.tech/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1742450389/Screenshot_2025-03-20_112934_bpo34e.png",
    category : "Full Stack"
  },
  {
    title: "NxtWatch - A Video Streaming Platform",
    description: "NxtWatch is a YouTube-inspired video streaming frontend application. It allows users to explore, search, and watch videos using public APIs. The platform features dark/light theme toggling and authentication-protected routes.",
    technologies: ["React", "Node.js", "Express.js", "Cookies", "SQlite"],
    github: "https://github.com/viswa15/Nxt-Watch.git",
    live: "https://viswanxtwatch.ccbp.tech/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1742450236/Screenshot_2025-03-20_112703_z6nlgw.png",
    category : "Full Stack"
  },
  {
    title: "Jobby App - A Job Portal",
    description: "Jobby App is a frontend clone of a job search portal like Indeed/LinkedIn Jobs. Users can search, filter, and view job listings with full details after logging in.",
    technologies: ["React", "Node.js", "Express.js", "Cookies", "SQlite"],
    github: "https://github.com/viswa15/jobby-app.git",
    live: "https://tvtsjobbyapp.ccbp.tech/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1742450314/Screenshot_2025-03-20_112807_nnkav6.png",
    category : "Full Stack"
  },
  {
    title: "Speed Typing Game",
    description: "A speed typing test app that calculates your typing speed in real time.",
    technologies: ["HTML","CSS","Javascript"],
    github: "https://github.com/viswa15/Speed-Typing-Test.git",
    live: "https://viswatypingtest.ccbp.tech/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1690538493/typing_test_scw3zi.jpg",
    category : "Frontend"
  },
  {
    title: "Airport Information API",
    description: "A backend API for managing airport operations including flights, passengers, staff, and terminals.",
    technologies: ["Node.js", "SQLite", "Express.js", "csvtojson","RESTAPI","TypeORM"],
    github: "https://github.com/viswa15/Airport-Information-API.git",
    live: "",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1753526523/images_ybnkfe.jpg",
    category : "Backend"
  },
  {
    title: "WikiGlobe",
    description: "Welcome to WikiGlobe, where boundless knowledge awaits at your fingertips. Embark on an enlightening journey through the vast expanse of the Wikipedia universe with our intuitive and user-friendly search app.",
    technologies: ["HTML","CSS","Javascript"],
    github: "https://github.com/viswa15/World-around-you.git",
    live: "https://viswawikiglobe.ccbp.tech/",
    image: "https://res.cloudinary.com/dgl0v7vwf/image/upload/v1690539492/wikiglobe_u8f78y.jpg",
    category : "Frontend"
  },
];
