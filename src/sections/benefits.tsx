import { Clock3, HandHeart, House, Shirt } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const benefits = [
  { icon: Shirt, title: "Repassage soigné", text: "Des vêtements traités avec attention, pièce après pièce." },
  { icon: HandHeart, title: "Respect du linge", text: "Une approche délicate, adaptée à chaque vêtement confié." },
  { icon: House, title: "Service local", text: "Un service de proximité à Ittenheim et dans les environs." },
  { icon: Clock3, title: "Flexible et fiable", text: "Un créneau convenu simplement, selon vos besoins et les disponibilités." },
] as const;

export function Benefits() {
  return (
    <section className="section section--benefits" id="avantages"><div className="container">
      <SectionHeading align="center" eyebrow="Pourquoi nous choisir" title={<>Un service qui prend soin de <em>l’essentiel</em></>} />
      <div className="benefits-grid">{benefits.map(({ icon: Icon, title, text }) => (
        <article className="benefit-card" key={title}><span className="benefit-card__icon" aria-hidden="true"><Icon size={25} strokeWidth={1.55} /></span><h3>{title}</h3><p>{text}</p></article>
      ))}</div>
    </div></section>
  );
}
