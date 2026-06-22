import type { Metadata, Viewport } from "next";
import { Noto_Serif_KR } from "next/font/google";
import "./globals.css";

const notoSerifKR = Noto_Serif_KR({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-noto-serif-kr",
});

export const metadata: Metadata = {
  title: "돌파구",
  description: "워리스톤과 함께하는 당신만의 쉼표",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${notoSerifKR.variable} dark h-full`}>
      <body className="min-h-full flex flex-col antialiased" style={{ fontFamily: "var(--font-noto-serif-kr), serif" }}>
        {children}
      </body>
    </html>
  );
}
