"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 px-6 md:px-16 lg:px-32">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <p className="text-xs font-mono text-foreground/40 tracking-widest uppercase mb-8">
          About
        </p>
        <p className="text-2xl md:text-3xl font-light leading-relaxed text-foreground/80">
          Java와 Spring Boot 기반으로 약 5년간 백엔드를 개발해왔습니다.
          숙박 예약 플랫폼, 공공 금융 시스템, 유통 ERP 프로젝트에서
          RESTful API 개발, 성능 개선, 외부 연동, AWS 운영 및 서버 이관을 경험했습니다.
          현재는 백엔드를 중심으로 서비스 전반을 다룰 수 있는 개발자로 확장하고 있습니다.
        </p>
        <div className="mt-12 flex flex-col gap-4 text-sm font-mono text-foreground/50">
          <div className="flex gap-4">
            <span className="w-24 text-foreground/30">Location</span>
            <span>Seoul, Korea</span>
          </div>
          <div className="flex gap-4">
            <span className="w-24 text-foreground/30">Focus</span>
            <span>Backend · API · Infra · Performance</span>
          </div>
          <div className="flex gap-4">
            <span className="w-24 text-foreground/30">Education</span>
            <span>Cloud Engineering School (멋쟁이사자처럼), 2024</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
