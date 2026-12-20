import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { SectionHead } from "@/components/layout/SectionHead";
import { ArrowUpRight } from "lucide-react";

const roles = [
  {
    company: "Avulanture",
    role: "Full Stack Developer Intern",
    period: "Jun 2025 – Jun 2026",
    place: "Calicut, India",
    link: { label: "alziyaratravels.com", href: "https://alziyaratravels.com" },
    points: [
      "Owned architecture and delivery of a production travel-agency platform — Tailwind user portal and Material UI admin dashboard with JWT auth and RBAC, serving live traffic.",
      "Designed and optimized 20+ REST endpoints with MongoDB schema design, cutting average query response time by 35%.",
      "Migrated the backend from AWS (EC2, S3, Route 53) to a self-configured Linux server on PM2 cluster mode, solving the dynamic-IP constraint with a Cloudflare Tunnel. Redis caching (85% hit rate) took responses from 450ms to 180ms at 1,000+ concurrent connections, with 99.9% uptime.",
      "Built a GitHub Actions CI/CD pipeline (60% shorter deploy cycle); Cloudflare CDN and code-splitting delivered 40% faster page loads.",
      "Removed 30% of unnecessary re-renders with Redux Toolkit and memoization — Time to Interactive 3.2s → 2.1s.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Redis", "PM2", "Cloudflare", "GitHub Actions"],
  },
  {
    company: "Tradiify",
    role: "Frontend Developer (Freelance)",
    period: "Sep 2025",
    place: "Remote",
    link: { label: "tradiify.com", href: "https://tradiify.com" },
    points: [
      "Translated a pixel-perfect Figma design into a production HTML/Tailwind site — 5+ responsive breakpoints, 98 Lighthouse performance score, 100% cross-device layout consistency.",
      "Worked inside a senior-led team: feature branches, pull requests, merge conflicts and review standards across 20+ PRs.",
    ],
    stack: ["HTML5", "Tailwind CSS", "Figma", "Git"],
  },
];

export const ExperienceSection = () => (
  <section id="experience" className="py-8 md:py-14">
    <div className="container">
      <SectionHead no="01" title="Experience" aside="2 roles" />
      <div className="container-narrow ">
        {roles.map((r, i) => (
          <AnimatedSection key={r.company} delay={i * 0.1}>
            <article className={`grid gap-6 border-b border-border py-10   md:grid-cols-[2fr_3fr] md:gap-12 md:py-14 ${i === 0 ? "pt-0 md:pt-0" : ""}`}>
              <div>
                <p className="eyebrow">{r.period}</p>
                <p className="eyebrow mt-1">{r.place}</p>
                <h3 className="mt-5 font-serif text-4xl font-normal tracking-tight md:text-5xl">{r.company}</h3>
                <p className="mt-2 text-primary">{r.role}</p>
                <a
                  href={r.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow mt-4 inline-flex items-center gap-1 transition-colors hover:!text-primary"
                >
                  {r.link.label} <ArrowUpRight size={13} />
                </a>
              </div>
              <div>
                <ul className="space-y-4">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-4 leading-relaxed text-foreground/80">
                      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="eyebrow mt-6 leading-6">{r.stack.join("  ·  ")}</p>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);
