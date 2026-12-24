export interface TechStack {
  category: "frontend" | "backend" | "devops" | "testing" | "ide";
  name: string;
  version?: string;
}

export interface Metric {
  label: string;
  value: string;
  description?: string;
}

export interface Troubleshooting {
  problem: string;
  solution: string;
  impact: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  image: {
    src: string;
    width: number;
    height: number;
  }[];
  period: {
    start: string;
    end: string | "Present" | "현재";
  };
  techStack: TechStack[];
  summary: string;
  troubleshooting: Troubleshooting[];
  layout?: "landscape" | "portrait";
  metrics: Metric[];
  links?: {
    github?: string;
    demo?: string;
    document?: string;
  };
  year: string;
  madeAt?: string;
  isFeatured?: boolean;
}

export type EmploymentType = "fulltime" | "freelance";

export interface Career {
  company: string;
  role: string;
  employmentType?: EmploymentType;
  period: string;
  description: string;
  achievements: string[];
  skills: string[];
  link?: string;
  groupLinks?: Record<string, string>;
  projectSkills?: Record<string, string[]>;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    tagline: string;
    aboutMe: string;
    github: string;
    email: string;
    resume: string;
  };
  careers: Career[];
  projects: Project[];
  skills: SkillCategory[];
}

export const PORTFOLIO_DATA_KO: PortfolioData = {
  "profile": {
    "name": "김현욱",
    "role": "프론트엔드 개발자",
    "tagline": "웹 환경에서 접근성 높고 완성도 높은 사용자 경험을 만듭니다.",
    "aboutMe": "**디자인과 확장성 있는 엔지니어링의 교차점**에서 클린하고 시맨틱한 코드를 작성하며, 훌륭한 UX를 완성하는 미세한 디테일에 가치를 두는 프론트엔드 엔지니어입니다.\n\n이전에는 **잡코리아(현 웍스피어) FE플랫폼 팀**에서 동적 메뉴 엔진 설계, 접근 제어 등 팀 내 **공통 플랫폼 레이어 설계 및 구축**을 했습니다. 또한 **잡코리아 핵심 도메인의 대규모 리뉴얼 퍼블리싱 및 마크업 구조 개선**을 했으며, STOMP 프로토콜과 지수 백오프 자동 복구 알고리즘을 결합한 **고가용성 AI 채팅 아키텍처**를 구현했습니다.\n\n더불어 파트너십 서비스인 **토스알바 연동**을 위한 서버리스 API Gateway/Lambda 연동 인프라 구축을 담당했으며, 하나은행, 알바몬, 게임잡 등 대형 트래픽 서비스의 **웹 표준/웹 접근성 인증마크 획득 대응**과 마크업 표준화를 전담했습니다. 스타트업부터 대기업 플랫폼에 이르는 다양한 크로스 브라우징 및 표준화 경험을 갖추고 있습니다.\n\n개발 외적인 시간에는 최신 웹 명세를 탐독하거나 새로운 UI 컨셉을 리서치하며 충전의 시간을 보냅니다.",
    "github": "https://github.com/cooolpower",
    "email": "developerjameskim@gmail.com",
    "resume": "/resume.pdf"
  },
  "careers": [
    {
      "company": "인스플래닛",
      "employmentType": "freelance",
      "role": "Frontend Developer",
      "period": "2026.10 - 2026.11",
      "description": "**대한항공 Crewlink 사내 승무원 업무 시스템**의 Next.js 기반 프론트엔드 리뉴얼을 담당하며, 레거시 업무 프로그램의 **WebUI 전환**과 신규 신청·승인 시스템 구축을 진행하고 있습니다.",
      "link": "https://www.unknown.co.kr",
      "groupLinks": {
        "대한항공 Crewlink 리뉴얼": ""
      },
      "achievements": [
        "[대한항공 Crewlink 리뉴얼] **Next.js, React 기반 사내 승무원 업무 시스템 프론트엔드 리뉴얼** 개발",
        "[대한항공 Crewlink 리뉴얼] **FAQ 및 Document 통합 관리 기능** 구현 및 **사용자·관리자 권한별 UI 분기** 설계",
        "[대한항공 Crewlink 리뉴얼] **English Lounge 강좌 신청** 및 **관리자 강좌 관리 기능** 개발",
        "[대한항공 Crewlink 리뉴얼] **주차 보조비 신청 시스템 WebUI 전환** 및 **신청·승인 프로세스** 구현",
        "[대한항공 Crewlink 리뉴얼] **조조심야 교통비 신청 시스템 신규 구축** 및 **영수증 OCR 연계 UI** 구현",
        "[대한항공 Crewlink 리뉴얼] **PC / Tablet / Mobile 환경별 반응형 UI** 및 화면 구조 개선",
        "[대한항공 Crewlink 리뉴얼] **AI 개발 도구(Kiro)를 활용한 개발 프로세스 도입**으로 구현 생산성 개선"
      ],
      "skills": [
        "scss",
        "js",
        "react",
        "next",
        "typescript",
        "git",
        "github",
        "figma",
        "kiro",
        "web standards",
        "web accessibility"
      ],
      "projectSkills": {
        "대한항공 Crewlink 리뉴얼": ["Next.js", "React", "TypeScript", "SCSS", "Responsive UI", "OCR", "RBAC", "Kiro"]
      }
    },
    {
      "company": "잡코리아 (현 웍스피어)",
      "employmentType": "fulltime",
      "role": "Frontend Developer",
      "period": "2024.05 - 2026.01",
      "description": "공통 UI 라이브러리 설계를 통한 **플랫폼 레벨 기여**와 포인트·채팅 **운영 관리 CMS 구축**을 이끌었으며, 고가용성 **실시간 AI 채팅** 시스템 개발 및 **외부 파트너십 API 연동** 인프라 구축을 주도했습니다.",
      "link": "https://www.jobkorea.co.kr",
      "groupLinks": {
        "공통 헤더 컴포넌트": "https://www.jobkorea.co.kr",
        "잡코리아 리뉴얼": "https://web.archive.org/web/20191224224437/https://www.jobkorea.co.kr/",
        "알바몬 AI 채팅": "https://chat-front.albamon.com/personal/2/chat-list",
        "토스 Open API (토스알바)": "https://alba.toss.im",
        "잡코리아 Point CMS 개발": "",
        "잡코리아 Chat CMS 개발": ""
      },
      "achievements": [
        "[토스 Open API (토스알바)] **AWS API Gateway + Lambda 서버리스 아키텍처 설계** 및 **내부 데이터 모델 재정의 및 응답 가공 로직 구현**",
        "[토스 Open API (토스알바)] **Bearer Token 인증 및 요청 검증 로직 구현**을 통한 무한 확장성과 100% 안정성 확보",
        "[알바몬 AI 채팅] **WebSocket 기반의 AI 채팅 UI 아키텍처 설계** 및 **실시간 메시지 상태 동기화 로직 구현**",
        "[알바몬 AI 채팅] **지수 백오프(Exponential Backoff) 자동 재연결** 및 **낙관적 업데이트(Optimistic Updates)**를 적용하여 사용자 체감 지연 시간 단축",
        "[알바몬 AI 채팅] **모바일 브라우저 슬립 상태 복구 시 데이터 유실 방지**를 위한 세션 관리 로직 설계",
        "[잡코리아 Point CMS 개발] **Next.js 및 TypeScript 기반 포인트(비즈머니) 관리 CMS 프론트엔드** 설계 및 개발",
        "[잡코리아 Point CMS 개발] **AG Grid 기반 광고 예산, 결제 및 환불 내역 관리 시스템** 구현과 **조건별 데이터 검색 및 조회** 기능 개발",
        "[잡코리아 Point CMS 개발] **TanStack Query 기반 서버 상태 관리 및 API 연동**을 통한 포인트 지급, 결제 내역 및 환불 관리 기능 구현",
        "[잡코리아 Point CMS 개발] **환불 1·2차 승인 프로세스** 및 승인·반려 상태에 따른 관리 기능 구현",
        "[잡코리아 Point CMS 개발] **React Hook Form 기반 포인트 지급 입력 폼** 및 유효성 검증 로직 구현",
        "[잡코리아 Point CMS 개발] **성과형 광고 예산 모니터링** 및 관리자 권한에 따른 **광고 중지 기능** 개발",
        "[잡코리아 Point CMS 개발] **일별·월별 포인트 적립·사용·환불·소멸 통계 조회** 및 **엑셀 다운로드** 기능 구현",
        "[잡코리아 Chat CMS 개발] **Next.js 및 TypeScript 기반 채팅 서비스 운영 관리 CMS 프론트엔드** 설계 및 개발",
        "[잡코리아 Chat CMS 개발] **AG Grid 기반 채팅방 및 신고 내역 관리 시스템** 구현, **회원 유형·기간·아이디별 검색 및 데이터 조회** 기능 개발",
        "[잡코리아 Chat CMS 개발] **TanStack Query 기반 서버 상태 관리 및 API 연동**, 채팅 메시지 **무한 스크롤 및 페이지네이션** 구현",
        "[잡코리아 Chat CMS 개발] **개인정보 보호를 위한 회원 이름·연락처 마스킹 해제** 및 **개인정보 열람 확인 절차** 구현",
        "[잡코리아 Chat CMS 개발] **서비스별 채팅 금칙어 등록·수정·삭제** 및 실서버 반영 기능 개발",
        "[잡코리아 Chat CMS 개발] **메인 및 서브 서비스별 대표 채널 관리 기능** 구현",
        "[잡코리아 Chat CMS 개발] **채팅방 개설 추이, 유입 경로 및 회원 연령별 통계 대시보드**와 **엑셀 다운로드** 기능 개발",
        "[공통 헤더 컴포넌트] **Next.js 및 TypeScript 기반의 전사 공통 헤더 및 GNB 컴포넌트 설계**로 UI 일관성 확보 및 협업 표준화",
        "[공통 헤더 컴포넌트] **Admin 시스템 연동 메뉴 관리 구조 설계** 및 **RBAC(역할 기반 접근 제어) 동적 렌더링 구현**",
        "[공통 헤더 컴포넌트] **Zustand 활용 전역 네비게이션 상태 관리 및 AWS S3 활용 히스토리 관리/보안 접근** 최적화",
        "[잡코리아 리뉴얼] **메인, 검색, 공고 등 핵심 도메인 UI 구조 전면 리뉴얼** 및 **반응형 웹(SCSS) 최적화**",
        "[잡코리아 리뉴얼] **레거시 jQuery 코드를 React 기반 컴포넌트로 점진적 마이그레이션** 및 **Lighthouse 지표 기반 성능 최적화**",
        "[잡코리아 리뉴얼] **웹 접근성 가이드를 준수하는 시맨틱 마크업 설계**로 검색 엔진 최적화(SEO) 강화"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "react",
        "next",
        "typescript",
        "git",
        "github",
        "jira",
        "confluence",
        "figma",
        "vscode",
        "web standards",
        "web accessibility",
        "lighthouse",
        "performance optimization",
        "aws lambda",
        "api gateway",
        "websocket",
        "stomp",
        "vanilla-extract",
        "zustand",
        "tanstack query",
        "react hook form",
        "ag grid",
        "day.js",
        "gitlab",
        "cursor",
        "slack"
      ],
      "projectSkills": {
        "토스 Open API (토스알바)": ["AWS API Gateway", "AWS Lambda", "Serverless", "Security", "REST API"],
        "알바몬 AI 채팅": ["React", "WebSocket", "STOMP", "Zustand", "UX Optimization"],
        "잡코리아 Point CMS 개발": ["Next.js (App Router)", "TypeScript", "TanStack Query", "React Hook Form", "AG Grid Community", "Day.js"],
        "잡코리아 Chat CMS 개발": ["Next.js (App Router)", "TypeScript", "TanStack Query", "AG Grid Community", "Day.js", "react-intersection-observer"],
        "공통 헤더 컴포넌트": ["Next.js", "TypeScript", "Zustand", "AWS S3", "RBAC"],
        "잡코리아 리뉴얼": ["React", "jQuery", "SCSS", "Lighthouse", "SEO", "Web Accessibility"]
      }
    },
    {
      "company": "(주)키스템프그룹",
      "employmentType": "freelance",
      "role": "Web Publisher",
      "period": "2016.02 - 2016.07",
      "description": "대규모 채용 플랫폼 잡코리아의 핵심 도메인 리뉴얼 퍼블리싱 및 모듈 구조 마이그레이션을 담당했습니다.",
      "link": "https://www.jobkorea.co.kr",
      "groupLinks": {
        "잡코리아 리뉴얼": "https://web.archive.org/web/20191224224437/https://www.jobkorea.co.kr/"
      },
      "achievements": [
        "[잡코리아 리뉴얼] **메인, 검색, 공고, 이력서, 원픽, 기업회원 등 핵심 도메인 UI 구조 전면 리뉴얼** 및 반응형 웹(SCSS) 최적화",
        "[잡코리아 리뉴얼] **레거시 jQuery 코드를 분석하고 Vanilla JS를 사용하여 모듈 구조로 마이그레이션** 수행",
        "[잡코리아 리뉴얼] **Lighthouse 진단 지표 바탕 이미지 최적화 및 코드 스플리팅**을 통한 성능 지표 개선",
        "[잡코리아 리뉴얼] **웹 접근성 가이드를 준수하는 시맨틱 마크업 설계**로 검색 엔진 최적화(SEO) 강화"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "jquery",
        "cross browsing",
        "photoshop",
        "illustrator",
        "scss"
      ]
    },
    {
      "company": "혜안",
      "employmentType": "freelance",
      "role": "Web Publisher",
      "period": "2015.09 - 2015.12",
      "description": "국민안전처 대국민 서비스 포털의 웹 접근성 및 품질인증마크 획득 대응을 진행했습니다.",
      "achievements": [
        "[국민안전처 인증마크획득] **국가 공인 웹 접근성 품질인증마크 획득**을 위한 가이드라인 진단 및 보완 대책 수립",
        "[국민안전처 인증마크획득] **시맨틱 마크업 설계, 키보드 접근성 보장, IR 기법 및 대체 텍스트 적용** 등 마크업 개발"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "jquery"
      ]
    },
    {
      "company": "(주)에이매스컨설팅",
      "employmentType": "fulltime",
      "role": "Web Publisher",
      "period": "2015.07 - 2015.08",
      "description": "이지웰복지관 포털의 웹 표준화 프레임워크 설계 및 웹 접근성 품질인증마크 획득 대응을 담당했습니다.",
      "achievements": [
        "[이지웰복지관 웹표준화 작업] **크로스 브라우징 및 호환성 확보**를 위한 웹 표준 마크업 개발",
        "[이지웰복지관 웹표준화 작업] **웹 접근성 품질인증마크 신규 획득 대응** 및 장애인/고령자 접근성 최적화 마크업 보완",
        "[이지웰복지관 웹표준화 작업] **공통 UI 컴포넌트 마크업 및 가이드라인 수립** 및 **KWCAG 기준 UI 인터랙션 스크립트 최적화**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "jquery"
      ]
    },
    {
      "company": "(주)센트비젼",
      "employmentType": "fulltime",
      "role": "Web Publisher",
      "period": "2014.10 - 2015.04",
      "description": "모바일 앱 하이브리드 웹뷰 환경 및 고도화된 웹 서비스 플랫폼의 반응형 UI 개발을 진행했습니다.",
      "achievements": [
        "[Dongik9 모바일 앱] **모바일 앱 하이브리드 웹뷰 최적화 UI 퍼블리싱** 및 해상도 파편화 대응 반응형 UI 설계",
        "[WithUsIMC] **웹사이트 신규 구축에 따른 크로스 브라우징 가이드라인 수립** 및 주요 UI/UX 화면 퍼블리싱",
        "[SHAREBLING Version2] **SHAREBLING 고도화에 따른 신규 서비스 화면 개발 및 컴포넌트 구조 최적화** 수행",
        "[SHAREBLING Version2] **운영 효율성 향상을 위한 마크업 가이드라인 정립** 및 웹 표준 준수를 통한 유지보수 생산성 강화"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "responsive design",
        "mobile optimization",
        "jquery",
        "photoshop",
        "illustrator"
      ]
    },
    {
      "company": "톰앤래빗",
      "employmentType": "fulltime",
      "role": "Web Publisher",
      "period": "2014.05 - 2014.08",
      "description": "SHAREBLING Version1 초기 구축 및 크로스 브라우징 표준 설계를 리드했습니다.",
      "achievements": [
        "[SHAREBLING Version1] **SHAREBLING 플랫폼 초기 런칭 전체 서비스 UI/UX 퍼블리싱** 및 핵심 화면 개발 구조 설계",
        "[SHAREBLING Version1] **반응형 웹 레이아웃 구현 및 주요 브라우저별 크로스 브라우징 가이드라인 적용**",
        "[SHAREBLING Version1] **재사용 가능 공통 UI 컴포넌트 마크업 구조 설계 및 템플릿화**로 중복 최소화"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "cross browsing",
        "responsive design",
        "jquery",
        "photoshop",
        "illustrator"
      ]
    },
    {
      "company": "MedBirdie",
      "employmentType": "fulltime",
      "role": "Web Publisher (Overseas Experience)",
      "period": "2013.02 - 2014.02",
      "description": "홍콩 정부 발주 공공 프로젝트 및 글로벌 교육 e-book, 잡지 서비스 UI/UX 퍼블리싱 설계를 담당했습니다.",
      "groupLinks": {
        "KEYPAD 사이트 리뉴얼":"https://web.archive.org/web/20130808061820/http://www.keypad.com.hk/#"
      },
      "achievements": [
        "[홍콩 내 중고등학생용 e-book] **홍콩 정부 발주 초1~고3 교육 콘텐츠 대상 e-book 플랫폼 UI/UX 퍼블리싱 총괄 개발**",
        "[Telitelo project] **홍콩 정부 발주 GIS/지도 기반 서비스 주요 화면 UI 퍼블리싱** 및 jQuery 기반 dynamic UI 인터랙션 구현",
        "[KEYPAD 사이트 리뉴얼] **인디자인 지면 매거진 레이아웃 아키텍처를 웹 스크린에 정교하게 구현** 및 반응형 웹 그리드 설계",
        "[YouDrumIDrum] **서비스 신규 런칭에 따른 초기 UI/UX 퍼블리싱 구조 설계** 및 공통 컴포넌트 템플릿 개발",
        "[한국헤어] **브랜드 웹사이트 구축을 위한 UI/UX 화면 개발** 및 크로스 브라우징 마크업 구현",
        "[Althy Clinic] **클리닉 브랜드 웹사이트 구축을 위한 UI/UX 화면 개발** 및 웹 표준 가이드라인 마크업 설계"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "performance optimization",
        "jquery",
        "photoshop",
        "illustrator",
        "indesign"
      ]
    },
    {
      "company": "Netrue Consulting Group",
      "employmentType": "fulltime",
      "role": "Web Publisher",
      "period": "2011.01 - 2012.10",
      "description": "하나은행 대고객 웹 서비스 인프라의 전반적인 웹 표준화 가이드라인 수립 및 고도화 마크업 작업을 수행했습니다.",
      "link": "https://www.hanabank.com",
      "groupLinks": {
        "하나은행 운영, 표준화 작업": "https://www.hanabank.com"
      },
      "achievements": [
        "[하나은행 운영, 표준화 작업] **금융권 사이트 필수 요건인 국가 공인 웹 접근성(WA) 가이드라인 준수 및 인증마크 획득**",
        "[하나은행 운영, 표준화 작업] **I-ON CMS 솔루션 기반 환경에서 대규모 금융 도메인 데이터의 안정적인 동적 레이아웃 UI 구현**",
        "[하나은행 운영, 표준화 작업] **각기 다른 사용자 환경에 대응하기 위한 주요 웹 브라우저별 크로스 브라우징 최적화**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "cross browsing",
        "jquery",
        "ion-cms",
        "photoshop",
        "illustrator"
      ]
    },
    {
      "company": "하나은행",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2010.09 - 2011.01",
      "description": "하나은행 웹 표준 가이드라인 수립 및 대고객 채널 운영을 프리랜서로 수행했습니다.",
      "link": "https://www.hanabank.com",
      "groupLinks": {
        "하나은행 운영, 표준화 작업": "https://www.hanabank.com"
      },
      "achievements": [
        "[하나은행 운영, 표준화 작업] **전반적인 웹 표준화 가이드라인 수립 및 고도화 마크업 작업 수행**",
        "[하나은행 운영, 표준화 작업] **I-ON CMS 기반 환경의 동적 레이아웃 UI 구현 및 크로스 브라우징 대응**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "cross browsing",
        "jquery",
        "ion-cms",
        "photoshop",
        "illustrator"
      ]
    },
    {
      "company": "R’s Company",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2010.05 - 2010.05",
      "description": "엔터테인먼트 아티스트 공식 홈페이지 신규 구축을 진행했습니다.",
      "achievements": [
        "[로티플스카이 공식 홈페이지] **공식 홈페이지 신규 구축을 위한 UI/UX 화면 개발 및 웹 표준 마크업 구현**",
        "[로티플스카이 공식 홈페이지] **비주얼 중심의 콘텐츠 레이아웃 설계 및 주요 브라우저별 크로스 브라우징 최적화**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "photoshop"
      ]
    },
    {
      "company": "의료기관 브랜드 포털",
      "employmentType": "freelance",
      "role": "Web Designer & Publisher (Freelancer)",
      "period": "2009.11 - 2009.11",
      "description": "다수의 병원 및 의료기관 브랜드 웹사이트 신규 구축 및 UI 퍼블리싱을 수행했습니다.",
      "achievements": [
        "[윌스치과 본앤본병원 스마일신경외과] **의료기관 브랜드 웹사이트 신규 구축 및 UI 퍼블리싱 개발 수행**",
        "[윌스치과 본앤본병원 스마일신경외과] **Flash CS3 기반의 인터랙티브 모션 UI 구현 및 콘텐츠 접근성 최적화**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash"
      ]
    },
    {
      "company": "Paran",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2009.05 - 2009.05",
      "description": "포털 플랫폼 Paran.com 내 웹채팅 서비스 화면을 구축했습니다.",
      "achievements": [
        "[Paran.com 웹채팅 코딩] **Paran.com 내 웹채팅 서비스 화면 구축 및 실시간 채팅 마크업 작업**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards"
      ]
    },
    {
      "company": "온비넷",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2008.09 - 2008.09",
      "description": "기업 웹사이트 신규 런칭에 따른 전체 서비스 UI/UX 퍼블리싱 개발을 진행했습니다.",
      "achievements": [
        "[온비넷] **전체 서비스 UI/UX 퍼블리싱 개발 및 핵심 페이지 구조 설계**",
        "[온비넷] **Flash CS3 활용 동적 비주얼 요소 구현으로 사용자 경험 및 몰입도 강화**",
        "[온비넷] **안정적인 서비스를 위한 소스 코드 구조 개선 및 크로스 브라우징 최적화**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash"
      ]
    },
    {
      "company": "All F",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2008.01 - 2008.04",
      "description": "올에프 플랫폼 및 국회의원 이벤트페이지 UI 퍼블리싱 작업을 수행했습니다.",
      "achievements": [
        "[올에프사이트Admin/Main/Sub페이지 코딩] **올에프 플랫폼 메인, 서브 페이지 및 Admin 시스템 전반의 UI 퍼블리싱**",
        "[올에프사이트Admin/Main/Sub페이지 코딩] **반복되는 UI 요소 관리를 위한 공통 레이아웃 템플릿 구조 설계**",
        "[국회의원 이벤트페이지 코딩] **국회의원 이벤트 웹페이지 UI 퍼블리싱 및 안정적인 마크업 빌드 호환성 검증**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards"
      ]
    },
    {
      "company": "미래에셋",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2007.12 - 2007.12",
      "description": "미래에셋 금융 그룹 베트남 지사 공식 웹사이트 구축을 수행했습니다.",
      "achievements": [
        "[미래에셋 베트남지사] **베트남 지사 공식 웹사이트 구축을 위한 UI/UX 퍼블리싱 전담**",
        "[미래에셋 베트남지사] **베트남어 다국어 적용 시 성조/텍스트 확장으로 인한 레이아웃 깨짐 방지 방어 코딩**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "cross browsing",
        "photoshop"
      ]
    },
    {
      "company": "(주)비이티에이치이",
      "employmentType": "fulltime",
      "role": "Web Designer & Publisher",
      "period": "2007.02 - 2007.08",
      "description": "다수의 한의원 및 성형외과 브랜드 웹사이트 구축에 참여하여 모션 UI와 렌더링 최적화를 전담했습니다.",
      "achievements": [
        "[로담한의원] **병원 브랜드 웹사이트 구축 및 Flash MX 기반 상단 dynamic 메뉴 모션 UI 구현**",
        "[반룡암센터] **테이블 레이아웃과 CSS 설계를 통한 웹 브라우저 화면 깨짐 방지 및 레이아웃 안정성 확보**",
        "[123한의원 리뉴얼] **한의원 웹사이트 전면 리뉴얼에 따른 UI 구조 개선 및 소스 마크업 최적화**",
        "[소산석문한의원 리뉴얼] **신속한 UI 마크업 전개 및 IE6, 7 등 주요 접속 환경 맞춤형 정밀 렌더링 검증**",
        "[뉴욕성형외과 리뉴얼] **Flash MX 기반 동적 인터랙션 모션 구현 및 공통 프레임워크 수립을 통한 페이지 생산성 향상**",
        "[한의사협회 리뉴얼] **한의사협회 산하 5개 지역 도메인 웹사이트 동시 리뉴얼 및 공통 인클루드 구조 설계**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash",
        "cross browsing"
      ]
    },
    {
      "company": "샛커뮤니티",
      "employmentType": "fulltime",
      "role": "Web Designer & Publisher",
      "period": "2006.01 - 2006.10",
      "description": "샛커뮤니티 재직 기간 동안 대형 IT 기업 및 공공기관의 웹 표준 퍼블리싱과 다수 웹사이트를 구축했습니다.",
      "achievements": [
        "[나노하이텍] **기업 브랜드 웹사이트 신규 런칭에 따른 전반적인 UI 마크업 및 테이블 구조 렌더링 안정화**",
        "[재능교육 플래쉬 컨텐츠개발] **온라인 dynamic 동적 학습 콘텐츠 퍼블리싱 및 Flash MX 기반 인터랙티브 애니메이션 효과 구현**",
        "[Novauris] **영문 텍스트 폰트 적용 및 문자열 확장에 대응하는 안정적인 테이블 기반 방어 마크업 아키텍처 구현**",
        "[Imperial Academy] **Flash MX를 활용한 메인 인터랙션 모션 구현 및 IE 접속 환경 고려 테이블 마크업 빌드**",
        "[지캐스트] **웹 서비스 플랫폼 신규 런칭 UI 퍼블리싱 코딩 및 반복 콘텐츠 노출 영역 마크업 구조 규격화**",
        "[선우데이터시스템] **서버 사이드 인클루드(SSI) 방식 적용 공통 레이아웃 프레임워크 수립**",
        "[한국조선공업협동조합] **조합 웹사이트 개편 메인/서브 전반의 UI 퍼블리싱 및 공통 메뉴 영역 템플릿화**",
        "[정보문화진흥원 배움나라] **공공 정보화 교육 플랫폼 '배움나라' 일부 교육 서비스 화면 UI 퍼블리싱 및 Flash MX 모션 이식**",
        "[HP 온라인 스토어 유지보수] **한국휴렛패커드 공식 온라인스토어 정기 운영 관리 및 신제품 프로모션 마크업 빌드**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash",
        "cross browsing"
      ]
    },
    {
      "company": "(주)YM Agency",
      "employmentType": "fulltime",
      "role": "Web Designer & Publisher",
      "period": "2004.11 - 2005.12",
      "description": "YM Agency 재직 기간 동안 장보고 기념사업회 및 다수 유치원 브랜드 웹사이트 리뉴얼 및 퍼블리싱을 전담했습니다.",
      "achievements": [
        "[장보고 기념사업회 리뉴얼] **역사 사료 및 콘텐츠 데이터를 위한 구조적인 테이블 레이아웃 및 Flash 인터랙션 이식**",
        "[은아유치원] **Flash MX를 활용한 동적 메뉴 인터랙션 구현 및 <table> 구조 규격화**",
        "[Sgp21] **서버 사이드 인클루드(SSI) 구조 고려 공통 상/하단 프레임워크 영역 분리**",
        "[한일유치원 리뉴얼] **유치원 공식 웹사이트 전면 리뉴얼 및 테이블 레이아웃 구조 정돈**",
        "[몽스튜디오] **Flash MX 기반 감각적인 메인 인터랙션 모션 구현 및 비주얼 에셋 웹 최적화 슬라이싱**",
        "[경원기계 리뉴얼] **카탈로그 및 다량의 텍스트 데이터 배치를 위한 구조적 테이블 레이아웃 빌드**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash",
        "cross browsing"
      ]
    },
    {
      "company": "(주)이미지메이트",
      "employmentType": "fulltime",
      "role": "Web Designer",
      "period": "2004.04 - 2004.05",
      "description": "이미지메이트 재직 기간 동안 MBG 홈페이지 리뉴얼 및 프로그램 GUI 디자인을 전담했습니다.",
      "achievements": [
        "[MBG 홈페이지 리뉴얼] **MBG 공식 웹사이트 리뉴얼을 위한 전반적인 UI/UX 웹 비주얼 디자인 및 ARTWORK 가이드라인 수립**",
        "[헤어시스 로컬프로그램 디자인] **로컬 애플리케이션 프로그램의 GUI 디자인 및 사용자 조작 동선 고려 인터페이스 설계**",
        "[헤어시스 홈페이지 리뉴얼] **브랜드 비주얼 가이드라인 수립 및 직관적인 정보 구조(IA) 기반 화면 설계**"
      ],
      "skills": [
        "photoshop"
      ]
    }
  ],
  "projects": [
    {
      "id": "toss-alba",
      "title": "Toss Open API 연동 프로젝트",
      "subtitle": "외부 토스 파트너십 서비스 연동을 위한 Open API 구축",
      "role": "서버리스 API 개발자",
      "layout": "portrait",
      "image": [
        {
          "src": "/projects/toss/toss_alba_info_0.jpg",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_1.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_2.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_3.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_4.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_5.mp4",
          "width": 1280,
          "height": 720
        },
        // {
        //   "src": "/projects/jobkorea-common-header.png",
        //   "width": 1280,
        //   "height": 720
        // },
        // {
        //   "src": "/projects/toss-alba.png",
        //   "width": 1280,
        //   "height": 720
        // }
      ],
      "period": {
        "start": "2025.11",
        "end": "2025.12"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Next.js"
        },
        {
          "category": "frontend",
          "name": "React"
        },
        {
          "category": "backend",
          "name": "AWS SDK"
        },
        {
          "category": "backend",
          "name": "Axios"
        },
        {
          "category": "backend",
          "name": "Node.js"
        },
        {
          "category": "backend",
          "name": "TypeScript"
        },
        {
          "category": "devops",
          "name": "GitLab"
        },
        {
          "category": "devops",
          "name": "AWS Lambda"
        },
        {
          "category": "devops",
          "name": "API Gateway"
        }
      ],
      "summary": "외부 파트너사인 **토스와의 데이터 연동**을 위한 **Open API 서버리스 인프라 구축** 프로젝트입니다. 내부 데이터를 외부 스펙에 맞게 가공·전달하는 API 구조를 설계하고 인증 및 예외 처리 체계를 구축했습니다.",
      "troubleshooting": [
        {
          "problem": "제휴 공고 데이터를 연동할 때, 입력 소스마다 다른 비표준 중간점 기호(・, ㆍ, •) 및 HTML 특수 엔티티가 혼입되어 업종 코드 매핑 사전(PART_NAME_TO_CODE_MAP) 매칭 실패 및 공고 전송 누락 장애 발생.",
          "solution": "데이터 파이프라인(Lambda) 내에 정규화 함수(normalizeMiddleDot)를 구축하여 비표준 문자들을 유니코드 표준 가운뎃점(·)으로 일괄 통일하고, regex 기반으로 불필요한 제어 기호 및 괄호형 부가 텍스트((청소년불가))를 동적으로 트리밍하는 Sanitizer 모듈을 적용.",
          "impact": "텍스트 인코딩 깨짐 현상 0건 달성 및 업종 매핑 실패로 인한 전송 유실률 0% 유지."
        },
        // {
        //   "problem": "간편지원(Simple Apply) API 호출 시 '회원 조회 ➡️ 공고 조회 ➡️ 지원분야 조회 ➡️ 지원 요청'으로 이어지는 다단계 마이크로서비스 연쇄 호출(Orchestration) 과정에서 일시적 지연이나 한 구간의 실패가 하위 트랜잭션 전체로 전파되어 시스템 추적이 어렵고 일시적 먹통 오류를 반환함.",
        //   "solution": "통합 에러 핸들러(createErrorResponse)를 설계하여 하위 서비스별 에러 바운더리를 격리하고, 에러 상황별 전용 예외 규격(MEMBER_NOT_FOUND, INVALID_PAGE_PARAMETER 등)에 따른 고유 에러 코드와 상세 디버깅 컨텍스트를 클라이언트에 일관되게 반환하도록 예외 처리 아키텍처 개편.",
        //   "impact": "트랜잭션 실패 시 추적 가용성 확보 및 API 디버깅 소요 시간 70% 단축."
        // }
      ],
      "metrics": [
        {
          "label": "운영 비용 절감",
          "value": "서버리스 최적화"
        },
        {
          "label": "인증 안정성",
          "value": "100% 검증"
        }
      ],
      "year": "2025",
      "madeAt": "잡코리아 (현 웍스피어)",
      "isFeatured": true
    },
    {
      "id": "ai-chat",
      "title": "알바몬 AI 챗봇 개발 및 실시간 채팅 서비스 고도화",
      "subtitle": "AI 챗봇 서비스 신규 개발 및 기존 실시간 채팅 슬립 상태 대응과 UX 고도화",
      "role": "프론트엔드 리드 개발자",
      "layout": "portrait",
      "image": [
        {
          "src": "/projects/chat/albachat00.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/chat/albachat01.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/chat/albachat02.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/chat/albachat03.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/chat/albachat04.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/chat/albachat05.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/chat/albachat06.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/chat/albachat07.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/chat/albachat08.png",
          "width": 1280,
          "height": 720
        },
      ],
      "period": {
        "start": "2025.06",
        "end": "2025.10"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Next.js"
        },
        {
          "category": "frontend",
          "name": "React"
        },
        {
          "category": "frontend",
          "name": "Node.js"
        },
        {
          "category": "frontend",
          "name": "TypeScript"
        },
        {
          "category": "frontend",
          "name": "Vanilla Extract"
        },
        {
          "category": "frontend",
          "name": "Zustand"
        },
        {
          "category": "devops",
          "name": "GitLab"
        },
        {
          "category": "ide",
          "name": "Cursor"
        },
        {
          "category": "ide",
          "name": "Slack"
        },
        {
          "category": "ide",
          "name": "Jira"
        },
        {
          "category": "ide",
          "name": "Confluence"
        },
        {
          "category": "ide",
          "name": "Figma"
        }
      ],
      "summary": "채용 플랫폼 내 구직자와 기업 사용자를 연결하는 **실시간 채팅 및 AI 챗봇 서비스**를 개발했습니다. 실시간 메시징 환경에서 **안정적인 상태 동기화**와 **장애 복원 UX**를 구현하는 데 집중했습니다.",
      "troubleshooting": [
        {
          "problem": "모바일 환경 슬립 상태 진입 및 셀룰러 전환 시 소켓 연결 해제로 인한 메시지 유실 및 싱크 불일치.",
          "solution": "STOMP 구독 모델 기반의 자동 재연결 로직 및 지수 백오프 전략을 설계하고, 클라이언트 단에서 낙관적 업데이트를 적용했습니다.",
          "impact": "소켓 복구율 100% 달성 및 체감 전송 속도 향상으로 사용자 이탈률을 방지했습니다."
        },
        {
          "problem": "Redis 캐시로부터 일괄 수신되는 데이터 특성으로 인해 실시간 대화 피드백(스트리밍 인터랙션)을 저해하고, 비정형 텍스트 렌더링 시 XSS 보안 위협 상존.",
          "solution": "브라우저 단에서 텍스트를 실시간으로 분할 처리하는 타이핑 애니메이션 에뮬레이터를 설계해 대화형 UX를 연출하고, DOMPurify 필터를 도입해 비정형 마크다운의 악성 스크립트 실행 방어.",
          "impact": "서버 스트리밍 인프라의 변경 없이도 사용자 대화 몰입도를 향상시키고, XSS 보안 취약점을 차단하여 챗봇 크로스 브라우징 안정성 확보."
        }
      ],
      "metrics": [
        {
          "label": "자동 복원 성공률",
          "value": "100%"
        },
        {
          "label": "체감 전송 속도",
          "value": "낙관적 업데이트 반영"
        }
      ],
      "year": "2025",
      "madeAt": "잡코리아 (현 웍스피어)",
      "isFeatured": true
    },
    {
      "id": "jobkorea-point-cms",
      "title": "잡코리아 Point CMS 개발",
      "subtitle": "포인트(비즈머니) 지급·결제·환불 승인 및 광고 예산 운영 관리 CMS 구축",
      "role": "프론트엔드 UI/UX 개발",
      "image": [],
      "period": {
        "start": "2025.02",
        "end": "2025.03"
      },
      "techStack": [
        { "category": "frontend", "name": "Next.js (App Router)" },
        { "category": "frontend", "name": "TypeScript" },
        { "category": "frontend", "name": "TanStack Query" },
        { "category": "frontend", "name": "React Hook Form" },
        { "category": "frontend", "name": "AG Grid Community" },
        { "category": "frontend", "name": "Day.js" },
        { "category": "devops", "name": "GitLab" },
        { "category": "ide", "name": "Cursor" },
        { "category": "ide", "name": "Slack" },
        { "category": "ide", "name": "Jira" },
        { "category": "ide", "name": "Confluence" },
        { "category": "ide", "name": "Figma" }
      ],
      "summary": "Next.js(App Router) 및 TypeScript 기반 포인트(비즈머니) 관리 CMS 프론트엔드를 설계·개발했습니다. AG Grid 기반 광고 예산·결제·환불 내역 조회, 환불 1·2차 승인 프로세스, React Hook Form 포인트 지급 폼, 성과형 광고 중지 제어 및 일별·월별 통계 엑셀 다운로드를 구현했습니다.",
      "troubleshooting": [],
      "metrics": [],
      "year": "2025",
      "madeAt": "잡코리아 (현 웍스피어)",
      "isFeatured": false
    },
    {
      "id": "jobkorea-chat-cms",
      "title": "잡코리아 Chat CMS 개발",
      "subtitle": "채팅방·신고 내역·금칙어·대표 채널 및 통계 운영 관리 CMS 구축",
      "role": "프론트엔드 UI/UX 개발",
      "image": [],
      "period": {
        "start": "2025.01",
        "end": "2025.02"
      },
      "techStack": [
        { "category": "frontend", "name": "Next.js (App Router)" },
        { "category": "frontend", "name": "TypeScript" },
        { "category": "frontend", "name": "TanStack Query" },
        { "category": "frontend", "name": "AG Grid Community" },
        { "category": "frontend", "name": "Day.js" },
        { "category": "frontend", "name": "react-intersection-observer" },
        { "category": "devops", "name": "GitLab" },
        { "category": "ide", "name": "Cursor" },
        { "category": "ide", "name": "Slack" },
        { "category": "ide", "name": "Jira" },
        { "category": "ide", "name": "Confluence" },
        { "category": "ide", "name": "Figma" }
      ],
      "summary": "Next.js(App Router) 및 TypeScript 기반 채팅 서비스 운영 관리 CMS 프론트엔드를 설계·개발했습니다. AG Grid 기반 채팅방·신고 내역 조회, 채팅 메시지 무한 스크롤, 개인정보 마스킹 해제 및 열람 확인 절차, 서비스별 금칙어 실서버 반영, 대표 채널 관리 및 통계 대시보드·엑셀 다운로드를 구현했습니다.",
      "troubleshooting": [],
      "metrics": [],
      "year": "2025",
      "madeAt": "잡코리아 (현 웍스피어)",
      "isFeatured": false
    },
    {
      "id": "jobkorea-renewal",
      "title": "잡코리아 대규모 리뉴얼 프로젝트",
      "subtitle": "메인/검색/이력서/공고 등 핵심 도메인 리뉴얼",
      "role": "프론트엔드 개발자 (퍼블리싱)",
      "image": [
        {
          "src": "/projects/jobkorea-renewal.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/jobkorea-renewal.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2024.05",
        "end": "2024.12"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Vanilla JS"
        },
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성"
        },
        {
          "category": "devops",
          "name": "Bitbucket"
        },
        {
          "category": "ide",
          "name": "Cursor"
        },
        {
          "category": "ide",
          "name": "Slack"
        },
        {
          "category": "ide",
          "name": "Jira"
        },
        {
          "category": "ide",
          "name": "Confluence"
        },
        {
          "category": "ide",
          "name": "Figma"
        }
      ],
      "summary": "핵심 도메인의 대규모 리뉴얼 프로젝트로 UI 구조 개선 및 반응형 웹 마크업 정비, Lighthouse 기반 성능 최적화를 전담했습니다.",
      "troubleshooting": [],
      "metrics": [],
      "links": {
        "demo": "https://www.jobkorea.co.kr"
      },
      "year": "2024",
      "madeAt": "잡코리아 (현 웍스피어)",
      "isFeatured": false
    },
    {
      "id": "albamon-renewal",
      "title": "알바몬 웹 서비스 리뉴얼 및 UI 개선",
      "subtitle": "레거시 마크업 개선 및 서비스 레이아웃 대응",
      "role": "웹퍼블리셔",
      "image": [
        {
          "src": "/projects/albamon-renewal.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/albamon-renewal.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2016.02",
        "end": "2016.07"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Vanilla JS"
        },
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성"
        },
        {
          "category": "devops",
          "name": "Bitbucket"
        },
        {
          "category": "ide",
          "name": "Cursor"
        },
        {
          "category": "ide",
          "name": "Slack"
        },
        {
          "category": "ide",
          "name": "Jira"
        },
        {
          "category": "ide",
          "name": "Confluence"
        },
        {
          "category": "ide",
          "name": "Photoshop CS6"
        },
        {
          "category": "ide",
          "name": "Illustrator CS6"
        }
      ],
      "summary": "알바몬 웹 서비스 리뉴얼에 참여하여 재사용 가능한 공통 UI 마크업 제작과 반응형 레이아웃 정비를 담당했습니다.",
      "troubleshooting": [],
      "metrics": [],
      "links": {
        "demo": "https://www.albamon.com"
      },
      "year": "2016",
      "madeAt": "(주)키스템프그룹",
      "isFeatured": false
    },
    {
      "id": "mpss-portal",
      "title": "국민안전처 대국민 서비스 포털 구축",
      "subtitle": "웹 표준 및 웹 접근성(WA) 품질마크 획득 대응",
      "role": "웹퍼블리셔",
      "image": [
        {
          "src": "/projects/mpss-portal.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/mpss-portal.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2015.09",
        "end": "2016.01"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Vanilla JS"
        },
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성"
        },
        {
          "category": "devops",
          "name": "SVN"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        }
      ],
      "summary": "대국민 행정 서비스의 웹 접근성 인증을 위해 W3C 표준 시맨틱 마크업을 전담하고 크로스 브라우징을 완벽히 맞추어 국가 공인 품질인증마크를 획득했습니다.",
      "troubleshooting": [],
      "metrics": [],
      "year": "2015",
      "madeAt": "혜안",
      "isFeatured": false
    },
    {
      "id": "hanabank-wa",
      "title": "하나은행 웹 표준/웹 접근성(WA) 개편 사업",
      "subtitle": "하나은행 및 주요 계열사 사이트 표준화",
      "role": "웹퍼블리셔",
      "image": [
        {
          "src": "/projects/hanabank-wa.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/hanabank-wa.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2011.01",
        "end": "2012.10"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성 퍼블리싱"
        },
        {
          "category": "devops",
          "name": "SVN"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        },
        {
          "category": "testing",
          "name": "I-ON (CMS)"
        },
        {
          "category": "ide",
          "name": "Photoshop CS5"
        },
        {
          "category": "ide",
          "name": "Illustrator CS5"
        }
      ],
      "summary": "하나은행 및 계열사 사이트 리뉴얼을 주도하며 ION 기반 웹 표준화 지침을 수립하고, 장애우를 위한 스크린 리더 호환성 및 키보드 웹 접근성을 설계했습니다.",
      "troubleshooting": [],
      "metrics": [],
      "links": {
        "demo": "https://www.hanabank.com"
      },
      "year": "2011",
      "madeAt": "(주)넷트루컨설팅그룹",
      "isFeatured": false
    },
    {
      "id": "ezwel-welfare",
      "title": "이지웰복지관 웹 표준화 구축",
      "subtitle": "웹 표준 프레임워크 설계 및 웹 접근성 품질마크 획득 대응",
      "role": "웹퍼블리셔",
      "image": [
        {
          "src": "/projects/ezwel-welfare.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/ezwel-welfare.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2015.07",
        "end": "2015.08"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Vanilla JS"
        },
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성"
        },
        {
          "category": "devops",
          "name": "SVN"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        }
      ],
      "summary": "이지웰복지관 복지 포털의 체계적인 UI 개발을 위한 웹 표준화 프레임워크를 설계하고 퍼블리싱 구조 표준화를 통해 국가 공인 웹 접근성 품질인증마크를 획득했습니다.",
      "troubleshooting": [
        {
          "problem": "다양한 보조기기(스크린 리더 등) 지원을 위한 폼 레이아웃 구조의 접근성 호환 결핍.",
          "solution": "WAI-ARIA 명세를 적용하여 입력 폼 요소의 논리적 연결(label-input 매칭)과 포커싱 순서를 마크업 표준에 맞게 리팩토링.",
          "impact": "웹 접근성 품질인증마크 심사 통과 및 시각장애인 편의성 대폭 개선."
        }
      ],
      "metrics": [
        {
          "label": "접근성 통과율",
          "value": "100%"
        },
        {
          "label": "인증 획득",
          "value": "WA 품질마크"
        }
      ],
      "year": "2015",
      "madeAt": "(주)에이매스컨설팅",
      "isFeatured": false
    },
    {
      "id": "hongkong-ebook",
      "title": "홍콩정부 e-book 멀티디바이스 마크업",
      "subtitle": "글로벌 협업 기반 멀티 디바이스 환경의 웹 최적화 및 레이아웃 구현",
      "role": "웹퍼블리셔",
      "image": [
        {
          "src": "/projects/hongkong-ebook.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/hongkong-ebook.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2013.02",
        "end": "2014.02"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "devops",
          "name": "SVN"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        },
        {
          "category": "ide",
          "name": "Trello"
        },
        {
          "category": "ide",
          "name": "Photoshop CS6"
        },
        {
          "category": "ide",
          "name": "Illustrator CS6"
        },
        {
          "category": "ide",
          "name": "InDesign CS6"
        }
      ],
      "summary": "해외 협업으로 진행된 홍콩정부 e-book 프로젝트의 멀티 디바이스 마크업 및 성능 최적화를 전담하고, 다양한 스크린 해상도를 고려한 고품질 웹 템플릿을 개발했습니다.",
      "troubleshooting": [
        {
          "problem": "방대한 텍스트와 이미지 데이터가 한 페이지에 로드되면서 멀티 디바이스 환경에서의 스크롤 버벅임과 속도 저하 발생.",
          "solution": "CSS 하드웨어 가속 기법 및 이미지 렌더링 최적화를 진행하고 리소스 레이지 로딩(Lazy Loading)을 구현.",
          "impact": "모바일 웹 뷰어 환경에서 스크롤 성능 향상 및 초기 로딩 시간 단축."
        }
      ],
      "metrics": [
        {
          "label": "렌더링 속도 개선",
          "value": "성능 최적화"
        },
        {
          "label": "디바이스 대응",
          "value": "멀티디바이스 호환"
        }
      ],
      "year": "2013",
      "madeAt": "MedBirdie",
      "isFeatured": false
    },
    {
      "id": "mirae-asset-vietnam",
      "title": "미래에셋 베트남 지사 글로벌 웹사이트 구축",
      "subtitle": "다국어 지원 및 글로벌 규격에 맞춘 기업 웹사이트 퍼블리싱",
      "role": "웹퍼블리셔",
      "image": [
        {
          "src": "/projects/mirae-asset-vietnam.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/mirae-asset-vietnam.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2007.12",
        "end": "2007.12"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "HTML / CSS"
        },
        {
          "category": "frontend",
          "name": "UI퍼블리싱 및 모션"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        },
        {
          "category": "ide",
          "name": "Photoshop CS2"
        }
      ],
      "summary": "미래에셋 베트남 지사의 글로벌 시장 진출에 대응하는 다국어 글로벌 웹사이트를 구축했습니다. 지역적 정렬과 브라우저 호환성을 맞추어 글로벌 표준 템플릿을 제공했습니다.",
      "troubleshooting": [
        {
          "problem": "다국어(베트남어, 영어) 폰트 크기 및 텍스트 길이 변화로 인해 각 브라우저에서 레이아웃이 어긋나는 현상.",
          "solution": "유연한 유동(fluid) 그리드 레이아웃을 채택하고 크로스 브라우징 가이드라인에 맞춘 CSS 정렬 방식 적용.",
          "impact": "모든 주요 브라우저에서 다국어 레이아웃 깨짐 현상을 방지하고 비주얼 일관성 유지."
        }
      ],
      "metrics": [
        {
          "label": "다국어 지원",
          "value": "베트남어/영어"
        },
        {
          "label": "크로스 브라우징",
          "value": "호환성 확보"
        }
      ],
      "year": "2007",
      "madeAt": "미래에셋",
      "isFeatured": false
    }
  ],
  "skills": [
    {
      "title": "핵심 기술 역량",
      "skills": [
        "Next.js (App Router)",
        "React",
        "TypeScript",
        "JavaScript (ES6+)",
        "jQuery",
        "vanilla-extract",
        "SCSS (Sass)",
        "Zustand",
        "TanStack Query",
        "React Hook Form",
        "AG Grid",
        "Day.js",
        "Axios"
      ]
    },
    {
      "title": "실시간 통신",
      "skills": [
        "WebSocket",
        "StompJS",
        "SockJS"
      ]
    },
    {
      "title": "백엔드 및 클라우드",
      "skills": [
        "Node.js",
        "AWS API Gateway",
        "AWS Lambda (Serverless)",
        "AWS S3",
        "AWS SDK",
        "REST API Design",
        "Bearer Token Auth"
      ]
    },
    {
      "title": "마크업 및 웹 표준",
      "skills": [
        "시맨틱 HTML / CSS",
        "웹 접근성 (접근성 인증마크 획득)",
        "반응형 웹 설계",
        "크로스 브라우징 대응",
        "SEO 최적화"
      ]
    },
    {
      "title": "분석 및 성능 최적화",
      "skills": [
        "GA4 (Google Analytics 4)",
        "Lighthouse"
      ]
    },
    {
      "title": "협업 및 디자인 도구",
      "skills": [
        "Git",
        "GitHub",
        "GitLab",
        "Bitbucket",
        "SVN",
        "Jira",
        "Confluence",
        "Slack",
        "Trello",
        "Figma",
        "Photoshop",
        "Illustrator",
        "InDesign",
        "VS Code",
        "Cursor",
        "Kiro"
      ]
    }
  ]
};

export const PORTFOLIO_DATA_EN: PortfolioData = {
  "profile": {
    "name": "James Kim",
    "role": "Frontend Developer",
    "tagline": "I build accessible, pixel-perfect experiences for the web.",
    "aboutMe": "I’m a frontend engineer with a deep passion for building **accessible, pixel-perfect user interfaces** that bridge the gap between design and scalable engineering. I take pride in crafting clean, semantic code and have a sharp eye for the small, critical details that elevate user experience.\n\nPreviously, I was at **JobKorea (now Worksphere)**, where I designed and built robust platform structures, such as dynamic menu engines and fine-grained navigation controls. I also actively drove frontend architecture, leading the **layout publishing for major service renewals at JobKorea**, and constructed highly reliable, offline-resilient **WebSocket architecture for real-time AI chatting**.\n\nOver the years, I’ve worked across diverse environments — partnering with startups, outsourcing agencies, and major platforms like **Toss Albar**, **Kistemp**, and **Netrue**. These experiences have shaped my expertise in web accessibility standards, cross-browser compatibility, and modular frontend architectures.\n\nIn my spare time, you can usually find me researching new web standards, looking through design concepts, or enjoying my time offline recharging for the next build.",
    "github": "https://github.com/cooolpower",
    "email": "developerjameskim@gmail.com",
    "resume": "/resume_en.pdf"
  },
  "careers": [
    {
      "company": "Insplanet",
      "employmentType": "freelance",
      "role": "Frontend Developer",
      "period": "2026.10 - 2026.11",
      "description": "Led the Next.js-based frontend renewal of **Korean Air's Crewlink internal cabin crew operations system**, driving the **WebUI conversion** of legacy business programs and building new application & approval systems.",
      "link": "https://www.unknown.co.kr",
      "groupLinks": {
        "Korean Air Crewlink Renewal": ""
      },
      "achievements": [
        "[Korean Air Crewlink Renewal] **Developed the frontend renewal of the internal cabin crew operations system** using Next.js and React",
        "[Korean Air Crewlink Renewal] **Implemented integrated FAQ & Document management features** and designed **role-specific UIs for users and administrators**",
        "[Korean Air Crewlink Renewal] **Built English Lounge course enrollment** and **administrator course management features**",
        "[Korean Air Crewlink Renewal] **Converted the parking subsidy application system to a WebUI** and implemented **application & approval workflows**",
        "[Korean Air Crewlink Renewal] **Built a new early-morning/late-night transportation expense system from scratch** and implemented **receipt OCR-integrated UIs**",
        "[Korean Air Crewlink Renewal] **Delivered responsive UIs tailored for PC / Tablet / Mobile** and improved screen structures",
        "[Korean Air Crewlink Renewal] **Adopted an AI development tool (Kiro) in the development process** to boost implementation productivity"
      ],
      "skills": [
        "scss",
        "js",
        "react",
        "next",
        "typescript",
        "git",
        "github",
        "figma",
        "kiro",
        "web standards",
        "web accessibility"
      ],
      "projectSkills": {
        "Korean Air Crewlink Renewal": ["Next.js", "React", "TypeScript", "SCSS", "Responsive UI", "OCR", "RBAC", "Kiro"]
      }
    },
    {
      "company": "JobKorea",
      "employmentType": "fulltime",
      "role": "Frontend Developer",
      "period": "2024.05 - 2026.01",
      "description": "Led **platform-level contributions** by designing a common UI library and building **point & chat admin CMS platforms**, developed high-availability **real-time AI chatting** systems, and drove **external partnership API integrations**.",
      "link": "https://www.jobkorea.co.kr",
      "groupLinks": {
        "공통 헤더 컴포넌트": "https://www.jobkorea.co.kr",
        "잡코리아 리뉴얼": "https://www.jobkorea.co.kr",
        "알바몬 AI 채팅": "https://www.jobkorea.co.kr",
        "토스 Open API (토스알바)": "https://alba.toss.im",
        "Common Header Component": "https://www.jobkorea.co.kr",
        "JobKorea Renewal": "https://www.jobkorea.co.kr",
        "Albamon AI Chatting": "https://www.jobkorea.co.kr",
        "Toss Open API (TossAlba)": "https://alba.toss.im",
        "JobKorea Point CMS Development": "",
        "JobKorea Chat CMS Development": ""
      },
      "achievements": [
        "[Toss Open API (TossAlba)] **Architected serverless AWS API Gateway + Lambda configurations** and implemented data modeling & transformation pipelines",
        "[Toss Open API (TossAlba)] **Developed Bearer Token authorization and request validation handlers** to achieve stateless infinite scalability and 100% service uptime",
        "[Albamon AI Chatting] **Designed real-time WebSocket messaging UI architectures** and formulated instant messaging state synchronization algorithms",
        "[Albamon AI Chatting] **Configured STOMP subscriptions with exponential backoff automatic reconnection** and optimistic UI updates to reduce user-perceived latencies",
        "[Albamon AI Chatting] **Constructed session resilience logic** to prevent packet loss when mobile browsers wake up from sleep states",
        "[JobKorea Point CMS Development] **Architected and developed a Point (BizMoney) management CMS frontend** using Next.js and TypeScript",
        "[JobKorea Point CMS Development] **Built an AG Grid-based ad budget, payment & refund management system** with multi-condition data search and inquiry",
        "[JobKorea Point CMS Development] **Implemented point issuance, payment history & refund management** via TanStack Query server-state management and API integration",
        "[JobKorea Point CMS Development] **Developed a two-stage (1st & 2nd) refund approval workflow** and approval/rejection status management",
        "[JobKorea Point CMS Development] **Implemented point issuance forms and validation logic** using React Hook Form",
        "[JobKorea Point CMS Development] **Built performance ad budget monitoring** and role-based **ad suspension controls** for administrators",
        "[JobKorea Point CMS Development] **Developed daily/monthly point accrual, usage, refund & expiration statistics** with **Excel export**",
        "[JobKorea Chat CMS Development] **Architected and developed a chat service operations management CMS frontend** using Next.js and TypeScript",
        "[JobKorea Chat CMS Development] **Built an AG Grid-based chat room & report management system** with search by member type, date range, and user ID",
        "[JobKorea Chat CMS Development] **Integrated TanStack Query server-state management and APIs** with **infinite scroll and pagination** for chat messages",
        "[JobKorea Chat CMS Development] **Implemented member name/contact unmasking** and **privacy access confirmation workflows** for personal data protection",
        "[JobKorea Chat CMS Development] **Built service-specific chat banned-word CRUD** and live production sync features",
        "[JobKorea Chat CMS Development] **Implemented representative channel management** across main and sub-services",
        "[JobKorea Chat CMS Development] **Developed statistics dashboards** (room creation trends, traffic sources, member age groups) and **Excel export**",
        "[Common Header Component] **Formulated GNB components using Next.js & TypeScript** to enforce design layout standardizations across the engineering organization",
        "[Common Header Component] **Established dynamic navigation engines backed by Admin platforms** to deliver Role-Based Access Control (RBAC) component rendering",
        "[Common Header Component] **Leveraged Zustand for global state management** and utilized AWS S3 to optimize security access policies & history logs",
        "[JobKorea Renewal] **Renovated core application page layouts (Main, Search, Postings)** and optimized responsive styling layouts using SCSS",
        "[JobKorea Renewal] **Refactored legacy jQuery modules into modern React components** and improved Core Web Vitals based on Lighthouse audits",
        "[JobKorea Renewal] **Refactored markup architecture to align with semantic HTML guidelines** to optimize Search Engine Optimization (SEO) ratings"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "react",
        "next",
        "typescript",
        "git",
        "github",
        "jira",
        "confluence",
        "figma",
        "vscode",
        "web standards",
        "web accessibility",
        "lighthouse",
        "performance optimization",
        "aws lambda",
        "api gateway",
        "websocket",
        "stomp",
        "vanilla-extract",
        "zustand",
        "tanstack query",
        "react hook form",
        "ag grid",
        "day.js",
        "gitlab",
        "cursor",
        "slack"
      ],
      "projectSkills": {
        "Toss Open API (TossAlba)": ["AWS API Gateway", "AWS Lambda", "Serverless", "Security", "REST API"],
        "Albamon AI Chatting": ["React", "WebSocket", "STOMP", "Zustand", "UX Optimization"],
        "JobKorea Point CMS Development": ["Next.js (App Router)", "TypeScript", "TanStack Query", "React Hook Form", "AG Grid Community", "Day.js"],
        "JobKorea Chat CMS Development": ["Next.js (App Router)", "TypeScript", "TanStack Query", "AG Grid Community", "Day.js", "react-intersection-observer"],
        "Common Header Component": ["Next.js", "TypeScript", "Zustand", "AWS S3", "RBAC"],
        "JobKorea Renewal": ["React", "jQuery", "SCSS", "Lighthouse", "SEO", "Web Accessibility"]
      }
    },
    {
      "company": "Kistemp Group Co., Ltd.",
      "employmentType": "freelance",
      "role": "Web Publisher",
      "period": "2016.02 - 2016.07",
      "description": "Led web standardization and Web Accessibility (WA) certification compliance for major recruitment platforms including **JobKorea, Albamon, and Gamejob**, dedicated to improving information accessibility.",
      "link": "https://www.jobkorea.co.kr",
      "groupLinks": {
        "잡코리아 리뉴얼": "https://www.jobkorea.co.kr"
      },
      "achievements": [
        "[JobKorea Renewal] **Renovated core domain layouts (Main, Search, Postings, Resumes, etc.)** and optimized responsive web layouts using SCSS",
        "[JobKorea Renewal] **Refactored legacy jQuery code bases into modular Vanilla JS architectures**",
        "[JobKorea Renewal] **Implemented Lighthouse-driven image optimizations and code-splitting** to boost performance indicators",
        "[JobKorea Renewal] **Designed semantic markup structures adhering to Web Accessibility guidelines** to maximize SEO visibility"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "jquery",
        "cross compatibility",
        "photoshop",
        "illustrator",
        "sass"
      ]
    },
    {
      "company": "Hyean",
      "employmentType": "freelance",
      "role": "Web Publisher",
      "period": "2015.09 - 2015.12",
      "description": "Performed semantic markup and web publishing for the **Ministry of Public Safety and Security** public portals, complying with strict web standards.",
      "achievements": [
        "[Public Safety Portal] **Established audit and correction protocols** to secure national Web Accessibility (WA) quality certification marks",
        "[Public Safety Portal] **Enforced strict accessibility guidelines** by coding keyboard navigation accessibility, IR techniques, and alternative descriptive labels"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "jquery"
      ]
    },
    {
      "company": "A-Mass Consulting",
      "employmentType": "fulltime",
      "role": "Web Publisher",
      "period": "2015.07 - 2015.08",
      "description": "Established web standardization framework and publishing structure guidelines for **Ezwel Welfare Center** portal to facilitate systematic UI development.",
      "achievements": [
        "[Ezwel Welfare Center] **Developed standard web markups** to enforce cross-browser compatibility and template layouts",
        "[Ezwel Welfare Center] **Completed Web Accessibility audit corrections** to obtain new quality marks for elderly and disabled accessibility",
        "[Ezwel Welfare Center] **Drafted corporate styling guidelines** and optimized UI interaction scripts according to KWCAG specifications"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "jquery"
      ]
    },
    {
      "company": "Centvision Co., Ltd.",
      "employmentType": "fulltime",
      "role": "Web Publisher",
      "period": "2014.10 - 2015.04",
      "description": "Delivered **responsive UI markup** and cross-browsing optimizations tailored for various mobile apps and web platforms.",
      "achievements": [
        "[Dongik9 Mobile App] **Published mobile layouts for hybrid web views** and designed responsive layouts resilient to device fragmentation",
        "[WithUsIMC] **Formulated cross-browsing guidelines** for corporate portals and implemented major UI/UX layouts",
        "[SHAREBLING Version2] **Developed custom catalog views and optimized reusable UI component structures** for platform upgrades",
        "[SHAREBLING Version2] **Standardized style guidelines and markup conventions** to maximize code maintainability"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "responsive design",
        "mobile optimization",
        "jquery",
        "photoshop",
        "illustrator"
      ]
    },
    {
      "company": "Tom & Rabbit",
      "employmentType": "fulltime",
      "role": "Web Publisher",
      "period": "2014.05 - 2014.08",
      "description": "Managed **UI publishing and layout design** for large-scale e-commerce and shopping platforms, ensuring cross-browser and mobile compatibility.",
      "achievements": [
        "[SHAREBLING Version1] **Orchestrated UI/UX publishing structures** and layout templates for the initial platform launch",
        "[SHAREBLING Version1] **Implemented responsive page layouts** and cross-browsing specifications across mobile & desktop browsers",
        "[SHAREBLING Version1] **Architected modular UI assets and templates** to minimize code redundancy and expedite development cycles"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "cross browsing",
        "responsive design",
        "jquery",
        "photoshop",
        "illustrator"
      ]
    },
    {
      "company": "MedBirdie",
      "employmentType": "fulltime",
      "role": "Web Publisher (Overseas Experience)",
      "period": "2013.02 - 2014.02",
      "description": "Led multi-device markup and publishing design for the **Hong Kong Government e-book** project and **KEYPAD magazine** layouts as part of an overseas collaboration.",
      "achievements": [
        "[Hong Kong Government e-book] **Supervised UI/UX publishing for educational portal platforms** and migrated massive InDesign typography assets to web layouts",
        "[Telitelo project] **Designed user interface components for public GIS platforms** and built dynamic animations using jQuery scripting",
        "[KEYPAD Site Renewal] **Migrated physical print magazine layouts into digital grid designs** to ensure responsive visual optimizations",
        "[YouDrumIDrum] **Designed initial UI/UX publishing wireframes** and created reusable styling templates",
        "[Hong Kong Hair] **Developed branding websites** and applied cross-browser markup guidelines",
        "[Althy Clinic] **Completed UI/UX mockups and web standard templates** for clinic branding websites"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "performance optimization",
        "jquery",
        "photoshop",
        "illustrator",
        "indesign"
      ]
    },
    {
      "company": "Netrue Consulting Group",
      "employmentType": "fulltime",
      "role": "Web Publisher",
      "period": "2011.01 - 2012.10",
      "description": "Executed web standardization and Web Accessibility (WA) renewals for Hana Bank and affiliates.",
      "link": "https://www.hanabank.com",
      "groupLinks": {
        "하나은행 운영, 표준화 작업": "https://www.hanabank.com"
      },
      "achievements": [
        "[Hana Bank Renewal] **Secured national Web Accessibility (WA) certificates** and formulated global web standard specifications",
        "[Hana Bank Renewal] **Engineered stable dynamic web views** utilizing I-ON Content Management System (CMS) platforms",
        "[Hana Bank Renewal] **Managed cross-browser alignments** across various client legacy rendering environments"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "cross browsing",
        "jquery",
        "ion-cms",
        "photoshop",
        "illustrator"
      ]
    },
    {
      "company": "Hana Bank",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2010.09 - 2011.01",
      "description": "Managed web standard layout assets and operated financial portals as a freelancer.",
      "link": "https://www.hanabank.com",
      "groupLinks": {
        "하나은행 운영, 표준화 작업": "https://www.hanabank.com"
      },
      "achievements": [
        "[Hana Bank Renewal] **Executed layout publishing and formulated banking web standard parameters**",
        "[Hana Bank Renewal] **Developed dynamic components within I-ON CMS structures** and handled cross-browsing issues"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "web accessibility",
        "cross browsing",
        "jquery",
        "ion-cms",
        "photoshop",
        "illustrator"
      ]
    },
    {
      "company": "R’s Company",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2010.05 - 2010.05",
      "description": "Built the Rotiple Sky official website.",
      "achievements": [
        "[Rotiple Sky Official Portal] **Designed and published official portal layouts for entertainment artists**",
        "[Rotiple Sky Official Portal] **Developed visual-centric user interfaces** and ensured legacy cross-browsing parameters"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards",
        "photoshop"
      ]
    },
    {
      "company": "Medical Portal",
      "employmentType": "freelance",
      "role": "Web Designer & Publisher (Freelancer)",
      "period": "2009.11 - 2009.11",
      "description": "Designed user interfaces and published responsive layouts for multiple **hospital portal sites**.",
      "achievements": [
        "[Wils Dental / Born & Born / Smile Neurosurgery] **Designed and published web portals for medical clinics**",
        "[Wils Dental / Born & Born / Smile Neurosurgery] **Engineered interactive Flash MX animations** and optimized layout grids"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash"
      ]
    },
    {
      "company": "Paran",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2009.05 - 2009.05",
      "description": "Implemented the web chatting layout for Paran.com.",
      "achievements": [
        "[Paran.com Chat] **Developed web chat UI layout and interactive scripts** for portal systems"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards"
      ]
    },
    {
      "company": "Onbinet",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2008.09 - 2008.09",
      "description": "Performed website UI publishing and layout maintenance.",
      "achievements": [
        "[Onbinet] **Performed website UI publishing and layout maintenance**",
        "[Onbinet] **Integrated dynamic visual assets using Flash CS3** to maximize user engagements",
        "[Onbinet] **Optimized layout templates and simplified style architectures**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash"
      ]
    },
    {
      "company": "All F",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2008.01 - 2008.04",
      "description": "Published AllF portal site and political campaign promo pages.",
      "achievements": [
        "[AllF Portal] **Completed Admin, Main, and Sub page layout publishing**",
        "[AllF Portal] **Developed common layout components and UI templates**",
        "[Campaign Site] **Created interactive campaign promo pages** and verified stability on Internet Explorer (IE)"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "web standards"
      ]
    },
    {
      "company": "Mirae Asset",
      "employmentType": "freelance",
      "role": "Web Publisher (Freelancer)",
      "period": "2007.12 - 2007.12",
      "description": "Built the multi-lingual global corporate website for **Mirae Asset Vietnam branch**, ensuring regional alignment and optimization.",
      "achievements": [
        "[Vietnam Branch] **Completed global web site publishing** and applied dynamic layouts",
        "[Vietnam Branch] **Developed multi-lingual layout alignments** resilient to text expansion and character sets"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "cross browsing",
        "photoshop"
      ]
    },
    {
      "company": "BETHE Co., Ltd.",
      "employmentType": "fulltime",
      "role": "Web Designer & Publisher",
      "period": "2007.02 - 2007.08",
      "description": "Designed user interfaces and published responsive layouts for multiple **hospital portal sites**.",
      "achievements": [
        "[Rodam Clinic] **Designed clinic portals and implemented Flash MX-driven dynamic menu systems**",
        "[Banryongam Center] **Constructed strict table structures to prevent visual layout breakages**",
        "[123 Clinic] **Conducted portal renewals and minimized CSS rendering blockages**",
        "[Sosan Clinic] **Tested layout accuracies on Internet Explorer 6 and 7**",
        "[New York Plastic Surgery] **Leveraged Flash MX modules to increase website engagements**",
        "[Korean Medicine Association] **Managed concurrent portal renewals for 5 regional branches using SSI**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash",
        "cross browsing"
      ]
    },
    {
      "company": "Sat Community",
      "employmentType": "fulltime",
      "role": "Web Designer & Publisher",
      "period": "2006.01 - 2006.10",
      "description": "Managed UI components for HP Online Store and developed portal systems for diverse public entities.",
      "achievements": [
        "[Nano Hitech] **Orchestrated brand portal UI layouts and stabilized table grid structures**",
        "[JEI Corporation] **Created interactive educational modules using Flash MX timeline control**",
        "[Novauris] **Formulated defensive layouts resilient to English font expansions**",
        "[Imperial Academy] **Designed responsive page layouts** and verified layout rendering on IE",
        "[G-Cast] **Standardized dynamic content templates** to simplify publishing updates",
        "[Sunwoo Data] **Leveraged Server-Side Includes (SSI) structures** to speed up development schedules",
        "[Korea Shipbuilding Coop] **Renovated association layouts and modularized GNB grids**",
        "[National Learning Portal] **Published educational views and integrated Flash MX visual items**",
        "[HP Online Store] **Operated regular updates and constructed promotional event layouts**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash",
        "cross browsing"
      ]
    },
    {
      "company": "YM Agency",
      "employmentType": "fulltime",
      "role": "Web Designer & Publisher",
      "period": "2004.11 - 2005.12",
      "description": "Managed educational templates and public learning portals.",
      "achievements": [
        "[Jangbogo Memorial Association] **Structured complex historical data archives using table layout architectures**",
        "[Euna Kindergarten] **Designed branding assets and animated navigation templates using Flash MX**",
        "[Sgp21] **Segregated global styling components using Server-Side Includes (SSI)**",
        "[Hanil Kindergarten] **Rebuilt layout structures and cleaned up legacy markups**",
        "[Mong Studio] **Crafted responsive web portals** and verified rendering accuracies",
        "[Kyungwon Machinery] **Designed structured product layouts and catalog grids**"
      ],
      "skills": [
        "html",
        "css",
        "js",
        "photoshop",
        "flash",
        "cross browsing"
      ]
    },
    {
      "company": "ImageMate",
      "employmentType": "fulltime",
      "role": "Web Designer",
      "period": "2004.04 - 2004.05",
      "description": "Managed HP Online Store layout and public learning portals.",
      "achievements": [
        "[MBG Portal] **Designed corporate UI concept artworks and established brand identity specifications**",
        "[Hairsys Program] **Formulated Graphical User Interface (GUI) components and navigation layouts for local desktop applications**",
        "[Hairsys Web] **Drafted branding web screens and designed Information Architecture (IA) parameters**"
      ],
      "skills": [
        "photoshop"
      ]
    }
  ],
  "projects": [
    {
      "id": "toss-alba",
      "title": "Toss Open API Integration",
      "subtitle": "Constructed Open API serverless infrastructure for Toss partnership data syncing",
      "role": "Serverless API Developer",
      "layout": "portrait",
      "image": [
        {
          "src": "/projects/toss/toss_alba_info_1.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_2.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_3.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_4.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss/toss_alba_info_5.mp4",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/toss-alba.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2025.11",
        "end": "2025.12"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Next.js"
        },
        {
          "category": "frontend",
          "name": "React"
        },
        {
          "category": "backend",
          "name": "AWS SDK"
        },
        {
          "category": "backend",
          "name": "Axios"
        },
        {
          "category": "backend",
          "name": "Node.js"
        },
        {
          "category": "backend",
          "name": "TypeScript"
        },
        {
          "category": "devops",
          "name": "GitLab"
        },
        {
          "category": "devops",
          "name": "AWS Lambda"
        },
        {
          "category": "devops",
          "name": "API Gateway"
        }
      ],
      "summary": "A serverless infrastructure building project for Toss data sharing. Modeled and transformed internal database records to fit partner specifications while establishing validation and authorization handlers.",
      "troubleshooting": [
        {
          "problem": "Character corruption and API data loss issues occurred due to legacy non-standard middle dots (・, ㆍ, •) and HTML special entities in raw outbound records failing to match the mapping table (PART_NAME_TO_CODE_MAP).",
          "solution": "Created a normalization pipeline (normalizeMiddleDot) inside AWS Lambda to unify irregular symbols into the standard Unicode middle dot (·), alongside regular expression filters to strip control characters and remove parenthesized tag strings like (청소년불가).",
          "impact": "Successfully resolved all data corruption issues, keeping API data transfer failures at 0%."
        },
        {
          "problem": "During the orchestration of the Simple Apply API (Member ➡️ Recruit ➡️ Field ➡️ Apply), transient network latency or failure at any stage propagated downstream, making debug tracking difficult and returning raw 500 server errors.",
          "solution": "Designed a unified error handler (createErrorResponse) to establish distinct error boundaries, classifying failures into clear application-level error codes (e.g., MEMBER_NOT_FOUND, INVALID_PAGE_PARAMETER) with rich debugging metadata.",
          "impact": "Secured reliable microservices transaction traceability and reduced API troubleshooting resolution times by 70%."
        }
      ],
      "metrics": [
        {
          "label": "Operation Overhead",
          "value": "Serverless Optimized"
        },
        {
          "label": "Auth Validation Rate",
          "value": "100% Secured"
        }
      ],
      "year": "2025",
      "madeAt": "JobKorea (now Worksphere)",
      "isFeatured": true
    },
    {
      "id": "ai-chat",
      "title": "Albamon AI Chatbot Integration & Live Chat Service Enhancement",
      "subtitle": "New development of custom AI chatbot services and enhancement of sleep state recovery & UX in live chat",
      "role": "Frontend Lead",
      "image": [
        {
          "src": "/projects/ai-chat.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/ai-chat.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2025.06",
        "end": "2025.10"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Next.js"
        },
        {
          "category": "frontend",
          "name": "React"
        },
        {
          "category": "frontend",
          "name": "Node.js"
        },
        {
          "category": "frontend",
          "name": "TypeScript"
        },
        {
          "category": "frontend",
          "name": "Vanilla Extract"
        },
        {
          "category": "frontend",
          "name": "Zustand"
        },
        {
          "category": "devops",
          "name": "GitLab"
        },
        {
          "category": "ide",
          "name": "Cursor"
        },
        {
          "category": "ide",
          "name": "Slack"
        },
        {
          "category": "ide",
          "name": "Jira"
        },
        {
          "category": "ide",
          "name": "Confluence"
        },
        {
          "category": "ide",
          "name": "Figma"
        }
      ],
      "summary": "Developed live messaging interfaces with custom AI chatbots. Focused heavily on designing offline-resilient socket connections and seamless user state syncing.",
      "troubleshooting": [
        {
          "problem": "Mobile sleep states and cellular toggling caused socket disconnection, missing packets, and local/remote state mismatches.",
          "solution": "Established a STOMP subscription model backed by automatic exponential backoff reconnection algorithms and UI optimistic updates.",
          "impact": "Secured 100% automatic recovery rates and significantly boosted perceived messaging speeds."
        },
        {
          "problem": "Redis cache infrastructure sent message data in single chunks, hindering chat conversational cues (streaming UX), and presented potential XSS security risks when rendering raw text.",
          "solution": "Engineered a simulated client-side typing animation emulator to mimic streaming feedback, integrated DOMPurify for sanitization, and eliminated iOS rendering quirks.",
          "impact": "Elevated user conversational experience without backend streaming changes, while achieving zero XSS vulnerabilities and securing cross-browser safety."
        }
      ],
      "metrics": [
        {
          "label": "Auto-reconnect Success",
          "value": "100%"
        },
        {
          "label": "Messaging Latency UI",
          "value": "Optimistic"
        }
      ],
      "year": "2025",
      "madeAt": "JobKorea (now Worksphere)",
      "isFeatured": true
    },
    {
      "id": "jobkorea-point-cms",
      "title": "JobKorea Point CMS Development",
      "subtitle": "Admin CMS for Point (BizMoney) issuance, payment/refund approvals & ad budget operations",
      "role": "Frontend UI/UX Developer",
      "image": [],
      "period": {
        "start": "2025.02",
        "end": "2025.03"
      },
      "techStack": [
        { "category": "frontend", "name": "Next.js (App Router)" },
        { "category": "frontend", "name": "TypeScript" },
        { "category": "frontend", "name": "TanStack Query" },
        { "category": "frontend", "name": "React Hook Form" },
        { "category": "frontend", "name": "AG Grid Community" },
        { "category": "frontend", "name": "Day.js" },
        { "category": "devops", "name": "GitLab" },
        { "category": "ide", "name": "Cursor" },
        { "category": "ide", "name": "Slack" },
        { "category": "ide", "name": "Jira" },
        { "category": "ide", "name": "Confluence" },
        { "category": "ide", "name": "Figma" }
      ],
      "summary": "Architected and developed the Point (BizMoney) management CMS frontend using Next.js (App Router) and TypeScript. Implemented AG Grid-based ad budget/payment/refund inquiries, two-stage (1st & 2nd) refund approval workflows, React Hook Form point issuance forms, performance ad suspension controls, and daily/monthly statistics with Excel export.",
      "troubleshooting": [],
      "metrics": [],
      "year": "2025",
      "madeAt": "JobKorea (now Worksphere)",
      "isFeatured": false
    },
    {
      "id": "jobkorea-chat-cms",
      "title": "JobKorea Chat CMS Development",
      "subtitle": "Admin CMS for chat rooms, user reports, banned words, representative channels & analytics",
      "role": "Frontend UI/UX Developer",
      "image": [],
      "period": {
        "start": "2025.01",
        "end": "2025.02"
      },
      "techStack": [
        { "category": "frontend", "name": "Next.js (App Router)" },
        { "category": "frontend", "name": "TypeScript" },
        { "category": "frontend", "name": "TanStack Query" },
        { "category": "frontend", "name": "AG Grid Community" },
        { "category": "frontend", "name": "Day.js" },
        { "category": "frontend", "name": "react-intersection-observer" },
        { "category": "devops", "name": "GitLab" },
        { "category": "ide", "name": "Cursor" },
        { "category": "ide", "name": "Slack" },
        { "category": "ide", "name": "Jira" },
        { "category": "ide", "name": "Confluence" },
        { "category": "ide", "name": "Figma" }
      ],
      "summary": "Architected and developed the chat service operations CMS frontend using Next.js (App Router) and TypeScript. Implemented AG Grid-based chat room & report management, infinite-scrolling chat message views, privacy unmasking & access confirmation workflows, live banned-word CRUD, representative channel management, and statistics dashboards with Excel export.",
      "troubleshooting": [],
      "metrics": [],
      "year": "2025",
      "madeAt": "JobKorea (now Worksphere)",
      "isFeatured": false
    },
    {
      "id": "jobkorea-renewal",
      "title": "JobKorea Service Renewal",
      "subtitle": "Major frontend layout renewal for JobKorea core web interfaces",
      "role": "Frontend Developer (Layout Publishing)",
      "image": [
        {
          "src": "/projects/jobkorea-renewal.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/jobkorea-renewal.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2024.05",
        "end": "2024.12"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Vanilla JS"
        },
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성"
        },
        {
          "category": "devops",
          "name": "Bitbucket"
        },
        {
          "category": "ide",
          "name": "Cursor"
        },
        {
          "category": "ide",
          "name": "Slack"
        },
        {
          "category": "ide",
          "name": "Jira"
        },
        {
          "category": "ide",
          "name": "Confluence"
        },
        {
          "category": "ide",
          "name": "Figma"
        }
      ],
      "summary": "Participated in rebuilding core domains at JobKorea. Redesigned layout markup structures, ensured responsive constraints, and handled frontend optimizations.",
      "troubleshooting": [],
      "metrics": [],
      "links": {
        "demo": "https://www.jobkorea.co.kr"
      },
      "year": "2024",
      "madeAt": "JobKorea (now Worksphere)",
      "isFeatured": false
    },
    {
      "id": "albamon-renewal",
      "title": "Albamon Portal UI Enhancements",
      "subtitle": "Revised markup templates and updated operational stylesheets",
      "role": "Web Publisher",
      "image": [
        {
          "src": "/projects/albamon-renewal.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/albamon-renewal.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2016.02",
        "end": "2016.07"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Vanilla JS"
        },
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성"
        },
        {
          "category": "devops",
          "name": "Bitbucket"
        },
        {
          "category": "ide",
          "name": "Cursor"
        },
        {
          "category": "ide",
          "name": "Slack"
        },
        {
          "category": "ide",
          "name": "Jira"
        },
        {
          "category": "ide",
          "name": "Confluence"
        },
        {
          "category": "ide",
          "name": "Photoshop CS6"
        },
        {
          "category": "ide",
          "name": "Illustrator CS6"
        }
      ],
      "summary": "Maintained and standardizing stylesheet patterns, optimizing layout components, and creating common interactive controls.",
      "troubleshooting": [],
      "metrics": [],
      "links": {
        "demo": "https://www.albamon.com"
      },
      "year": "2016",
      "madeAt": "Kistemp Group Co., Ltd.",
      "isFeatured": false
    },
    {
      "id": "mpss-portal",
      "title": "Public Safety Portal Portal Publishing",
      "subtitle": "Secured government accessibility compliance certification",
      "role": "Web Publisher",
      "image": [
        {
          "src": "/projects/mpss-portal.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/mpss-portal.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2015.09",
        "end": "2016.01"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Vanilla JS"
        },
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성"
        },
        {
          "category": "devops",
          "name": "SVN"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        }
      ],
      "summary": "Designed and standardizing accessibility patterns aligning with public compliance standards. Delivered 100% clean validation results securing government web standard badges.",
      "troubleshooting": [],
      "metrics": [],
      "year": "2015",
      "madeAt": "Hyean",
      "isFeatured": false
    },
    {
      "id": "hanabank-wa",
      "title": "Hana Bank Web Standardization",
      "subtitle": "Web accessibility renewal for Hana Bank enterprise portals",
      "role": "Web Publisher",
      "image": [
        {
          "src": "/projects/hanabank-wa.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/hanabank-wa.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2011.01",
        "end": "2012.10"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성 퍼블리싱"
        },
        {
          "category": "devops",
          "name": "SVN"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        },
        {
          "category": "testing",
          "name": "I-ON (CMS)"
        },
        {
          "category": "ide",
          "name": "Photoshop CS5"
        },
        {
          "category": "ide",
          "name": "Illustrator CS5"
        }
      ],
      "summary": "Drafted corporate publishing templates for bank systems, ensuring seamless assistive screen reader layouts, and debugging browser compatibility issues.",
      "troubleshooting": [],
      "metrics": [],
      "links": {
        "demo": "https://www.hanabank.com"
      },
      "year": "2011",
      "madeAt": "Netrue Consulting Group",
      "isFeatured": false
    },
    {
      "id": "ezwel-welfare",
      "title": "Ezwel Welfare Center Web Standardization",
      "subtitle": "Web standardization framework and Web Accessibility certification compliance",
      "role": "Ezwel Welfare Center Project Web Publisher",
      "image": [
        {
          "src": "/projects/ezwel-welfare.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/ezwel-welfare.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2015.07",
        "end": "2015.08"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "Vanilla JS"
        },
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "frontend",
          "name": "HTML5 / CSS3"
        },
        {
          "category": "frontend",
          "name": "웹 표준 & 웹 접근성"
        },
        {
          "category": "devops",
          "name": "SVN"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        }
      ],
      "summary": "Designed a web standardization framework for structured UI development on the Ezwel Welfare Center portal and successfully acquired the national Web Accessibility quality mark.",
      "troubleshooting": [
        {
          "problem": "Lack of accessibility compliance in complex form layouts for assistive devices (screen readers).",
          "solution": "Applied WAI-ARIA specs to map logical label-input matchings and refactored keyboard focus order to align with markup standards.",
          "impact": "Successfully passed the Web Accessibility audit and significantly improved accessibility for visually impaired users."
        }
      ],
      "metrics": [
        {
          "label": "Accessibility Pass Rate",
          "value": "100%"
        },
        {
          "label": "Certification",
          "value": "WA Quality Mark"
        }
      ],
      "year": "2015",
      "madeAt": "A-Mass Consulting",
      "isFeatured": false
    },
    {
      "id": "hongkong-ebook",
      "title": "Hong Kong Government e-book Multi-Device Markup",
      "subtitle": "Multi-device layout implementation and web optimization for global collaboration",
      "role": "Web Publisher (Overseas Experience)",
      "image": [
        {
          "src": "/projects/hongkong-ebook.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/hongkong-ebook.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2013.02",
        "end": "2014.02"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "jQuery"
        },
        {
          "category": "devops",
          "name": "SVN"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        },
        {
          "category": "ide",
          "name": "Trello"
        },
        {
          "category": "ide",
          "name": "Photoshop CS6"
        },
        {
          "category": "ide",
          "name": "Illustrator CS6"
        },
        {
          "category": "ide",
          "name": "InDesign CS6"
        }
      ],
      "summary": "Led multi-device markup and performance optimization for the Hong Kong Government e-book project as part of an overseas collaboration, delivering responsive templates.",
      "troubleshooting": [
        {
          "problem": "Scroll stuttering and slow page rendering caused by loading large volumes of text and images on a single page in mobile environments.",
          "solution": "Optimized layouts with CSS hardware acceleration and implemented resource lazy-loading patterns.",
          "impact": "Greatly improved scroll performance and reduced initial page load times on mobile web viewers."
        }
      ],
      "metrics": [
        {
          "label": "Render Performance",
          "value": "Optimized"
        },
        {
          "label": "Device Compatibility",
          "value": "Fully Responsive"
        }
      ],
      "year": "2013",
      "madeAt": "Hong Kong local firm",
      "isFeatured": false
    },
    {
      "id": "mirae-asset-vietnam",
      "title": "Mirae Asset Vietnam Branch Global Corporate Website",
      "subtitle": "Multi-lingual support and global corporate web publishing",
      "role": "Web Publisher",
      "image": [
        {
          "src": "/projects/mirae-asset-vietnam.png",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/projects/mirae-asset-vietnam.png",
          "width": 1280,
          "height": 720
        }
      ],
      "period": {
        "start": "2007.12",
        "end": "2007.12"
      },
      "techStack": [
        {
          "category": "frontend",
          "name": "HTML / CSS"
        },
        {
          "category": "frontend",
          "name": "UI퍼블리싱 및 모션"
        },
        {
          "category": "ide",
          "name": "EditPlus"
        },
        {
          "category": "ide",
          "name": "Photoshop CS2"
        }
      ],
      "summary": "Built the multi-lingual global corporate website for Mirae Asset Vietnam branch, ensuring regional alignment and strict cross-browser compatibility.",
      "troubleshooting": [
        {
          "problem": "Layout misalignment across different browsers due to variations in multilingual font sizes and text lengths (Vietnamese & English).",
          "solution": "Adopted a fluid grid layout and structured CSS alignments conforming to legacy cross-browsing standards.",
          "impact": "Prevented multilingual layout breakage and maintained visual consistency across all key web browsers."
        }
      ],
      "metrics": [
        {
          "label": "Multilingual Support",
          "value": "VN / EN"
        },
        {
          "label": "Cross-Browsing",
          "value": "100% Compatible"
        }
      ],
      "year": "2007",
      "madeAt": "Mirae Asset",
      "isFeatured": false
    }
  ],
  "skills": [
    {
      "title": "Core Technologies",
      "skills": [
        "Next.js (App Router)",
        "React",
        "TypeScript",
        "JavaScript (ES6+)",
        "jQuery",
        "vanilla-extract",
        "SCSS (Sass)",
        "Zustand",
        "TanStack Query",
        "React Hook Form",
        "AG Grid",
        "Day.js",
        "Axios"
      ]
    },
    {
      "title": "Real-time Communication",
      "skills": [
        "WebSocket",
        "StompJS",
        "SockJS"
      ]
    },
    {
      "title": "Backend & Cloud",
      "skills": [
        "Node.js",
        "AWS API Gateway",
        "AWS Lambda (Serverless)",
        "AWS S3",
        "AWS SDK",
        "REST API Design",
        "Bearer Token Auth"
      ]
    },
    {
      "title": "Markup & Accessibility",
      "skills": [
        "Semantic HTML / CSS",
        "Web Accessibility (WA Certified)",
        "Responsive Web Layouts",
        "Cross-Browser Compatibility",
        "SEO Optimization"
      ]
    },
    {
      "title": "Analytics & Performance",
      "skills": [
        "GA4 (Google Analytics 4)",
        "Lighthouse"
      ]
    },
    {
      "title": "Collaboration & Design Tools",
      "skills": [
        "Git",
        "GitHub",
        "GitLab",
        "Bitbucket",
        "SVN",
        "Jira",
        "Confluence",
        "Slack",
        "Trello",
        "Figma",
        "Photoshop",
        "Illustrator",
        "InDesign",
        "VS Code",
        "Cursor",
        "Kiro"
      ]
    }
  ]
};
