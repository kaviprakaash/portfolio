"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "./Container";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const btnPrimary =
  "inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-primary-500 to-primary-700 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_4px_20px_-4px_rgba(37,99,235,0.55)] transition-all duration-300 hover:from-primary-400 hover:to-primary-600 hover:shadow-[0_8px_28px_-6px_rgba(37,99,235,0.55)] active:scale-[0.98]";

const btnGhost =
  "inline-flex items-center justify-center rounded-xl border border-slate-600/80 bg-slate-800/60 px-6 py-3.5 text-sm font-semibold text-slate-100 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:border-slate-500 hover:bg-slate-800 active:scale-[0.98]";

const btnOutlineAccent =
  "inline-flex items-center justify-center rounded-xl border border-primary-500/35 bg-primary-950/50 px-6 py-3.5 text-sm font-semibold text-primary-200 shadow-sm transition-all duration-300 hover:border-primary-400/50 hover:bg-primary-900/40 active:scale-[0.98]";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden border-b border-slate-800/80 py-20 pt-32 md:pt-36"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 h-[min(90vw,520px)] w-[min(120vw,900px)] -translate-x-1/2 rounded-[100%] bg-gradient-to-b from-primary-600/25 via-indigo-600/10 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-10%] top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl md:right-[5%]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-5%] h-56 w-56 rounded-full bg-primary-600/10 blur-2xl"
        aria-hidden
      />

      <Container className="relative flex flex-col items-center text-center">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative mb-10"
        >
          <div
            className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary-500/30 via-slate-600/20 to-indigo-500/20 opacity-90 blur-md"
            aria-hidden
          />
          <div className="relative h-[7.5rem] w-[7.5rem] overflow-hidden rounded-full border-[3px] border-slate-700/90 shadow-[0_8px_40px_-10px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.06)] ring-1 ring-white/10 sm:h-36 sm:w-36">
            <Image
              src="/profile.png"
              alt="Kaviprakaash V R"
              fill
              className="object-cover object-top"
              sizes="144px"
              priority
            />
          </div>
        </motion.div>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-4xl text-[2rem] font-bold tracking-tight text-slate-50 sm:text-4xl md:text-[2.75rem] md:leading-[1.15]"
        >
          Kaviprakaash V R
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-4 text-lg font-semibold tracking-tight text-sky-200 sm:text-xl"
        >
          AI & Full Stack Developer
        </motion.p>

        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed"
        >
          Building real-world applications where machine learning meets
          full-stack engineering—focused on practical, intelligent systems.
        </motion.p>

        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-12 flex w-full max-w-xl flex-col gap-3 sm:mx-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center"
        >
          <a href="#projects" className={btnPrimary}>
            View Projects
          </a>
          <a
            href="https://github.com/kaviprakaash"
            target="_blank"
            rel="noopener noreferrer"
            className={btnGhost}
          >
            GitHub
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={btnOutlineAccent}
          >
            View Resume
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
