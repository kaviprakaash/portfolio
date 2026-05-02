"use client";

import { motion } from "framer-motion";
import Container from "./Container";

const labelClass =
  "text-xs font-semibold uppercase tracking-[0.22em] text-primary-400";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-slate-800/80 bg-slate-900 py-24"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className={labelClass}>Experience</h2>
          <span
            className="mx-auto mt-4 block h-px w-12 bg-gradient-to-r from-transparent via-primary-500/60 to-transparent"
            aria-hidden
          />
          <p className="mx-auto mt-8 max-w-2xl text-base text-slate-400 sm:text-lg">
            Internships and applied learning in data science and AI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-900 to-slate-950 p-9 shadow-xl shadow-black/40 ring-1 ring-white/[0.04] md:p-11"
        >
          <div
            className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary-400 to-indigo-500"
            aria-hidden
          />
          <div className="pl-5 sm:pl-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
                  Data Science Intern
                </h3>
                <p className="mt-1.5 text-base font-semibold text-primary-400">
                  MilesEducation
                </p>
              </div>
              <p className="mt-2 shrink-0 text-sm font-medium tabular-nums text-slate-500 sm:mt-1 sm:text-right">
                Feb 2025 – Apr 2025
              </p>
            </div>
            <p className="mt-7 text-base leading-relaxed text-slate-400 md:text-[1.0625rem] md:leading-relaxed">
              Worked on machine learning, Tableau dashboards, and neural
              networks. Delivered an AI-based gesture-controlled mouse system,
              combining practical ML with a polished user-facing prototype.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
