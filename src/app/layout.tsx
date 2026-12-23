import type { Metadata } from "next";
import { pretendard, hsFont, okFont } from "@/lib/fonts";
import EmotionRegistry from "@/lib/EmotionRegistry";
import "./globals.css";

export const metadata: Metadata = {
  title: "오늘만! 계약연애소",
  description: "크리스마스에 함께할 데이트 티켓을 등록하고 원하는 만남에 지원하세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${hsFont.variable} ${okFont.variable}`}
    >
      <body>
        <EmotionRegistry>{children}</EmotionRegistry>
      </body>
    </html>
  );
}
