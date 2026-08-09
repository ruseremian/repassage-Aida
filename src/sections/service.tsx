import { HandHeart, Shirt, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const services = [
  { icon: Shirt, title: "Votre linge propre", description: "Linge lavé, sec et prêt à repasser, confié sur rendez-vous." },
  { icon: HandHeart, title: "Un geste soigneux", description: "Chaque pièce est traitée avec attention et respect." },
  { icon: Sparkles, title: "Prêt à ranger", description: "Votre linge est repassé et plié avec soin pour vous simplifier le quotidien." },
] as const;

export function Service() {
  return (
    <section className="section section--service" id="service"><div className="container">
      <SectionHeading eyebrow="Le service" title={<>Du temps retrouvé, <em>sans compromis</em> sur le soin</>} description="Un service de proximité pensé pour celles et ceux qui souhaitent retrouver un linge impeccable, sans y consacrer leurs soirées." />
      <div className="service-grid">
        {services.map(({ icon: Icon, title, description }, index) => (
          <article className="service-card" key={title}>
            <div className="service-card__top"><span className="icon-box" aria-hidden="true"><Icon size={25} strokeWidth={1.6} /></span><span className="card-index">0{index + 1}</span></div>
            <h3>{title}</h3><p>{description}</p>
          </article>
        ))}
      </div>
    </div></section>
  );
}
