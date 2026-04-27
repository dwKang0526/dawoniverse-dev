export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string[];
  tech: string[];
  note?: string;
};

export const experiences: Experience[] = [
  {
    company: "Contix",
    role: "창업자 · 풀스택 개발자",
    period: "2026.03 – 현재",
    note: "인수인계 자동화 SaaS",
    description: [
      "Slack·이메일·파일 등 협업 데이터를 자동 수집·분류해 인수인계 리포트를 생성하는 SaaS 서비스 기획 및 개발",
      "규칙 기반 엔진으로 의사결정 흐름·이슈 자동 분류, AI 최종 리포트 출력",
      "300인 미만 기업 운영·관리팀 대상 파일럿 운영 및 유료 전환 검증 예정",
      "Slack 기반 MVP 개발 후 Gmail·Google Drive 연동 확장 예정",
    ],
    tech: ["Java", "Spring Boot", "React", "Slack API", "MySQL", "AWS"],
  },
  {
    company: "2Bee Dev Studio",
    role: "프리랜서 백엔드 개발자",
    period: "2025.09 – 현재",
    description: [
      "농수산물 유통 ERP 백엔드 기능 개선 및 신규 API 개발",
      "사방넷 Open API 연동으로 외부 상품 데이터 통합 및 DB 스키마 확장",
      "Cafe24 환경에서 AWS 인프라로 서버 이관 컨설팅 및 환경 설정",
    ],
    tech: ["Node.js", "Java", "MySQL", "AWS", "사방넷 API"],
  },
  {
    company: "㈜미르이즈",
    role: "백엔드 개발자 (계약직)",
    period: "2025.04 – 2025.09",
    note: "핀테크 · 공공 금융",
    description: [
      "서울 e세출 시스템의 성능 병목 구간 분석 및 쿼리 튜닝",
      "데이터센터 서버 이관 (UNIX → Linux, Oracle 19C, Java 11) 및 안정화",
      "세입·세출 대량 거래일 운영 대응 및 장애 처리",
      "월간 보고서 자동화 구축",
    ],
    tech: ["Java", "Oracle", "Linux", "Shell Script"],
  },
  {
    company: "파인원커뮤니케이션즈 (꿀스테이)",
    role: "백엔드 개발자",
    period: "2020.01 – 2023.11",
    note: "숙박 예약 플랫폼",
    description: [
      "숙박 예약 플랫폼의 핵심 도메인 API(상점·상품·포인트·평가·파일) 설계·개발·배포",
      "온다(ONDA) 등 제휴사 객실·상점 API 연동 및 중복 등록 방지 처리",
      "FCM·카카오 알림톡 등 외부 메시지 API 연동 및 배치 자동화 구현",
      "CMS·OwnerWeb 구축 — 쿠폰/요금제 관리, 정산·환불 정책, 제휴점 검색",
      "서버 헬스체크 및 예외 발생 시 Slack 알림 시스템 구축",
      "대규모 이벤트 기간 중 결제·예약 장애 대응 및 서비스 안정화",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "MyBatis",
      "JPA",
      "MySQL",
      "Redis",
      "FCM",
      "AWS",
      "Jenkins",
    ],
  },
];
