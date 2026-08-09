import { Leaf, MessageCircle, Phone } from "lucide-react";
import { business, navigation } from "@/data/business";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div><a className="brand brand--footer" href="#accueil"><span className="brand__mark" aria-hidden="true"><Leaf size={17} strokeWidth={1.7} /></span><span>{business.name}</span></a><p>{business.promise}<br />à Ittenheim et dans les environs.</p></div>
        <div className="footer__nav"><strong>Navigation</strong>{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
        <div className="footer__contact"><strong>Nous contacter</strong><a href={business.smsHref}><MessageCircle size={16} />Envoyer un SMS</a><a href={business.telHref}><Phone size={16} />{business.phoneDisplay}</a><span>SMS de préférence</span></div>
      </div>
      <div className="container footer__bottom"><span>© {new Date().getFullYear()} {business.name}</span><span>Service de repassage local • Ittenheim, France</span></div>
    </footer>
  );
}
