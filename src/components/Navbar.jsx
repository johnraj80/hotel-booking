import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "home" },
  { href: "#skills", label: "skills" },
  { href: "#projects", label: "projects" },
  { href: "#contact", label: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center gap-6 px-6 py-3.5 backdrop-blur-lg transition-colors duration-300 ${
        scrolled
          ? "bg-void/90 border-b border-border-subtle"
          : "bg-void/55 border-b border-transparent"
      }`}
    >
      <div className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
      </div>

      <a href="#home" className="mr-auto font-mono text-sm text-text-primary">
        ~/portfolio
      </a>

      <nav className="hidden md:flex gap-8 font-mono text-sm">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="group text-text-dim transition-colors hover:text-text-primary"
          >
            <span className="text-accent-cyan opacity-0 transition-opacity group-hover:opacity-100">
              ./
            </span>
            {link.label}
          </a>
        ))}
      </nav>

      <button
        className="md:hidden rounded border border-border-strong px-3 py-1.5 font-mono text-xs text-text-primary"
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "close" : "menu"}
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full flex flex-col gap-4 border-b border-border-subtle bg-surface px-6 py-4 font-mono md:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
