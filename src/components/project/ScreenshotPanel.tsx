import type { Shots } from "@/data/projects";

const Placeholder = ({ label }: { label: string }) => (
  <div
    className="flex h-full w-full items-center justify-center"
    style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 10px, hsl(var(--border) / 0.55) 10px 11px)" }}
  >
    <span className="eyebrow">{label}</span>
  </div>
);

export const ScreenshotPanel = ({ shots, title }: { shots: Shots; title: string }) => {
  const { desktop, tablet, mobile } = shots;
  const hasDesktop = desktop !== undefined;
  const hasTablet = tablet !== undefined;
  const hasMobile = mobile !== undefined;
  if (!hasDesktop && !hasTablet && !hasMobile) return null;
  const anyEmpty = [desktop, tablet, mobile].some((s) => s === null);

  const img = (src: string, alt: string) => (
    <a href={src} target="_blank" rel="noopener noreferrer" className="block h-full w-full">
      <img src={src} alt={alt} loading="lazy" className="block h-full w-full object-cover object-top" />
    </a>
  );

  return (
    <div>
      <div className="rounded-lg bg-card p-6 md:p-12">
        {/* ROW 1 — desktop alone, full width */}
        {hasDesktop && (
          <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-lg border border-border bg-background shadow-xl">
            <div className="flex gap-1.5 border-b border-border px-3 py-2.5">
              {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-border" />)}
            </div>
            <div className="aspect-[16/10]">
              {desktop ? img(desktop, `${title} — desktop`) : <Placeholder label="Desktop screenshot" />}
            </div>
          </div>
        )}

        {/* ROW 2 — tablet + mobile together (skipped if neither exists) */}
        {(hasTablet || hasMobile) && (
          <div className={`flex items-end justify-center gap-3 sm:gap-6 md:gap-8 ${hasDesktop ? "mt-8 md:mt-12" : ""}`}>
            {hasTablet && (
              <div className="w-[56%] max-w-[15rem] shrink-0 overflow-hidden rounded-[1.5rem] border-[6px] border-background bg-background shadow-xl">
                <div className="aspect-[3/4] overflow-hidden rounded-[1rem]">
                  {tablet ? img(tablet, `${title} — tablet`) : <Placeholder label="Tablet screenshot" />}
                </div>
              </div>
            )}
            {hasMobile && (
              <div className="w-[34%] max-w-[11rem] shrink-0 overflow-hidden rounded-[2rem] border-[6px] border-background bg-background shadow-xl">
                <div className="mx-auto mt-1 h-1 w-12 rounded-full bg-border" />
                <div className="mt-1 aspect-[9/19] overflow-hidden rounded-[1.4rem]">
                  {mobile ? img(mobile, `${title} — mobile`) : <Placeholder label="Mobile screen" />}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {anyEmpty && <p className="mt-3 text-center text-sm text-muted-foreground">Screenshots coming soon.</p>}
    </div>
  );
};
