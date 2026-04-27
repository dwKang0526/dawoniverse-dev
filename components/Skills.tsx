"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/data/skills";

const levelStyle = {
  core: "text-foreground/90",
  experienced: "text-foreground/60",
  familiar: "text-foreground/40",
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 px-6 md:px-16 lg:px-32 border-t border-foreground/10">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-mono text-foreground/40 tracking-widest uppercase mb-16">
          Skills
        </p>

        <div className="flex flex-col gap-10">
          {skills.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grid grid-cols-[100px_1fr] md:grid-cols-[140px_1fr] gap-4 items-baseline"
            >
              <span className="text-xs font-mono text-foreground/30 tracking-widest uppercase pt-0.5">
                {group.label}
              </span>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`text-sm font-mono ${levelStyle[group.level]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
