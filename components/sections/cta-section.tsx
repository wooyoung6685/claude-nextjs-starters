import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-primary/80 p-8 md:p-16 lg:p-24">
          {/* 배경 이펙트 */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />

          <div className="flex flex-col items-center text-center gap-8 max-w-2xl mx-auto relative z-10">
            {/* 제목 */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-white">
              지금 바로 시작하세요
            </h2>

            {/* 설명 */}
            <p className="text-lg md:text-xl text-white/90 max-w-xl">
              프로덕션 준비가 완료된 스타터킷으로 오늘부터 프로젝트를
              시작하세요. 설정 없이 즉시 개발을 시작할 수 있습니다.
            </p>

            {/* CTA 버튼 */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2"
              >
                지금 시작하기
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                문서 읽기
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
