export const SectionHead = ({ no, title, aside }: { no: string; title: string; aside?: string }) => (
  <div className="mb-10 flex items-end justify-between border-b border-border pb-4 md:mb-14">
    <h2 className="font-serif text-4xl font-light italic tracking-tight md:text-6xl">
      <span className="eyebrow mr-4 align-middle not-italic">{no}</span>
      {title}
    </h2>
    {aside && <span className="eyebrow hidden sm:block">{aside}</span>}
  </div>
);
