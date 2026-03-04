import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 overflow-hidden">
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />

      <div className="container relative mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-8 max-w-3xl mx-auto">
          {/* Badge */}
          <Badge variant="outline" className="rounded-full">
            ✨ 새로운 스타터킷 출시
          </Badge>

          {/* 제목 */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
            현대적인 웹 개발의
            <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {" "}
              새로운 시작
            </span>
          </h1>

          {/* 설명 */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            Next.js 16, TypeScript, Tailwind CSS v4, shadcn/UI로 만든 완벽한
            스타터킷. 프로덕션 준비 완료된 컴포넌트와 레이아웃으로 빠르게
            시작하세요.
          </p>

          {/* CTA 버튼 */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button size="lg" className="gap-2">
              시작하기
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline">
              문서 보기
            </Button>
          </div>

          {/* 통계 */}
          <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border w-full">
            <div>
              <div className="text-2xl md:text-3xl font-bold">50+</div>
              <p className="text-sm text-muted-foreground">재사용 컴포넌트</p>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold">100%</div>
              <p className="text-sm text-muted-foreground">TypeScript 지원</p>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold">∞</div>
              <p className="text-sm text-muted-foreground">확장 가능</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
