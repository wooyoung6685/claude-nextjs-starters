export const SITE_CONFIG = {
  name: "스타터킷",
  title: "범용 웹 스타터킷 | Next.js 16 + Tailwind CSS",
  description:
    "Next.js 16, TypeScript, Tailwind CSS v4, shadcn/UI로 만든 프로덕션 준비 완료된 웹 스타터킷",
  url: "https://example.com",
  ogImage: "https://example.com/og.png",
  keywords: ["Next.js", "Tailwind CSS", "shadcn/UI", "TypeScript", "Starter"],
} as const;

export const NAVIGATION_ITEMS = [
  {
    title: "기능",
    href: "#features",
    description: "우리의 핵심 기능들을 살펴보세요",
  },
  {
    title: "가격",
    href: "#pricing",
    description: "투명한 가격 정책",
  },
  {
    title: "문서",
    href: "https://nextjs.org/docs",
    description: "Next.js 공식 문서",
  },
  {
    title: "블로그",
    href: "#blog",
    description: "최신 뉴스와 팁",
  },
] as const;

export const SOCIAL_LINKS = {
  github: "https://github.com",
  twitter: "https://twitter.com",
  linkedin: "https://linkedin.com",
} as const;

export const PRICING_PLANS = [
  {
    id: "free",
    name: "무료",
    price: 0,
    currency: "원",
    period: "영구",
    description: "시작하기 좋은 플랜",
    features: [
      "기본 컴포넌트",
      "다크 모드",
      "커뮤니티 지원",
      "소스 코드 접근",
    ],
  },
  {
    id: "pro",
    name: "프로",
    price: 99,
    currency: "$",
    period: "월간",
    description: "전문가를 위한 플랜",
    features: [
      "모든 기능",
      "우선 지원",
      "정기 업데이트",
      "프리미엄 컴포넌트",
      "고급 템플릿",
      "성능 최적화 가이드",
    ],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "엔터프라이즈",
    price: null,
    currency: "$",
    period: "연간",
    description: "팀을 위한 플랜",
    features: [
      "모든 프로 기능",
      "전담 지원",
      "커스텀 개발",
      "SLA 보장",
      "온사이트 교육",
      "무제한 프로젝트",
    ],
  },
] as const;
