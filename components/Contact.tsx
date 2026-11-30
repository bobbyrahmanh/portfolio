import { profile } from "./data";

export default function Contact() {
  return (
    <section id="contact" className="px-6 pt-28 text-center md:px-24">
      <h2 className="text-6xl font-semibold leading-[0.9] tracking-display md:text-8xl">
        Got an idea?<br /><span className="font-serif font-normal italic">Let&apos;s build it.</span>
      </h2>
      <p className="mx-auto mt-8 max-w-md text-ink/70">Ceritakan idemu, meski masih setengah jadi. Proyek terbaik biasanya mulai dari sana.</p>
      <a href={`mailto:${profile.email}`}
        className="mt-10 inline-flex items-center gap-6 bg-ink px-8 py-5 font-mono text-sm text-white transition-colors hover:bg-brand">
        {profile.email} <span aria-hidden>↗</span>
      </a>
      <footer className="mt-28 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 py-6 font-mono text-xs">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand font-serif text-sm italic text-white">B</span>
        <nav className="flex gap-6">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="#">Ke atas ↑</a>
        </nav>
        <span className="text-ink/60">{profile.name} · 2026</span>
      </footer>
    </section>
  );
}
