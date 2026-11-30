import { experiences, highlights } from "./data";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-28 md:px-24">
      <h2 className="mb-16 text-6xl font-semibold leading-[0.9] tracking-display md:text-8xl">
        Where I&apos;ve <span className="font-serif font-normal italic">contributed.</span>
      </h2>
      <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
        <ol className="border-l border-brand/40">
          {experiences.map((e) => (
            <li key={e.role + e.org} className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-brand" />
              <p className="font-mono text-sm text-brand">{e.period}</p>
              <h3 className="mt-1 text-2xl font-medium tracking-tighter">{e.role}, {e.org}</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/75">
                {e.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <div className="space-y-8 rounded-2xl bg-white p-8 shadow-[0_16px_40px_-15px_rgba(16,34,47,0.08)]">
          {highlights.map((h) => (
            <div key={h.label}>
              <h3 className="font-mono text-sm text-brand">{h.label}</h3>
              <ul className="mt-2 space-y-1">{h.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
