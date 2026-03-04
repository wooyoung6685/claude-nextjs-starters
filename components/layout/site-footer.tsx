import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  제품: [
    { title: "기능", href: "#features" },
    { title: "가격", href: "#pricing" },
    { title: "보안", href: "#" },
  ],
  리소스: [
    { title: "문서", href: "https://nextjs.org/docs" },
    { title: "가이드", href: "#" },
    { title: "API", href: "#" },
  ],
  회사: [
    { title: "블로그", href: "#" },
    { title: "채용", href: "#" },
    { title: "문의", href: "#" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* 메인 푸터 콘텐츠 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* 브랜드 섹션 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">S</span>
              </div>
              <span className="font-bold">스타터킷</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Next.js 16 기반의 현대적인 웹 개발 스타터킷
            </p>
          </div>

          {/* 제품 링크 */}
          <div>
            <h4 className="font-semibold mb-4">제품</h4>
            <ul className="space-y-2">
              {footerLinks.제품.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 리소스 링크 */}
          <div>
            <h4 className="font-semibold mb-4">리소스</h4>
            <ul className="space-y-2">
              {footerLinks.리소스.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 회사 링크 */}
          <div>
            <h4 className="font-semibold mb-4">회사</h4>
            <ul className="space-y-2">
              {footerLinks.회사.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 구분선 */}
        <Separator className="mb-8" />

        {/* 하단 섹션 */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 스타터킷. 모든 권리 보유.
          </p>

          {/* 소셜 링크 */}
          <div className="flex items-center gap-4">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Twitter className="w-5 h-5" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
