import {
  Layout,
  Palette,
  Zap,
  Lock,
  Settings,
  Smartphone,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: Feature[] = [
  {
    title: "현대적 UI",
    description: "shadcn/UI 기반의 깔끔하고 확장 가능한 컴포넌트",
    icon: <Layout className="w-6 h-6" />,
  },
  {
    title: "다크 모드",
    description: "next-themes로 완벽히 구현된 다크/라이트 모드 지원",
    icon: <Palette className="w-6 h-6" />,
  },
  {
    title: "번개 빠름",
    description: "Next.js 16의 최신 최적화 기술로 극빠른 성능",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "타입 안전",
    description: "TypeScript로 안전하고 자가 문서화되는 코드",
    icon: <Lock className="w-6 h-6" />,
  },
  {
    title: "설정 유연",
    description: "Tailwind CSS v4로 완전히 커스터마이징 가능",
    icon: <Settings className="w-6 h-6" />,
  },
  {
    title: "반응형",
    description: "모바일부터 데스크탑까지 완벽한 반응형 디자인",
    icon: <Smartphone className="w-6 h-6" />,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* 헤더 */}
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
            강력한 기능들
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            프로덕션 환경에서 필요한 모든 것이 포함되어 있습니다
          </p>
        </div>

        {/* 기능 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border border-border/50 hover:border-primary/50 transition-colors group"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
