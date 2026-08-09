import { Leaf, MessageCircle, Phone, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { business } from "@/data/business";

export function Contact() {
  return (
    <section className="section section--contact" id="contact"><div className="container contact-card">
      <Leaf className="contact-leaf contact-leaf--one" aria-hidden="true" /><Leaf className="contact-leaf contact-leaf--two" aria-hidden="true" />
      <div className="contact-card__content">
        <div className="contact-kicker"><Sparkles size={15} />Un linge impeccable vous attend</div>
        <h2>Prêt à vous libérer du repassage ?</h2>
        <p>Envoyez-nous un SMS pour nous indiquer votre commune, la quantité de linge approximative et vos disponibilités.</p>
        <div className="contact-card__actions">
          <ButtonLink href={business.smsHref} variant="light"><MessageCircle size={19} aria-hidden="true" />Envoyer un SMS</ButtonLink>
          <a className="phone-link" href={business.telHref}><Phone size={18} aria-hidden="true" />{business.phoneDisplay}</a>
        </div>
        <small>Contact par SMS de préférence</small>
      </div>
    </div></section>
  );
}
