import { Check, MessageCircle, Shirt, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { business } from "@/data/business";

export function Pricing() {
  return (
    <section className="section section--pricing" id="tarifs"><div className="container">
      <SectionHeading align="center" eyebrow="Tarifs" title={<>Des tarifs simples, <em>sans surprise</em></>} description="Vous payez uniquement en fonction du poids de votre linge propre et des pièces particulières." />
      <article className="pricing-card">
        <div className="pricing-card__main">
          <div className="pricing-card__label"><Sparkles size={17} aria-hidden="true" />Repassage</div>
          <div className="price"><strong>{business.basePrice} €</strong><span>/ kg</span></div>
          <p>de linge propre</p>
          <div className="pricing-card__note"><Check size={17} aria-hidden="true" />Linge lavé et prêt à repasser</div>
        </div>
        <div className="pricing-card__details">
          <h3>Pièces particulières</h3>
          {business.surcharges.map((item) => (
            <div className="price-row" key={item.label}>
              <span className="price-row__icon" aria-hidden="true"><Shirt size={20} strokeWidth={1.55} /></span>
              <div><strong>{item.label}</strong><small>{item.description}</small></div><b>{item.price}</b>
            </div>
          ))}
          <div className="delivery-highlight"><span aria-hidden="true"><Check size={18} /></span><div><strong>Livraison gratuite dès 5 kg</strong><small>Ittenheim et environs, sur rendez-vous</small></div></div>
          <ButtonLink href={business.smsHref}><MessageCircle size={18} aria-hidden="true" />Demander un créneau</ButtonLink>
        </div>
      </article>
    </div></section>
  );
}
