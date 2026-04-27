export type Project = {
  title: string;
  role: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  group: "work" | "side";
};

export const projects: Project[] = [
  // Selected Work
  {
    group: "work",
    title: "꿀스테이 (숙박 예약 플랫폼)",
    role: "Backend Developer",
    description:
      "숙박 예약 플랫폼 백엔드 전반을 담당. 제휴 API 연동, 운영용 CMS 구축, 알림톡 배치 자동화, 이벤트 트래픽 장애 대응까지 수행.",
    tech: ["Java", "Spring Boot", "MySQL", "Redis", "AWS", "FCM"],
  },
  {
    group: "work",
    title: "시금고 세입·세출 시스템",
    role: "Backend Developer",
    description:
      "서울시 공공 금융 시스템 유지보수. 성능 병목 분석 및 쿼리 튜닝, UNIX → Linux 서버 이관 (Oracle 19C, Java 11), 대량 거래일 운영 대응.",
    tech: ["Java", "Oracle", "Linux", "Shell Script"],
  },
  {
    group: "work",
    title: "농수산물 유통 ERP",
    role: "Backend Developer / Infra Consultant",
    description:
      "농수산물 유통사 ERP 기능 개선. 사방넷 Open API 연동으로 외부 상품 데이터 통합, Cafe24 → AWS 서버 이관 컨설팅.",
    tech: ["Node.js", "Java", "MySQL", "AWS", "사방넷 API"],
  },
  // Side Projects
  {
    group: "side",
    title: "Lottery",
    role: "Full-Stack",
    description:
      "로또 번호 통계 및 다음 회차 예측 서비스. 공식 API 크롤링 후 빈도 분석, React로 차트 시각화.",
    tech: ["Spring Boot", "React", "MySQL", "Chart.js"],
    github: "https://github.com/dawonkang",
  },
  {
    group: "side",
    title: "Portfolio (dawoniverse.dev)",
    role: "Frontend",
    description: "현재 보고 계신 이 사이트. Next.js + Framer Motion으로 제작.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demo: "https://dawoniverse.dev",
  },
];
