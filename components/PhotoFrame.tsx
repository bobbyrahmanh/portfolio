"use client";
import { useState } from "react";
import { profile } from "./data";

// Letakkan fotomu di public/images/foto-bobby.png (rasio 4:5 paling pas).
export default function PhotoFrame() {
  const [ok, setOk] = useState(true);
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full bg-mist">
      <span className="absolute inset-0 grid place-items-center font-serif text-8xl italic text-brand/40">BH</span>
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={profile.photo} alt={`Foto ${profile.name}`} onError={() => setOk(false)}
          className="absolute inset-0 h-full w-full object-cover object-bottom" />
      )}
    </div>
  );
}
