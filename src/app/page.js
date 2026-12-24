import { cookies } from "next/headers";
import CompassPage from "@/components/CompassPage";
import { readPreference } from "@/lib/preferences";
import { SITE_URL } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CEDT Compass",
  alternateName: ["CEDT Compass ทางลัดเว็บไซต์ CEDT"],
  url: SITE_URL,
};

export default async function Home() {
  const cookieStore = await cookies();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <CompassPage
        initialLang={readPreference(cookieStore, "lang")}
        initialTheme={readPreference(cookieStore, "theme")}
      />
    </>
  );
}