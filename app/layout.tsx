import type { Metadata } from "next";
import { Header } from "@/components/school/header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "آموزش و پرورش شهرستان صحنه | دبستان هوشمند", template: "%s | آموزش و پرورش شهرستان صحنه" },
  description: "پایه‌های اول تا ششم دبستان صحنه، درس‌های هر پایه و همیار ویژهٔ پرسش‌های درسی.",
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl">
    <head><link rel="preload" href="/fonts/vazirmatn-fa.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
    <body><a className="skip-link" href="#main">رفتن به محتوای صفحه</a><Header />{children}</body>
  </html>;
}
