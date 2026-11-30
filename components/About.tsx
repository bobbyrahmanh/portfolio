import PhotoFrame from "./PhotoFrame";
import { profile } from "./data";

export default function About() {
  return (
    <section id="about" className="bg-brand px-6 py-28 text-white md:px-24">
      <div className="grid items-center gap-16 md:grid-cols-[1fr_1.2fr]">
        <PhotoFrame />
        <div>
          <h2 className="text-6xl font-semibold leading-[0.9] tracking-display md:text-8xl">
            Hi, I&apos;m <span className="font-serif font-normal italic">Bobby.</span>
          </h2>
          <div className="mt-8 max-w-xl space-y-4 text-lg text-white/90">
            <p>Saya mahasiswa Ilmu Komputer Universitas Gadjah Mada dan software engineer yang suka mengubah masalah yang berantakan menjadi sesuatu yang rapi dan berguna.</p>
            <p>Saya mengerjakan web, data, dan NLP, dan paling senang ketika kode yang saya tulis benar-benar dipakai orang.</p>
          </div>
          <ul id="skills" className="mt-8 flex flex-wrap gap-2 scroll-mt-24">
            {profile.skills.map((s) => (
              <li key={s} className="rounded-full border border-white/40 px-4 py-1.5 font-mono text-sm">{s}</li>
            ))}
          </ul>
          <a href={profile.github} target="_blank" rel="noreferrer"
            className="mt-10 inline-block border-b border-white pb-1 font-mono text-sm hover:opacity-80">GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}
