import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1080px] px-6 py-24">
      <p className="eyebrow">Skills/</p>
      <h2 className="mb-12 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold">
        Technical expertise
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="rounded-[10px] border border-border-subtle bg-surface p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-cyan"
          >
            <p className="mb-3.5 font-mono text-[0.8rem] text-accent-amber">
              {skill.command}
            </p>
            <h3 className="mb-4 font-display text-xl font-semibold">
              {skill.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {skill.stack.map((item) => (
                <li
                  key={item}
                  className="rounded border border-border-subtle bg-elevated px-2.5 py-1.5 font-mono text-[0.78rem] text-text-dim"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
