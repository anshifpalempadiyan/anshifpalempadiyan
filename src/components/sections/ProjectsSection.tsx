import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { SectionHead } from "@/components/layout/SectionHead";
import { featuredCount, projects } from "@/data/projects";

const filters = ["All", "Web", "AI"] as const;

export const ProjectsSection = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [showMore, setShowMore] = useState(false);
  const pool = showMore ? projects : projects.slice(0, featuredCount);
  const list = pool.filter((p) => filter === "All" || p.type === filter);
  const count = (f: string) => projects.filter((p) => f === "All" || p.type === f).length;

  return (
    <section id="projects" className="py-8 md:py-14">
      <div className="container">
        <SectionHead no="02" title="Selected work" aside={`${projects.length} projects`} />

        <div className="mb-4 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                filter === f ? "border-primary text-primary" : "border-border hover:border-foreground/40"
              }`}
            >
              {f} <span className="eyebrow ml-1">{count(f)}</span>
            </button>
          ))}
        </div>

        <ul>
          {list.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(i, 4) * 0.05 }}
              className="group relative grid gap-4 border-b border-border py-8 md:grid-cols-[3rem_1fr_auto] md:gap-8 md:py-10"
            >
              <span className="eyebrow pt-3">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-serif text-3xl font-normal tracking-tight transition-colors group-hover:text-primary md:text-4xl">
                  <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-foreground/75">{p.short}</p>
                <p className="eyebrow mt-4 leading-6">{p.tech.join("  ·  ")}</p>
              </div>
              <div className="flex flex-row flex-wrap items-start gap-x-5 gap-y-2 md:flex-col md:items-end md:gap-2">
                <span className="eyebrow">{p.meta}</span>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1 text-sm text-primary hover:underline">
                    Live <ArrowUpRight size={14} />
                  </a>
                )}
                <span className="inline-flex items-center gap-1 text-sm transition-colors group-hover:text-primary">
                  Case study <ArrowRight size={14} />
                </span>
              </div>
            </motion.li>
          ))}
        </ul>

        {projects.length > featuredCount && (
          <div className="mt-10 flex justify-center">
            <button onClick={() => setShowMore(!showMore)} className="btn-line">
              {showMore ? "Show fewer" : `More projects (${projects.length - featuredCount})`}
              <ChevronDown size={16} className={showMore ? "rotate-180" : ""} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
