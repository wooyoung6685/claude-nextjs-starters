import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PricingPlan {
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: "무료",
    description: "시작하기 좋은 플랜",
    price: "0",
    period: "영구",
    features: [
      "기본 컴포넌트",
      "다크 모드",
      "커뮤니티 지원",
      "소스 코드 접근",
    ],
  },
  {
    name: "프로",
    description: "전문가를 위한 플랜",
    price: "99",
    period: "월간",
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
    name: "엔터프라이즈",
    description: "팀을 위한 플랜",
    price: "맞춤",
    period: "연간",
    features: [
      "모든 프로 기능",
      "전담 지원",
      "커스텀 개발",
      "SLA 보장",
      "온사이트 교육",
      "무제한 프로젝트",
    ],
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        {/* 헤더 */}
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
            간단한 가격 정책
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            모든 규모의 팀과 프로젝트를 위한 플랜
          </p>
        </div>

        {/* 가격 플랜 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative flex flex-col ${
                plan.highlighted ? "border-2 border-primary md:scale-105 shadow-lg" : ""
              }`}
            >
              {plan.highlighted && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                  인기
                </Badge>
              )}

              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.price !== "맞춤" && (
                    <span className="text-muted-foreground ml-2">
                      / {plan.period}
                    </span>
                  )}
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  {plan.price === "맞춤" ? "문의하기" : "시작하기"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
