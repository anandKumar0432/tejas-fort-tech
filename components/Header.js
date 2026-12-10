"use client";
import { useState } from "react";
const links = [["#services", "All Services"], ["#schools", "For Schools"], ["#software", "Software"], ["#training", "Student Training"], ["#about", "About"], ["#contact", "Contact"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-extrabold text-navy">
          <img src="/logo.png" alt="Tejas Fort Tech logo" className="h-11 mix-blend-multiply" />Tejas Fort Tech
        </a>
        <button className="text-3xl text-navy lg:hidden" aria-label="Open menu" onClick={() => setOpen(!open)}>☰</button>
        <ul className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[72px] flex-col gap-4 border-b border-line bg-paper px-[4%] py-5 lg:static lg:flex lg:flex-row lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}>
          {links.map(([h, t]) => (<li key={h}><a href={h} onClick={() => setOpen(false)} className="font-medium hover:text-brand">{t}</a></li>))}
        </ul>
        <a href="#contact" className="btn hidden lg:inline-block">Book a free demo</a>
      </div>
    </header>
  );
}
