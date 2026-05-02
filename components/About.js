"use client";

import { motion } from "framer-motion";
import Container from "./Container";

const labelClass =
  "text-xs font-semibold uppercase tracking-[0.22em] text-primary-400";

export default function About() {
  return (
    <section className="scroll-mt-20 border-b border-slate-800/80 bg-slate-900 py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className={labelClass}>About</h2>
          <span
            className="mx-auto mt-4 block h-px w-12 bg-gradient-to-r from-transparent via-primary-500/60 to-transparent"
            aria-hidden
          />
          <p className="mt-8 text-lg font-medium leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed">
            Third-year Computer Science student specializing in Artificial
            Intelligence and Data Engineering. Experienced in building
            real-world applications combining machine learning and full-stack
            development. Passionate about solving practical problems using
            intelligent systems.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
