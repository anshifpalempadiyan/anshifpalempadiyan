import { ArrowUpRight, Download, MessageCircle } from "lucide-react";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { EMAIL, GITHUB, LINKEDIN, RESUME, RESUME_NAME, WHATSAPP } from "@/lib/links";

const socialButtons = [
  { label: "GitHub", href: GITHUB },
  { label: "LinkedIn", href: LINKEDIN },
  { label: "Email", href: `mailto:${EMAIL}` },
];

export const ContactSection = () => (
  <section id="contact" className="py-8 md:py-14">
    <div className="container">
      <AnimatedSection className="flex flex-col gap-10 border-t border-border pt-12 lg:flex-row lg:items-start lg:justify-between">
        {/* LEFT — unchanged */}
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-4 font-serif text-5xl font-light tracking-tight md:text-7xl">
            Let's build <em className="text-primary">something.</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-foreground/75">
            The fastest way to reach me is WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-solid">
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
            <a href={RESUME} download={RESUME_NAME} className="btn-line">
              <Download size={16} /> Download resume
            </a>
          </div>
        </div>

        {/* RIGHT — new buttons */}
        <div className="flex flex-wrap gap-3 lg:mt-12">
          {socialButtons.map((b) => (
            <a
              key={b.label}
              href={b.href}
              target={b.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="btn-line"
            >
              {b.label} <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </AnimatedSection>

      <p className="eyebrow mt-16">© {new Date().getFullYear()} Anshif Palempadiyan</p>
    </div>

    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background shadow-lg transition-colors hover:bg-primary"
    >
      <MessageCircle size={20} />
    </a>
  </section>
);