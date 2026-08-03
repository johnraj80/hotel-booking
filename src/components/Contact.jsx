import { contact } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1080px] px-6 py-24 text-center">
      <p className="eyebrow justify-center">$ mail --compose</p>
      <h2 className="mb-5 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold">
        Let's build something
      </h2>
      <p className="mx-auto mb-8 max-w-[46ch] text-text-dim">
        Have a project in mind or just want to talk shop? My inbox is open.
      </p>
      <a
        href={`mailto:${contact.email}`}
        className="inline-block rounded-md border border-accent-cyan bg-accent-cyan px-6 py-3.5 font-mono text-sm font-semibold text-void transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(110,231,245,0.45)]"
      >
        {contact.email}
      </a>
    </section>
  );
}
