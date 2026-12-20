import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/motion/AnimatedSection";
import { CountUp } from "@/components/motion/CountUp";

const stats = [
  { value: 99.9, decimals: 1, suffix: "%", label: "production uptime", note: "PM2 cluster + Cloudflare Tunnel" },
  { value: 50, suffix: "%", label: "faster vendor evaluation", note: "LLM-powered RFP automation" },
  { value: 40, suffix: "%", label: "faster page loads", note: "CDN, caching, code-splitting" },
  { value: 1000, suffix: "+", label: "hours of hands-on MERN", note: "4+ apps shipped to production" },
];

export const StatsSection = () => (
  <section className="pb-8 pt-16 md:pt-20">
    <div className="container-narrow">
      <AnimatedSection>
        <StaggerContainer className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label}>
              <div className="font-serif text-4xl font-light tracking-tight text-primary sm:text-5xl md:text-6xl">
                <CountUp target={s.value} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <p className="mt-1 text-base">{s.label}</p>
              <p className="eyebrow mt-2 !normal-case !tracking-normal">{s.note}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </AnimatedSection>
    </div>
  </section>
);
