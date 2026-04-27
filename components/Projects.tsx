"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/data/projects";

function ProjectRow({ project, index, isInView }: {
  project: typeof projects[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="py-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-start group"
    >
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h3 className="text-lg font-semibold group-hover:text-foreground/70 transition-colors">
            {project.title}
          </h3>
          <span className="text-xs font-mono text-foreground/30">{project.role}</span>
        </div>
        <p className="text-foreground/60 text-sm mb-5 max-w-lg leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-mono px-2.5 py-1 border border-foreground/15 text-foreground/50"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-4 text-sm font-mono text-foreground/40">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub ↗
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Live ↗
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const workProjects = projects.filter((p) => p.group === "work");
  const sideProjects = projects.filter((p) => p.group === "side");

  return (
    <section id="projects" className="py-32 px-6 md:px-16 lg:px-32 border-t border-foreground/10">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-mono text-foreground/40 tracking-widest uppercase mb-16">
          Projects
        </p>

        {/* Selected Work */}
        <div className="mb-16">
          <p className="text-xs font-mono text-foreground/30 tracking-widest uppercase mb-2">
            Selected Work
          </p>
          <div className="flex flex-col divide-y divide-foreground/10">
            {workProjects.map((project, i) => (
              <ProjectRow key={project.title} project={project} index={i} isInView={isInView} />
            ))}
          </div>
        </div>

        {/* Side Projects */}
        <div>
          <p className="text-xs font-mono text-foreground/30 tracking-widest uppercase mb-2">
            Side Projects
          </p>
          <div className="flex flex-col divide-y divide-foreground/10">
            {sideProjects.map((project, i) => (
              <ProjectRow
                key={project.title}
                project={project}
                index={workProjects.length + i}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
