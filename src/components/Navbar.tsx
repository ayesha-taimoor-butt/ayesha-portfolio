"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills & 3D ERP", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#040711]/80 py-3 backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-gradient-to-br from-emerald-500/20 via-amber-500/20 to-slate-900 font-[family-name:var(--font-serif)] text-lg font-bold text-amber-300 shadow-lg shadow-emerald-500/10 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            AT
          </div>
          <div>
            <span className="block text-sm font-semibold tracking-wide text-white">
              Ayesha Taimoor Butt
            </span>
            <span className="block text-[11px] font-medium tracking-wider text-emerald-400 uppercase">
              Accounting &amp; Finance
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-amber-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/Ayesha_Taimoor_CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-300 transition-all hover:border-emerald-300 hover:bg-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/20"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-4 mt-3 rounded-2xl border border-white/10 bg-[#080d1d]/95 p-5 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-slate-200 hover:text-emerald-300"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/Ayesha_Taimoor_CV.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
