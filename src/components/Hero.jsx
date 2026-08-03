import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import profileImg from "../assets/profile.jpg";

function useTypewriter(words, { typeSpeed = 70, deleteSpeed = 40, pause = 1400 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1);
      timeout = setTimeout(() => setText(next), deleting ? deleteSpeed : typeSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section
      id="home"
      className="mx-auto flex min-h-screen max-w-[1080px] items-center px-6 pb-16 pt-32"
    >
      <div className="grid w-full items-center gap-16 md:grid-cols-[1.05fr_1fr]">
        {/* Terminal window */}
        <div className="relative rounded-[10px] border border-border-subtle bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
          <img
            src={profileImg}
            alt={profile.name}
            className="absolute -top-[22px] right-6 z-10 h-14 w-14 rounded-full border-2 border-void object-cover shadow-[0_0_0_2px_var(--color-accent-cyan),0_10px_24px_rgba(0,0,0,0.5)]"
          />

          <div className="flex items-center gap-4 border-b border-border-subtle bg-elevated px-4 py-2.5">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
            </div>
            <span className="font-mono text-[0.78rem] text-text-faint">
              visitor@{profile.name.toLowerCase().replace(/\s+/g, "-")}: ~
            </span>
          </div>

          <div className="p-6 font-mono text-[0.92rem]">
            <p className="mb-1.5">
              <span className="mr-2 text-accent-cyan">$</span> whoami
            </p>
            <p className="mb-4 ml-5 text-text-primary">{profile.name}</p>

            <p className="mb-1.5">
              <span className="mr-2 text-accent-cyan">$</span> cat role.txt
            </p>
            <p className="mb-4 ml-5 min-h-[1.3em] text-text-primary">
              {typed}
              <span className="ml-1 inline-block h-[1.05em] w-2 animate-blink bg-accent-cyan align-text-bottom" />
            </p>

            <p className="mb-1.5">
              <span className="mr-2 text-accent-cyan">$</span> status
            </p>
            <p className="mb-4 ml-5 text-text-primary">
              <span className="mr-1 inline-block h-2 w-2 rounded-full bg-accent-green shadow-[0_0_8px_var(--color-accent-green)]" />
              {profile.status} · {profile.location}
            </p>

            <p className="mt-4 flex items-center">
              <span className="mr-2 text-accent-cyan">$</span>
              <span className="inline-block h-[1.05em] w-2 animate-blink bg-accent-cyan" />
            </p>
          </div>
        </div>

        {/* Copy */}
        <div>
          <p className="eyebrow">portfolio.init()</p>
          <h1 className="mb-5 font-display text-[clamp(2.1rem,4vw,3rem)] font-semibold leading-tight">
            {profile.tagline}
          </h1>
          <p className="mb-9 max-w-[46ch] text-text-dim">
            Specializing in modern web development — from
            interfaces down to the infrastructure underneath them.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-md border border-accent-cyan bg-accent-cyan px-6 py-3.5 font-mono text-sm font-semibold text-void transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(110,231,245,0.45)]"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-border-strong px-6 py-3.5 font-mono text-sm text-text-primary transition-colors hover:border-accent-cyan hover:text-accent-cyan"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
