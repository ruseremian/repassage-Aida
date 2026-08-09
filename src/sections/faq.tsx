import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/data/business";

export function FAQ() {
  return (
    <section className="section section--tinted" id="faq"><div className="container faq-layout">
      <SectionHeading eyebrow="Questions fréquentes" title={<>Tout ce qu’il faut <em>savoir</em></>} description="Une question avant de nous confier votre linge ? Vous trouverez probablement la réponse ici." />
      <div className="faq-list">{faqs.map((item) => (
        <details className="faq-item" key={item.question}><summary>{item.question}<ChevronDown size={20} aria-hidden="true" /></summary><p>{item.answer}</p></details>
      ))}</div>
    </div></section>
  );
}
