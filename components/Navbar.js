"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "./Container";

const links = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] backdrop-blur-xl backdrop-saturate-150">
      <Container className="flex h-16 items-center justify-between md:h-[4.25rem]">
        <a
          href="#home"
          className="text-[0.9375rem] font-semibold tracking-tight text-slate-100 transition-opacity duration-300 hover:opacity-80"
          onClick={() => setOpen(false)}
        >
          Kaviprakaash V R
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-400 transition-all duration-300 hover:bg-slate-800/90 hover:text-slate-100"
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl p-2.5 text-slate-300 transition-colors duration-300 hover:bg-slate-800 md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-800 bg-slate-950/98 backdrop-blur-xl md:hidden"
          >
            <Container className="flex flex-col gap-0.5 py-4">
              {links.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-300 hover:bg-slate-800/80 hover:text-primary-300"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
