import { Check, MessageCircle, Shirt } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { business } from "@/data/business";

export function Pricing() {
  return (
    <section className="section section--pricing" id="tarifs">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Tarifs"
          title={<>Des tarifs simples, <em>sans surprise</em></>}
          description="Un tarif dégressif selon le poids de votre linge propre, avec des suppléments clairement indiqués."
        />

        <article className="pricing-panel">
          <ul className="pricing-tiers" aria-label="Tarifs de repassage par poids">
            {business.pricingTiers.map((tier) => (
              <li
                className={`pricing-tier${"badge" in tier ? " pricing-tier--featured" : ""}`}
                key={tier.label}
              >
                {"badge" in tier ? <span className="pricing-tier__badge">{tier.badge}</span> : null}
                <h3>{tier.label}</h3>
                <p className="pricing-tier__price">
                  <strong>{tier.price}</strong>
                  <span>/ kg</span>
                </p>
              </li>
            ))}
          </ul>

          <div className="pricing-panel__footer">
            <div className="pricing-supplements">
              <h3>Suppléments</h3>
              <div className="pricing-supplements__list">
                {business.surcharges.map((item) => (
                  <div className="supplement-row" key={item.label}>
                    <span className="supplement-row__icon" aria-hidden="true">
                      <Shirt size={20} strokeWidth={1.55} />
                    </span>
                    <strong>{item.label}</strong>
                    <b>{item.price}</b>
                  </div>
                ))}
              </div>
            </div>

            <div className="pricing-panel__delivery">
              <div className="delivery-highlight">
                <span aria-hidden="true"><Check size={18} /></span>
                <div>
                  <strong>Livraison gratuite dès 5 kg</strong>
                  <small>Ittenheim et environs, sur RDV</small>
                </div>
              </div>
              <ButtonLink href={business.smsHref}>
                <MessageCircle size={18} aria-hidden="true" />
                Demander un créneau
              </ButtonLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
