"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import { projects } from "@/data/projects";

const labelClass =
  "text-xs font-semibold uppercase tracking-[0.22em] text-primary-400";

function externalHref(url) {
  const u = (url ?? "").trim();
  if (!u) return undefined;
  if (/^https?:\/\//i.test(u)) return u;
  return `https://${u.replace(/^\/+/, "")}`;
}

const cardReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  }),
};

function ProjectCard({ project, index = 0 }) {
  const hasLive = Boolean(project.live?.trim());
  const githubHref = externalHref(project.github);
  const liveHref = externalHref(project.live);

  return (
    <motion.article
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-48px" }}
      variants={cardReveal}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/80 p-7 shadow-lg shadow-black/30 ring-1 ring-white/[0.04] transition-shadow duration-300 hover:border-slate-600 hover:shadow-xl hover:shadow-black/40"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
      />
      <h3 className="text-lg font-semibold tracking-tight text-slate-50">
        {project.title}
      </h3>
      <p className="mt-3.5 flex-1 text-sm leading-relaxed text-slate-400 sm:text-[0.9375rem] sm:leading-relaxed">
        {project.desc}
      </p>
      <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800 pt-6">
        {githubHref ? (
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[2.5rem] items-center justify-center rounded-xl border border-slate-600/90 bg-slate-800/80 px-4 text-sm font-semibold text-slate-100 transition-all duration-300 hover:border-primary-500/50 hover:bg-slate-800 hover:text-primary-200"
          >
            GitHub
          </a>
        ) : null}
        {hasLive && liveHref ? (
          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[2.5rem] items-center justify-center rounded-xl bg-gradient-to-b from-primary-500 to-primary-700 px-4 text-sm font-semibold text-white shadow-md shadow-primary-600/30 transition-all duration-300 hover:from-primary-400 hover:to-primary-600"
          >
            Live Demo
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-slate-800/80 bg-gradient-to-b from-slate-950 to-slate-900 py-24"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className={labelClass}>Projects</h2>
          <span
            className="mx-auto mt-4 block h-px w-12 bg-gradient-to-r from-transparent via-primary-500/60 to-transparent"
            aria-hidden
          />
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Production-style builds across ML, computer vision, and full-stack
            web systems.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 md:gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
