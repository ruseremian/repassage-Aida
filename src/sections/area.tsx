import { MapPin, MessageCircle, Truck } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { business } from "@/data/business";

export function Area() {
  return (
    <section className="section section--area" id="zone"><div className="container area-card">
      <div className="area-card__map" aria-hidden="true">
        <div className="map-ring map-ring--large" /><div className="map-ring map-ring--small" />
        <div className="map-pin"><MapPin size={30} strokeWidth={1.7} /></div>
        <span className="map-label map-label--main">Ittenheim</span><span className="map-label map-label--nearby">Communes voisines</span>
      </div>
      <div className="area-card__content">
        <p className="eyebrow">Livraison & zone d’intervention</p><h2>Ittenheim et <em>ses environs</em></h2>
        <p>Collecte et livraison possibles sur rendez-vous à Ittenheim et dans les communes voisines. La livraison est offerte à partir de 5 kg.</p>
        <div className="area-card__question"><Truck size={21} aria-hidden="true" /><span>Vous habitez aux alentours ? Écrivez-nous pour vérifier si nous pouvons nous déplacer jusqu’à chez vous.</span></div>
        <ButtonLink href={business.smsHref} variant="secondary"><MessageCircle size={18} aria-hidden="true" />Vérifier ma commune</ButtonLink>
      </div>
    </div></section>
  );
}
