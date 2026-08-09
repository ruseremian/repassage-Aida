import { Leaf, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { business, navigation } from "@/data/business";

export function Navbar() {
  return (
    <header className="site-header">
      <div className="container navbar">
        <a className="brand" href="#accueil" aria-label="Repassage Aïda — accueil">
          <span className="brand__mark" aria-hidden="true"><Leaf size={17} strokeWidth={1.7} /></span>
          <span>{business.name}</span>
        </a>
        <nav className="nav-links" aria-label="Navigation principale">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <ButtonLink className="navbar__cta" href={business.smsHref}>
          <MessageCircle size={17} aria-hidden="true" /> Envoyer un SMS
        </ButtonLink>
      </div>
    </header>
  );
}
