import { CalendarCheck, PackageCheck, Sparkles, WashingMachine } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const steps = [
  { icon: WashingMachine, title: "Préparez votre linge", description: "Votre linge doit être propre, lavé, sec et prêt à repasser." },
  { icon: CalendarCheck, title: "Prenez rendez-vous", description: "Contactez-nous simplement par SMS pour convenir d’un créneau." },
  { icon: Sparkles, title: "Nous repassons avec soin", description: "Chaque pièce est traitée avec attention, puis pliée soigneusement." },
  { icon: PackageCheck, title: "Récupération ou livraison", description: "Livraison possible sur rendez-vous, gratuite à partir de 5 kg." },
] as const;

export function Process() {
  return (
    <section className="section section--tinted" id="fonctionnement"><div className="container">
      <SectionHeading align="center" eyebrow="Comment ça marche" title={<>Simple, local et <em>sans contrainte</em></>} description="Quatre étapes simples pour retrouver un linge impeccable." />
      <ol className="process-grid">
        {steps.map(({ icon: Icon, title, description }, index) => (
          <li className="process-step" key={title}>
            <div className="process-step__icon" aria-hidden="true"><Icon size={26} strokeWidth={1.55} /><span>{index + 1}</span></div>
            <h3>{title}</h3><p>{description}</p>
          </li>
        ))}
      </ol>
    </div></section>
  );
}
