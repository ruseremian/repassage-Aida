import { Leaf, MapPin, MessageCircle, Shirt, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { business } from "@/data/business";

export function Hero() {
  return (
    <section className="hero" id="accueil">
      <div className="hero__wash" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__location"><MapPin size={16} aria-hidden="true" />{business.location}</div>
          <h1>Repassage<span>à domicile</span></h1>
          <p className="hero__promise">{business.promise}</p>
          <p className="hero__copy">Confiez-nous votre linge propre et récupérez-le parfaitement repassé, plié avec soin et prêt à ranger.</p>
          <div className="hero__actions">
            <ButtonLink href={business.smsHref}><MessageCircle size={19} aria-hidden="true" />Envoyer un SMS</ButtonLink>
            <ButtonLink href="#tarifs" variant="secondary">Voir les tarifs</ButtonLink>
          </div>
          <div className="hero__reassurance" role="group" aria-label="Qualités du service">
            <span>Service professionnel</span><i aria-hidden="true" /><span>Respect du linge</span><i aria-hidden="true" /><span>Flexible et fiable</span>
          </div>
        </div>
        <div className="hero__visual" role="img" aria-label="Illustration de linge plié avec soin">
          <Leaf className="hero-leaf hero-leaf--one" aria-hidden="true" />
          <Leaf className="hero-leaf hero-leaf--two" aria-hidden="true" />
          <div className="hero__frame">
            <div className="visual-kicker"><Sparkles size={15} aria-hidden="true" />Le soin du détail</div>
            <div className="linen-stack" aria-hidden="true">
              <div className="linen linen--back" /><div className="linen linen--middle" />
              <div className="linen linen--front"><Shirt size={70} strokeWidth={1.15} /><span className="linen__fold" /></div>
            </div>
            <div className="care-seal" aria-hidden="true"><Sparkles size={17} /><span>repassé</span><strong>avec soin</strong></div>
            <p className="visual-caption"><span>Propre</span><span>Plié</span><span>Prêt à ranger</span></p>
          </div>
        </div>
      </div>
      <div className="hero__scroll" aria-hidden="true"><span />Découvrez le service</div>
    </section>
  );
}
