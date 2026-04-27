"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm font-mono text-foreground/50 mb-4 tracking-widest uppercase">
          Backend Developer
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6">
          Dawon
          <br />
          Kang
        </h1>
        <p className="text-lg md:text-xl text-foreground/60 max-w-xl leading-relaxed">
          Java & Spring Boot 기반 백엔드 개발자.
          <br />
          예약 플랫폼, 공공 시스템, ERP 환경에서
          <br />
          API 개발 · 성능 개선 · 외부 연동 · 운영 안정화를 담당해왔습니다.
        </p>

        <div className="flex gap-6 mt-10">
          <a
            href="#projects"
            className="text-sm font-mono border border-foreground/20 px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors duration-200"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-sm font-mono text-foreground/50 hover:text-foreground transition-colors duration-200 flex items-center"
          >
            Contact →
          </a>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-6 md:left-16 lg:left-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-mono text-foreground/30 tracking-widest uppercase">scroll</span>
          <div className="w-px h-12 bg-foreground/20" />
        </div>
      </motion.div>
    </section>
  );
}
