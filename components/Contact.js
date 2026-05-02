"use client";

import { motion } from "framer-motion";
import Container from "./Container";

const labelClass =
  "text-xs font-semibold uppercase tracking-[0.22em] text-primary-400";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-24"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className={labelClass}>Contact</h2>
          <span
            className="mx-auto mt-4 block h-px w-12 bg-gradient-to-r from-transparent via-primary-500/60 to-transparent"
            aria-hidden
          />
          <p className="mt-8 text-base leading-relaxed text-slate-400 sm:text-lg">
            Open to internships and collaborations.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-10 shadow-xl shadow-black/40 ring-1 ring-white/[0.04] backdrop-blur-sm sm:p-12"
          >
            <a
              href="mailto:kaviprakaash2310@gmail.com"
              className="block text-lg font-semibold text-slate-100 underline decoration-slate-600 decoration-2 underline-offset-4 transition duration-300 hover:text-primary-300 hover:decoration-primary-500/60"
            >
              kaviprakaash2310@gmail.com
            </a>

            <a
              href="tel:+919677344157"
              className="mt-6 block text-lg font-semibold tabular-nums tracking-wide text-slate-100 transition duration-300 hover:text-primary-300"
            >
              +91 96773 44157
            </a>

            <a
              href="https://github.com/kaviprakaash"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-slate-600/90 bg-slate-800/80 px-6 py-3.5 text-sm font-semibold text-slate-100 shadow-md transition-all duration-300 hover:border-primary-500/45 hover:bg-slate-800 hover:text-primary-200 sm:w-auto"
            >
              GitHub profile
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
