export default function Marquee() {
  const items = ["Build with intention", "Code with curiosity", "Ship with care"];
  const row = [...items, ...items].map((t, i) => (
    <span key={i} className="flex items-center gap-10 pr-10">
      {t} <span aria-hidden>✳</span>
    </span>
  ));
  return (
    <div className="overflow-hidden bg-brand py-4 font-mono text-sm uppercase tracking-widest text-white" aria-hidden>
      <div className="flex w-max animate-marquee whitespace-nowrap">{row}{row}</div>
    </div>
  );
}
