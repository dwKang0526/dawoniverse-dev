"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/data/experience";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 px-6 md:px-16 lg:px-32 border-t border-foreground/10">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-mono text-foreground/40 tracking-widest uppercase mb-16">
          Experience
        </p>

        <div className="flex flex-col gap-16">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 md:gap-12"
            >
              <div>
                <p className="text-sm font-mono text-foreground/40">{exp.period}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <div className="flex items-center gap-3 mt-1 mb-6">
                  <p className="text-foreground/50">{exp.company}</p>
                  {exp.note && (
                    <span className="text-xs font-mono text-foreground/30 border border-foreground/15 px-2 py-0.5">
                      {exp.note}
                    </span>
                  )}
                </div>
                <ul className="flex flex-col gap-2">
                  {exp.description.map((item, j) => (
                    <li key={j} className="text-foreground/70 text-sm flex gap-3">
                      <span className="text-foreground/30 mt-1">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-6">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 border border-foreground/15 text-foreground/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
