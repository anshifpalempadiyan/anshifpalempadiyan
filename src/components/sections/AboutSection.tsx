import { AnimatedSection } from "@/components/motion/AnimatedSection";

const principles = [
  "Own it end to end — architecture, API, UI and deploy.",
  "Measure the impact: faster queries, shorter deploys, fewer re-renders.",
  "Automate the repetitive parts — CI/CD pipelines and LLM workflows.",
  "Keep it up: PM2 clustering, Redis caching, Cloudflare in front.",
  "Secure by default — JWT, RBAC, httpOnly cookies, rate limits.",
  "Work well in a team — feature branches, PRs, 20+ reviewed.",
];

export const AboutSection = () => (
  <section id="about" className="py-8 md:py-14">
    <div className="container">
      <div className="grid gap-12 border-t border-border pt-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <AnimatedSection>
          <p className="eyebrow">About</p>
          <h2 className="mt-4 font-serif text-4xl font-light leading-[1.1] tracking-tight md:text-5xl">
            Owns the whole path — from schema to pipeline to <em className="text-primary">uptime.</em>
          </h2>
          <p className="mt-6 leading-relaxed text-foreground/75">
            I'm a full-stack developer with production ownership of scalable apps on React, Node.js,
            MongoDB and AWS — including cloud migrations, CI/CD and Linux server administration. Since
            2024 I've put in 1,000+ hours of project-based MERN work, and I'm now deepening system
            design and cloud-native architecture.
          </p>
        </AnimatedSection>

        <div className="grid gap-x-10 sm:grid-cols-2">
          {principles.map((p, i) => (
            <AnimatedSection key={p} delay={(i % 2) * 0.08}>
              <div className="flex gap-4 border-t border-border py-6 sm:min-h-[7.5rem]">
                <span className="eyebrow pt-1">{String(i + 1).padStart(2, "0")}</span>
                <p className="leading-relaxed text-foreground/80">{p}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  </section>
);
