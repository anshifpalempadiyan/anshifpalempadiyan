import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { SectionHead } from "@/components/layout/SectionHead";

const groups = [
  { title: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
  { title: "Frontend", items: ["React.js", "Next.js", "Redux Toolkit", "Context API", "Tailwind CSS", "Material UI"] },
  { title: "Backend", items: ["Node.js", "Express.js", "RESTful API design", "Scalable architecture"] },
  { title: "Data & cache", items: ["MongoDB", "PostgreSQL", "AWS RDS", "Redis", "Mongoose", "Query optimization"] },
  { title: "AI & LLM", items: ["OpenAI API", "Prompt engineering", "LLM automation"] },
  { title: "Auth & security", items: ["JWT", "RBAC", "OAuth", "AWS Cognito", "API security"] },
  { title: "DevOps & cloud", items: ["GitHub Actions", "CI/CD", "Docker", "PM2", "Nginx", "Linux servers", "AWS (EC2, S3, Route 53)", "Cloudflare CDN & Tunnel", "Vercel"] },
  { title: "Workflow", items: ["Git PR workflows", "Branch management", "OpenAPI", "Multer"] },
];

export const SkillsSection = () => (
  <section id="skills" className="py-8 md:py-14">
    <div className="container">
      <SectionHead no="03" title="Toolbox" aside="What I work with" />
      <div className="grid gap-x-12 md:grid-cols-2">
        {groups.map((g, i) => (
          <AnimatedSection key={g.title} delay={(i % 2) * 0.08}>
            <div className="flex gap-5 border-t border-border py-6 md:min-h-[8.5rem] ">
              <span className="eyebrow pt-2 ">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-serif text-2xl font-normal">{g.title}</h3>
                <p className="mt-2 leading-relaxed text-foreground/75">{g.items.join("  ·  ")}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);
