"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Over ons", href: "#over-ons" },
  { label: "Diensten", href: "#diensten" },
  { label: "Loxone", href: "#loxone" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f8f8f6]/95 backdrop-blur-md border-b border-[#e5e5e3]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-[#1a1a1a] text-lg font-bold tracking-[0.2em]">
          ELLECTIUM
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="mailto:jens@ellectium.be"
          className="hidden md:inline-flex items-center bg-[#2a2a2a] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#1a1a1a] transition-colors"
        >
          Vraag offerte aan
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 flex flex-col gap-1.5"
          aria-label="Menu"
        >
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-[#f8f8f6] border-t border-[#e5e5e3] px-6 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-[#6b6b6b] hover:text-[#1a1a1a]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:jens@ellectium.be"
            className="mt-1 bg-[#2a2a2a] text-white text-sm font-medium px-5 py-2.5 rounded-full text-center"
          >
            Vraag offerte aan
          </a>
        </div>
      )}
    </header>
  );
}
