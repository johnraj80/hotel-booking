import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1080px] px-6 py-24">
      <p className="eyebrow">$ cat projects.json</p>
      <h2 className="mb-12 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold">
        Selected work
      </h2>

      <div className="flex flex-col border-t border-border-subtle">
        {projects.map((project) => (
          <article
            key={project.id}
            className="grid grid-cols-[2rem_1fr] items-start gap-4 border-b border-border-subtle py-8 transition-colors hover:bg-white/[0.02] sm:grid-cols-[3rem_1fr_auto] sm:gap-8"
          >
            <span className="pt-1 font-mono text-sm text-accent-amber">
              {project.id}
            </span>

            <div>
              <h3 className="mb-2.5 font-display text-[1.35rem] font-semibold">
                {project.name}
              </h3>
              <p className="mb-4 max-w-[60ch] text-text-dim">
                {project.description}
              </p>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-border-subtle px-2 py-1 font-mono text-xs text-text-dim"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 mt-2 flex gap-4 font-mono text-sm sm:col-span-1 sm:mt-0 sm:flex-col sm:gap-2 sm:text-right">
              <a
                href={project.link}
                className="text-text-dim transition-colors hover:text-accent-cyan"
              >
                live →
              </a>
              <a
                href={project.repo}
                className="text-text-dim transition-colors hover:text-accent-cyan"
              >
                repo →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
