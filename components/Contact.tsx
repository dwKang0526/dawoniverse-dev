"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      className="py-32 px-6 md:px-16 lg:px-32 border-t border-foreground/10"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-xl"
      >
        <p className="text-xs font-mono text-foreground/40 tracking-widest uppercase mb-8">
          Contact
        </p>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Let&apos;s Work Together</h2>
        <p className="text-foreground/60 mb-10 leading-relaxed">
          백엔드 개발, 운영 시스템 개선, 외부 API 연동, 서버 이관 관련 협업을
          환영합니다.
          <br />
          프로젝트 문의는 이메일 또는 GitHub를 통해 연락 주세요.
        </p>

        <div className="flex flex-col gap-4 font-mono text-sm">
          <a
            href="mailto:dwkang0526@gmail.com"
            className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors group"
          >
            <span className="text-foreground/30 group-hover:text-foreground/60 transition-colors">
              Email
            </span>
            <span className="border-b border-foreground/20 group-hover:border-foreground/60 transition-colors">
              dwkang0526@gmail.com
            </span>
          </a>
          <a
            href="https://github.com/dawonkang"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors group"
          >
            <span className="text-foreground/30 group-hover:text-foreground/60 transition-colors">
              GitHub
            </span>
            <span className="border-b border-foreground/20 group-hover:border-foreground/60 transition-colors">
              github.com/dawonkang
            </span>
          </a>
        </div>
      </motion.div>

      <div className="mt-24 pt-8 border-t border-foreground/10">
        <p className="text-xs font-mono text-foreground/30">
          © 2026 Dawon Kang. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </section>
  );
}
