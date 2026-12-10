"use client";
import { useEffect, useState } from "react";
import { acronym } from "@/lib/data";
export default function Acronym() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((x) => (x + 1) % acronym.length), 2600);
    return () => clearInterval(t);
  }, [auto]);
  const [letter, title, en, hi] = acronym[i];
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {acronym.map(([l, t], j) => (
          <span key={j} className="contents">
            {(j === 5 || j === 9) && <span className="w-6" />}
            <button aria-label={t} onMouseEnter={() => setI(j)} onClick={() => { setAuto(false); setI(j); }}
              className={`h-[1.4em] min-w-[1.25em] rounded-lg border-2 px-1 font-display text-4xl font-extrabold transition md:text-7xl
              ${j === i ? (l === "TECH" ? "-translate-y-1.5 border-brand bg-brand text-white" : "-translate-y-1.5 border-navy bg-navy text-white")
                        : `border-line bg-white ${l === "TECH" ? "text-brand" : "text-navy"}`}`}>{l}</button>
          </span>
        ))}
      </div>
      <div aria-live="polite" className="min-h-[150px] rounded-r-lg border-l-[5px] border-brand bg-sky px-7 py-6">
        <h3 className="mb-2 text-2xl font-bold">{letter} stands for {title}</h3>
        <p className="text-muted">{en}</p>
        <p className="mt-1 text-navy">{hi}</p>
      </div>
    </div>
  );
}
