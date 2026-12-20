import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, RESUME, RESUME_NAME, WHATSAPP } from "@/lib/links";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const socials = [
  { icon: Github, label: "GitHub", href: GITHUB },
  { icon: Linkedin, label: "LinkedIn", href: LINKEDIN },
  { icon: Mail, label: "Email", href: `mailto:${EMAIL}` },
];

export const HeroSection = () => {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.25, 0.4, 0.25, 1] as const },
  });

  return (
    <section id="hero" className="pt-32 md:pt-20 ">
      <div className="container ">
        <motion.p {...fade(0)} className="eyebrow flex items-center gap-3">
          {/* <span className="h-1.5 w-1.5 rounded-full bg-primary" /> */}
          Full-stack developer — Calicut, India
        </motion.p>

        <motion.h1
          {...fade(0.1)}
          className="mt-6 max-w-5xl font-serif text-[clamp(2.75rem,9vw,7.5rem)] font-light leading-[1.02] tracking-tight"
        >
          Full-stack products, built and run <em className="text-primary">in production.</em>
        </motion.h1>

        <motion.p {...fade(0.25)} className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/75">
          I'm Anshif. I build React, Node and MongoDB products end to end — then deploy, cache and
          monitor them so they stay fast and stay up.
        </motion.p>

        <motion.div {...fade(0.35)} className="mt-10 flex flex-wrap gap-3">
          <a href={RESUME} download={RESUME_NAME} className="btn-solid">
            <Download size={16} /> Download resume
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-line">
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </motion.div>

        <motion.div {...fade(0.45)} className="mt-8 flex flex-wrap gap-6">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-2 transition-colors hover:!text-primary"
            >
              <Icon size={14} /> {label}
            </a>
          ))}
        </motion.div>

        <div className="eyebrow mt-16 flex items-center justify-between border-t border-border py-4">
          <span>Scroll — 2 roles · 8 projects</span>
          <ArrowDown size={16} />
        </div>
      </div>
    </section>
  );
};
