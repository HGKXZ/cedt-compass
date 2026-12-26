import { IBM_Plex_Sans_Thai } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { readPreference } from "@/lib/preferences";
import { SITE_URL } from "@/lib/site";

// next/font downloads this at build time and serves it from our own origin.
const font = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "CEDT Compass | ทางลัดไปยังเว็บไซต์ของสาขา CEDT",
  description: 
    "CEDT Compass รวมเว็บไซต์ทั้งหมดของสาขา CEDT คณะวิศวกรรมศาสตร์ จุฬาลงกรณ์มหาวิทยาลัยไว้ในที่เดียว ทั้งลงทะเบียนวิชาเลือก Capstone ดูผลการเรียนและสมรรถนะ สมัครและประเมินการฝึกงาน และแลกแต้มกิจกรรม Talent Journey",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CEDT Compass",
    description:
      "CEDT Compass รวมเว็บไซต์ทั้งหมดของสาขา CEDT คณะวิศวกรรมศาสตร์ จุฬาลงกรณ์มหาวิทยาลัยไว้ในที่เดียว ทั้งลงทะเบียนวิชาเลือก Capstone ดูผลการเรียนและสมรรถนะ สมัครและประเมินการฝึกงาน และแลกแต้มกิจกรรม Talent Journey",
    url: SITE_URL,
    siteName: "CEDT Compass",
    locale: "th_TH",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}) {
  const lang = readPreference(await cookies(), "lang");

  return (
    <html lang={lang}>
      <body className={font.className}>{children}</body>
    </html>
  );
}
