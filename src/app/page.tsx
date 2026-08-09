import { Navbar } from "@/components/navbar";
import { MobileSmsCta } from "@/components/mobile-sms-cta";
import { business, faqs } from "@/data/business";
import { SITE_URL } from "@/lib/site";
import { Area } from "@/sections/area";
import { Benefits } from "@/sections/benefits";
import { Contact } from "@/sections/contact";
import { FAQ } from "@/sections/faq";
import { Footer } from "@/sections/footer";
import { Hero } from "@/sections/hero";
import { Pricing } from "@/sections/pricing";
import { Process } from "@/sections/process";
import { Service } from "@/sections/service";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      url: SITE_URL,
      name: business.name,
      description: "Service de repassage à domicile à Ittenheim et ses environs.",
      telephone: business.phoneE164,
      priceRange: "6,50 € à 8 € / kg",
      areaServed: { "@type": "City", name: "Ittenheim", containedInPlace: { "@type": "Country", name: "France" } },
      availableLanguage: "fr",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Navbar />
      <main><Hero /><Service /><Process /><Pricing /><Area /><Benefits /><FAQ /><Contact /></main>
      <Footer /><MobileSmsCta />
    </>
  );
}
