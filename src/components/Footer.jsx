import { profile, socials } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-6 border-t border-border-subtle px-6 py-10 font-mono text-[0.8rem] text-text-faint">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React + Vite + Tailwind.
      </p>
      <div className="flex gap-6">
        {socials.map((social) => (
          <a
            key={social.id}
            href={social.href}
            aria-label={social.label}
            className="text-text-dim transition-colors hover:text-accent-cyan"
          >
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
