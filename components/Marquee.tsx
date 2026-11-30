import { profile } from "./data";

export default function Marquee() {
  const items = profile.skills;
  const row = [...items, ...items].map((skill, i) => (
    <span key={i} className="flex items-center pr-12">
      {skill}
    </span>
  ));

  return (
    <div
      id="skills"
      aria-label="Tech Stack"
      className="scroll-mt-24 overflow-hidden bg-brand py-4 font-sans text-sm font-medium uppercase tracking-widest text-white"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row}
        {row}
      </div>
    </div>
  );
}
