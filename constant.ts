import { IProfile } from "./types";

const github = "https://github.com/Muhammad-Ahmed-Official";

export const profileData: IProfile = {
    hero: {
        name: "Muhammad Ahmed",
        title: "Software Engineer",
        subtitle: "I build production AI systems and scalable web applications across the full stack.",
        resume: "/Muhammad-Ahmed-Resume.pdf",
        social_links: {
            github,
            linkedin: "https://www.linkedin.com/in/muhammad-ahmed-88b843202",
        },
    },
    about: {
        description: "I have designed and shipped two autonomous AI agents, a legal case assistant and a sales outreach agent, with LangGraph state machines, multi-provider LLM orchestration and FastAPI and Next.js backends.",
        expertise: [
            { title: "Languages", skills: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "HTML5", "CSS3"] },
            { title: "AI and LLM engineering", skills: ["LangGraph", "LangChain", "RAG (pgvector, FAISS)", "Multi-agent systems", "LLM orchestration", "Prompt engineering", "LangSmith", "Embeddings", "NLP", "Conversational AI"] },
            { title: "Frontend", skills: ["React", "Next.js (SSR/SSG)", "Tailwind CSS", "Redux Toolkit", "TanStack Query", "Responsive design", "PWA", "Figma to code"] },
            { title: "Backend and services", skills: ["Node.js", "Express", "NestJS", "FastAPI", "REST", "GraphQL", "Event-driven architecture", "BullMQ", "Cron jobs", "Webhooks"] },
            { title: "Data and infrastructure", skills: ["PostgreSQL", "MongoDB", "Supabase", "Prisma", "Redis", "Docker"] },
            { title: "Auth and security", skills: ["Better Auth", "JWT", "OAuth2"] },
            { title: "Automation and integration", skills: ["n8n", "MCP", "Workflow automation", "CRM integration", "Deepgram", "Retell AI", "WebRTC", "Socket.IO"] },
        ],
    },
    experiences: [
        {
            title: "Full Stack Developer",
            company: "LA Consulting Corp, Karachi",
            period: "Oct 2025 to present",
            highlights: [
                { metric: "40%", text: "Faster average feature delivery across 4+ production web apps built on REST APIs with Gemini and Grok endpoints, using AI-assisted development with Claude Code." },
                { metric: "60%", text: "Smaller frontend bug backlog after refactoring legacy components, writing integration tests and using Claude for debugging and profiling." },
                { metric: "15+", text: "Screens shipped pixel-perfect by connecting Figma to the codebase over MCP, cutting design handoff from days to hours." },
            ],
        },
        {
            title: "Frontend Developer",
            company: "AFA Innovations, Karachi",
            period: "Feb 2025 to Aug 2025",
            highlights: [
                { metric: "35%", text: "Faster page loads from a library of reusable React components with code splitting and lazy loading, consistent in Chrome, Safari and Firefox." },
                { metric: "8+", text: "REST endpoints integrated for dynamic email templates, campaign management and real-time analytics." },
                { metric: "Live", text: "Campaign analytics dashboard shipped with backend and design teams: open rates, click-throughs and conversion funnels." },
            ],
        },
    ],
    education: [
        { title: "Bachelor's in Computer Science", school: "University of Karachi (UBIT)", period: "Jan 2024 to present" },
        { title: "Intermediate in Pre-Engineering", school: "Govt. Adamjee College, Karachi", period: "Jun 2021 to Jun 2023" },
    ],
    projects: [
        {
            id: "counsel",
            title: "Counsel",
            kind: "AI legal case assistant",
            description: "Answers a legal question from your case documents, official statute law or both, and cites the excerpt behind every claim.",
            points: [
                "Agentic RAG on a LangGraph StateGraph replaces 2 manual searches with 1 source-cited answer.",
                "Uploaded contracts are chunked into pgvector, so plain-language questions surface governing clauses in under 3 seconds.",
                "A source-evaluation layer drops off-topic statutes and cites only official government sources.",
            ],
            technologies: ["Next.js", "FastAPI", "LangGraph", "Supabase", "pgvector", "Gemini"],
            links: {},
        },
        {
            id: "cadence",
            title: "Cadence",
            kind: "AI sales outreach agent",
            description: "Takes a spoken prompt, finds leads with verified contacts, then emails or calls them and books the meeting.",
            points: [
                "Every saved lead carries a verified email or phone before the LLM runs.",
                "One bulk action emails selected leads through n8n, calls the rest with Retell AI and books meetings on Google Calendar.",
                "A LangGraph state machine reads intent, updates the CRM and hands stalled threads to a person.",
            ],
            technologies: ["Next.js", "FastAPI", "LangGraph", "n8n", "Retell AI", "Deepgram", "Supabase"],
            links: {},
        },
        {
            id: "invoice",
            title: "Invoice Horizon",
            kind: "Client and invoice management",
            description: "The daily billing tool for a consulting operation: status tracking, single and bulk PDF downloads, and automatic overdue reminders.",
            points: [
                "Server-side cron jobs flag past-due invoices and email reminders, cutting manual follow-up by an estimated 70%.",
                "Installable, offline-ready PWA that loads in under 2 seconds.",
            ],
            image: "/assets/Invoice.png",
            technologies: ["Next.js", "NestJS", "GraphQL", "Prisma"],
            links: { live: "https://invoice-horizon.vercel.app" },
        },
        {
            id: "droply",
            title: "Droply",
            kind: "File manager with direct LAN sharing",
            description: "Stores files in nested folders and sends them device to device over the local network with live progress.",
            points: [
                "WebRTC data channels with Socket.IO signaling and subnet-based device discovery.",
                "Starred, Trash and Restore on a self-referential Drizzle and Neon Postgres schema.",
                "ImageKit CDN thumbnails, server-side file validation and bcrypt with JWT auth.",
            ],
            technologies: ["Next.js", "PostgreSQL", "Drizzle", "ImageKit", "WebRTC"],
            links: { live: "https://dropbox-sooty.vercel.app", github: `${github}/dropbox` },
        },
    ],
    archive: [
        { title: "AI Medical Agent", stack: "Next.js, PostgreSQL, Gemini", live: "https://aihealthagent.vercel.app", github: `${github}/aihealthagent` },
        { title: "Skill Mint", stack: "MERN, Gemini", live: "https://skill-mint.vercel.app", github: `${github}/Skill_Mint` },
        { title: "BlogSpark", stack: "MERN, Cloudinary", live: "https://blog-spark.vercel.app", github: `${github}/BlogSpark` },
        { title: "AI Cold Emailing", stack: "React, Tailwind CSS", live: "https://ai-automation-eight.vercel.app", github: `${github}/Ai-Automation` },
        { title: "Loom Clone", stack: "Next.js, Clerk, Stream", live: "https://loom-clone-ruby.vercel.app", github: `${github}/Loom_Clone` },
        { title: "Meal Hub", stack: "JavaScript, Firebase", live: "https://mealwheels.netlify.app", github: `${github}/foodDeliveryWeb-2` },
        { title: "Disney Clone", stack: "React, Redux Toolkit, Firebase", live: "https://disnyclone.netlify.app", github: `${github}/DisneyClone` },
    ],
    certificates: [
        {
            title: "Web & Mobile App Development",
            issuer: "S.M.I.T (Saylani Mass I.T Training)",
            date: "February 2025",
            image: "/assets/certificates/Web & App Development SMIT Certificate.png",
        },
        {
            title: 'JavaScript Essentials 1',
            issuer: 'CISCO Networking Academy',
            date: 'November 2024',
            image: '/assets/certificates/JavaScript_Essentials_1.png',
        },
        {
            title: 'JavaScript Essentials 2',
            issuer: 'CISCO Networking Academy',
            date: 'November 2024',
            image: '/assets/certificates/JavaScript_Essentials_2.png',
        },
        {
            title: 'Responsive Web Design',
            issuer: 'freeCodeCamp',
            date: 'October 2023',
            image: '/assets/certificates/Responsive Web Design Certificate.png',
        },
        {
            title: 'JavaScript Algorithms and Data Structures (Beta)',
            issuer: 'freeCodeCamp',
            date: 'August 2024',
            image: '/assets/certificates/JavaScript Algorithms and Data Structures (Beta) Certificate.png',
        },
        {
            title: 'Communication & Soft Skils',
            issuer: 'DigiSkills',
            date: 'October 2022',
            image: '/assets/certificates/communication & soft skils certificate.png',
        },
        {
            title: 'Google Soft Skills',
            issuer: 'Google',
            date: 'Descember 2024',
            image: '/assets/certificates/google-soft-skills-program-certificate.png',
        },
        {
            title: 'Python Fundamentals Diploma',
            issuer: 'Alison',
            date: 'February 2023',
            image: '/assets/certificates/Python Fundamentals Diploma Certificate.png',
        },
        {
            title: 'Python Programming Essential',
            issuer: 'CISCO Networking Academy',
            date: 'March 2022',
            image: '/assets/certificates/Python-Programming Essential-certificate.png',
        },
    ],
    contact: {
        email: "ahmedanis4546@gmail.com",
        phone: "+92 324 9208699",
        address: "Karachi, Pakistan",
    },
    year: new Date().getFullYear(),
};
