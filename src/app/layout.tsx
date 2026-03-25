import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedAI | 맞춤형 재활을 모두에게",
  description:
    "AI 기반 근골격계 재활 솔루션으로 누구나 쉽고 개인화된 재활을 경험할 수 있습니다.",
  keywords: ["재활", "AI", "근골격계", "디지털 헬스", "디지털 치료제"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
