import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "이 스타터킷은 어떤 프로젝트에 사용할 수 있나요?",
    answer:
      "랜딩 페이지, 마케팅 사이트, SaaS, 대시보드 등 거의 모든 웹 프로젝트에 사용할 수 있습니다. 기본 구조가 랜딩 페이지 중심이지만, 쉽게 수정하여 다양한 용도로 활용 가능합니다.",
  },
  {
    question: "라이선스는 어떻게 되나요?",
    answer:
      "MIT 라이선스로 제공되므로, 개인 프로젝트와 상업 프로젝트 모두에서 자유롭게 사용할 수 있습니다.",
  },
  {
    question: "지원하는 브라우저는?",
    answer:
      "모든 최신 브라우저(Chrome, Firefox, Safari, Edge)를 지원합니다. IE는 지원하지 않습니다.",
  },
  {
    question: "다크 모드를 기본으로 설정할 수 있나요?",
    answer:
      "네, next-themes의 defaultTheme 옵션으로 'dark', 'light', 'system' 중 하나를 선택할 수 있습니다.",
  },
  {
    question: "shadcn/UI 외의 다른 UI 라이브러리를 사용할 수 있나요?",
    answer:
      "물론입니다! shadcn/UI는 단순히 Radix UI와 Tailwind를 조합한 것이므로, 필요하면 다른 라이브러리로 교체 가능합니다.",
  },
  {
    question: "데이터베이스 설정은 포함되어 있나요?",
    answer:
      "아니오, 스타터킷은 프론트엔드 구조만 제공합니다. 필요한 백엔드와 데이터베이스는 직접 구성해야 합니다. Supabase, Firebase 등을 추천합니다.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* 헤더 */}
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
            자주 묻는 질문
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            스타터킷에 대해 자주 받는 질문들을 모았습니다
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
