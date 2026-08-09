import { MessageCircle } from "lucide-react";
import { business } from "@/data/business";

export function MobileSmsCta() {
  return (
    <div className="mobile-cta">
      <a href={business.smsHref} aria-label={`Envoyer un SMS au ${business.phoneDisplay}`}>
        <MessageCircle size={20} aria-hidden="true" /> Envoyer un SMS
      </a>
    </div>
  );
}
