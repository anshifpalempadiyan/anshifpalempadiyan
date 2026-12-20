import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ScreenshotPanel } from "@/components/project/ScreenshotPanel";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

const ProjectPage = () => {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <Navigate to="/404" replace />;
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <main>
      <div className="container flex items-center justify-between pt-8">
        <Link to="/" className="eyebrow transition-colors hover:!text-primary">← Anshif Palempadiyan</Link>
        <Link to="/#projects" className="eyebrow transition-colors hover:!text-primary">All work</Link>
      </div>

      <header className="container pt-16 md:pt-24">
        <p className="eyebrow">{p.meta}</p>
        <h1 className="mt-4 font-serif text-4xl font-light leading-[1.05] tracking-tight break-words sm:text-5xl md:text-8xl">{p.title}</h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-foreground/75">{p.summary}</p>

        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          {[["Role", p.role], ["Context", p.context], ["Stack", p.tech.join(", ")]].map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>

        {(p.live || p.code) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-solid">Live site <ArrowUpRight size={16} /></a>}
            {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn-line">Source code <ArrowUpRight size={16} /></a>}
          </div>
        )}
      </header>

      {p.stats && (
        <section className="container mt-14 border-t border-border pt-12">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {p.stats.map((s) => (
              <div key={s.label}>
                <div className="font-serif text-3xl font-light tracking-tight text-primary break-words sm:text-5xl md:text-6xl">{s.value}</div>
                <p className="mt-1 text-foreground/75">{s.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="container mt-14">
        <ScreenshotPanel shots={p.shots} title={p.title} />
      </section>

      <div className="container">
        {p.sections.map((s, n) => (
          <AnimatedSection key={s.title}>
            <section className="mt-16 border-t border-border pt-12">
              <h2 className="font-serif text-4xl font-light italic tracking-tight md:text-5xl">
                <span className="eyebrow mr-4 align-middle not-italic">{String(n + 1).padStart(2, "0")}</span>{s.title}
              </h2>
              <div className="mt-8 space-y-8">
                {s.rows.map((r) => (
                  <div key={r.label} className="grid gap-2 md:grid-cols-[1fr_2fr] md:gap-12">
                    <h3 className="font-serif text-2xl">{r.label}</h3>
                    <div className="max-w-2xl leading-relaxed text-foreground/80">
                      {r.text && <p>{r.text}</p>}
                      {r.bullets && (
                        <ul className="space-y-2">
                          {r.bullets.map((b) => (
                            <li key={b} className="flex gap-3"><span className="mt-[0.7em] h-px w-4 shrink-0 bg-primary" />{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </AnimatedSection>
        ))}
      </div>

      <nav className="mt-24 grid border-t border-border md:grid-cols-2">
        <Link to={`/projects/${prev.slug}`} className="group border-b border-border px-6 py-10 md:border-b-0 md:border-r md:px-10">
          <p className="eyebrow">← Previous</p>
          <p className="mt-2 font-serif text-3xl transition-colors group-hover:text-primary">{prev.title}</p>
        </Link>
        <Link to={`/projects/${next.slug}`} className="group px-6 py-10 text-right md:px-10">
          <p className="eyebrow">Next →</p>
          <p className="mt-2 font-serif text-3xl transition-colors group-hover:text-primary">{next.title}</p>
        </Link>
      </nav>
    </main>
  );
};

export default ProjectPage;
