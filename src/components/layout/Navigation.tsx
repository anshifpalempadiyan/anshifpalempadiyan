import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { RESUME, RESUME_NAME } from "@/lib/links";

const links = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const y = window.scrollY + 200;
      let current = "";
      for (const l of links) {
        const el = document.getElementById(l.href.slice(1));
        if (el && el.offsetTop <= y) current = l.href.slice(1);
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (href: string) =>
    `text-sm transition-colors ${active === href.slice(1) ? "text-primary" : "text-foreground/70 hover:text-foreground"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "border-b border-border bg-background/90 backdrop-blur" : ""
      }`}
    >
      <nav className="container flex h-16 items-center justify-between">
        <a href="#hero" className="eyebrow !text-foreground">Anshif Palempadiyan</a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={linkClass(l.href)}>{l.label}</a>
          ))}
          <a href={RESUME} download={RESUME_NAME} className="btn-line !px-4 !py-2 text-xs">
            <Download size={14} /> Resume
          </a>
        </div>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-narrow flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={`py-2 font-serif text-2xl ${active === l.href.slice(1) ? "text-primary" : ""}`}>
                {l.label}
              </a>
            ))}
            <a href={RESUME} download={RESUME_NAME} className="btn-solid mt-3">
              <Download size={16} /> Download resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
