/**
 * ALL PROJECT DATA LIVES HERE.
 *
 * SCREENSHOTS — `shots` controls the picture area on each project page:
 *   - device key missing  -> that device is SKIPPED (no empty box)
 *   - device: null        -> empty placeholder box ("Screenshot coming soon")
 *   - device: "/projects/<slug>/desktop.png" -> shows the image
 * Put image files in:  public/projects/<slug>/   (e.g. public/projects/tableflow/desktop.png)
 */
export type Device = "desktop" | "tablet" | "mobile";
export type Shots = Partial<Record<Device, string | null>>;

export type Project = {
  slug: string;
  title: string;
  short: string;            // text shown in the list
  summary: string;          // lead paragraph on the project page
  type: "Web" | "AI";
  meta: string;             // small label, e.g. "Production · 2025"
  role: string;
  context: string;
  tech: string[];
  live?: string;
  code?: string;
  stats?: { value: string; label: string }[];
  shots: Shots;
  sections: { title: string; rows: { label: string; text?: string; bullets?: string[] }[] }[];
};

export const projects: Project[] = [
  {
    slug: "tableflow",
    title: "TableFlow — Restaurant Management",
    short: "Full-stack restaurant platform with 26 REST endpoints, an availability engine that catches overlapping reservations across merged tables, drag-and-drop table merging, and JWT access/refresh auth with email OTP.",
    summary: "A full-stack restaurant management platform: floor plans, table merging, bookings and a dashboard — with an availability engine that never double-books a table.",
    type: "Web", meta: "Full-stack · 2026",
    role: "Full-stack Developer", context: "Product build · 2026",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "@dnd-kit"],
    live: "https://tableflow-frontend.anshifp949.workers.dev/",
    stats: [
      { value: "26", label: "REST endpoints" },
      { value: "6", label: "tables per merge, max" },
      { value: "10 min", label: "email OTP expiry" },
    ],
    shots: { desktop: "/projects/tableflow/desktop.png", tablet: "/projects/tableflow/tablet.png" },
    sections: [
      { title: "Problem", rows: [
        { label: "The goal", text: "Give a restaurant one place to manage its floor plan, bookings and availability — without double-booking tables, even when tables are merged for larger parties." },
      ]},
      { title: "Build", rows: [
        { label: "Availability engine", text: "Detects overlapping reservations across single and merged tables, with configurable turnover buffers, overstay handling and structured 409 conflict responses." },
        { label: "Table merging", text: "Drag-and-drop merge workflow (touch and mouse) with server-side checks for straight-line adjacency, per-table merge rules and a 6-table limit, plus automatic chair redistribution." },
        { label: "Security", bullets: [
          "JWT access/refresh tokens in httpOnly cookies, bcrypt-hashed passwords",
          "Email OTP with 10-minute expiry and a 5-attempt cap",
          "Rate-limited routes; an Axios interceptor deduplicates concurrent token refreshes",
        ]},
        { label: "Architecture", text: "26 REST endpoints across auth, floor-plan, dashboard and booking modules, on a layered Express.js architecture with per-restaurant data isolation." },
      ]},
    ],
  },
  {
    slug: "travel-agency-platform",
    title: "Travel Agency Platform",
    short: "Production MERN platform with a user portal and admin dashboard, JWT auth and RBAC. Redis caching cut responses from 450ms to 180ms; PM2 cluster + Cloudflare Tunnel keep it at 99.9% uptime.",
    summary: "A production travel-agency platform — customer portal plus admin dashboard — that I architected, deployed and run on live traffic at alziyaratravels.com.",
    type: "Web", meta: "Production · 2025",
    role: "Full Stack Developer Intern", context: "Avulanture · Production",
    tech: ["React", "Node.js", "MongoDB", "Redis", "Redux Toolkit", "PM2", "Cloudflare", "GitHub Actions"],
    live: "https://alziyaratravels.com",
    code: "https://github.com/advodigitals/alziyara-user-frontend.git",
    stats: [
      { value: "99.9%", label: "production uptime" },
      { value: "450→180ms", label: "response time" },
      { value: "60%", label: "shorter deploy cycle" },
      { value: "40%", label: "faster page loads" },
    ],
    shots: { desktop: null, mobile: null },
    sections: [
      { title: "Build", rows: [
        { label: "Product", text: "User-facing portal (Tailwind CSS) and admin dashboard (Material UI) with JWT authentication and role-based access control, backed by 20+ REST endpoints and a MongoDB schema I designed — average query time down 35%." },
        { label: "Frontend performance", text: "Redux Toolkit and memoization removed 30% of unnecessary re-renders, cutting Time to Interactive from 3.2s to 2.1s. Cloudflare CDN and React code-splitting delivered 40% faster page loads." },
      ]},
      { title: "Infrastructure", rows: [
        { label: "Migration", text: "Moved the backend from AWS (EC2, S3, Route 53) to a self-configured Linux server on PM2 cluster mode. A dynamic public IP blocked direct exposure, so I put it behind a Cloudflare Tunnel." },
        { label: "Caching", text: "Redis caching at an 85% hit rate dropped server response time from 450ms to 180ms while sustaining 1,000+ concurrent connections." },
        { label: "Delivery", text: "GitHub Actions CI/CD pipeline reduced deployment cycle time by 60%." },
      ]},
    ],
  },
  {
    slug: "ai-rfp-management",
    title: "AI RFP Management System",
    short: "GPT-4 turns plain-language requirements into structured RFPs, emails them to vendors via Nodemailer, then scores and compares responses — cutting vendor evaluation time by 50%.",
    summary: "A procurement automation platform: describe what you need in plain language, and AI builds the RFP, sends it to vendors and ranks what comes back.",
    type: "AI", meta: "AI · 2025",
    role: "Full-stack Developer", context: "Personal project · 2025",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "OpenAI API", "Nodemailer"],
    code: "https://github.com/anshifpalempadiyan/AI-RFP-Management-System.git",
    stats: [
      { value: "50%", label: "less evaluation time" },
      { value: "4h→2h", label: "per vendor evaluation" },
      { value: "50+", label: "data points per response" },
      { value: "30+", label: "vendor responses compared" },
    ],
    shots: {  },
    sections: [
      { title: "Problem", rows: [
        { label: "The problem", text: "Turning business requirements into an RFP, then reading and comparing every vendor reply by hand, took about 4 hours per evaluation." },
      ]},
      { title: "Solution", rows: [
        { label: "How it works", bullets: [
          "GPT-4 converts natural-language requirements into a structured RFP schema",
          "Nodemailer sends the RFP to multiple vendors at once",
          "LLM extraction pulls 50+ structured data points from each response at 85% accuracy",
          "A React dashboard shows AI scores, summaries and procurement rationale across 30+ responses",
        ]},
      ]},
      { title: "Result", rows: [
        { label: "Outcome", text: "Vendor evaluation time dropped from 4 hours to 2 hours — a 50% reduction — with no manual data entry." },
      ]},
    ],
  },
  {
    slug: "tradiify",
    title: "Tradiify",
    short: "Financial education website built from a Figma design — 98 Lighthouse score, 5+ breakpoints and 100% cross-device layout consistency.",
    summary: "Design-to-code project: a pixel-perfect Figma design turned into a production HTML + Tailwind CSS website for a financial education platform.",
    type: "Web", meta: "Freelance · 2025",
    role: "Frontend Developer (Freelance)", context: "Client work · Sep 2025",
    tech: ["HTML5", "Tailwind CSS", "Responsive Design", "Git"],
    live: "https://tradiify.com",
    code: "https://github.com/nihalavulan/tradiify-landing.git",
    stats: [
      { value: "98", label: "Lighthouse performance" },
      { value: "5+", label: "responsive breakpoints" },
      { value: "20+", label: "pull requests" },
    ],
    shots: { desktop: "/projects/tradiify/desktop.png", mobile: "/projects/tradiify/mobile.png" },
    sections: [
      { title: "Requirement", rows: [
        { label: "The brief", text: "Convert a finished Figma design into a production website, faithful to the design and fully responsive." },
      ]},
      { title: "Solution", rows: [
        { label: "Implementation", text: "Hand-built HTML and Tailwind CSS with 5+ responsive breakpoints, a 98 Lighthouse performance score and 100% cross-device layout consistency." },
        { label: "Teamwork", text: "Worked inside a senior-led team — feature branches, pull requests, merge conflicts and review standards across 20+ PRs." },
      ]},
    ],
  },
  {
    slug: "ai-cv-parser",
    title: "AI-Powered CV Parser",
    short: "Parses CVs across 25+ formats into role-specific candidate personas at 90% extraction accuracy, with concurrent upload processing.",
    summary: "An AI recruitment tool that reads a CV in almost any format and generates distinct candidate personas for different job roles.",
    type: "AI", meta: "AI · 2025",
    role: "Full-stack Developer", context: "Personal project · 2025",
    tech: ["Node.js", "Express.js", "OpenAI API", "MongoDB", "Multer"],
    code: "https://github.com/anshifpalempadiyan/ai-powered-cv-parsing-assignment.git",
    stats: [
      { value: "25+", label: "file formats" },
      { value: "90%", label: "extraction accuracy" },
      { value: "12", label: "REST endpoints" },
    ],
    shots: { desktop: null },
    sections: [
      { title: "Build", rows: [
        { label: "Parsing", text: "A structured prompt-engineering approach parses CVs across 25+ file formats into role-specific personas at 90% extraction accuracy, built for concurrent uploads." },
        { label: "Backend", text: "12 REST endpoints with layered Express middleware: JWT auth, Multer file uploads, request validation and centralized error handling." },
        { label: "Personas", text: "One CV upload produces distinct candidate profiles for different job roles, stored with a structured MongoDB schema and timestamps." },
      ]},
    ],
  },
  {
    slug: "wedding-invitation",
    title: "Wedding Invitation Website",
    short: "Wedding invitation site with a Supabase database storing guest wishes in real time.",
    summary: "A frontend-focused wedding invitation website where guests leave wishes that are stored and shown in real time.",
    type: "Web", meta: "Side project",
    role: "Developer", context: "Side project",
    tech: ["HTML", "CSS", "JavaScript", "Supabase"],
    code: "https://github.com/anshifpalempadiyan/Wedding-Innvitation.git",
    shots: { desktop: null, mobile: null },
    sections: [
      { title: "Build", rows: [{ label: "What it does", text: "Guests submit wishes through the page and a Supabase database stores them in real time." }] },
    ],
  },
  {
    slug: "pastebin-lite",
    title: "Pastebin Lite",
    short: "Create text snippets with expiry time and view limits, and share them through a generated link.",
    summary: "A Pastebin-style app: create a text snippet with an expiry time and a view limit, then share it through a generated link.",
    type: "Web", meta: "Side project",
    role: "Developer", context: "Side project",
    tech: ["Next.js", "MongoDB"],
    code: "https://github.com/anshifpalempadiyan/pastebin-lite.git",
    shots: { desktop: null },
    sections: [
      { title: "Build", rows: [{ label: "What it does", text: "Snippets expire by time or by number of views, and each one gets a shareable link." }] },
    ],
  },
  {
    slug: "tinyurl-clone",
    title: "TinyURL Clone",
    short: "URL shortener that turns long URLs into short links using custom or random codes.",
    summary: "A URL shortener that converts long URLs into short links, with either custom or randomly generated codes.",
    type: "Web", meta: "Side project",
    role: "Developer", context: "Side project",
    tech: ["React", "Node.js", "Express", "Neon PostgreSQL"],
    code: "https://github.com/anshifpalempadiyan/tiny-url-frontend.git",
    shots: { desktop: null },
    sections: [
      { title: "Build", rows: [{ label: "What it does", text: "Paste a long URL, pick a custom code or get a random one, and share the short link." }] },
    ],
  },
];

export const featuredCount = 4; // first N projects show before "More projects"
