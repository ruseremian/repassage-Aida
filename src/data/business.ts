export const business = {
  name: "Repassage Aïda",
  headline: "Repassage à domicile",
  location: "Ittenheim et ses environs",
  promise: "Linge propre repassé avec soin",
  phoneDisplay: "06 20 23 44 48",
  phoneE164: "+33620234448",
  smsHref: "sms:+33620234448",
  telHref: "tel:+33620234448",
  basePrice: 8,
  deliveryThreshold: 5,
  surcharges: [
    { label: "Chemise", price: "+1 €", description: "Repassage soigneux, pliée avec soin" },
    { label: "Robe", price: "+2 €", description: "Robes longues et courtes" },
  ],
} as const;

export const navigation = [
  { label: "Le service", href: "#service" },
  { label: "Comment ça marche", href: "#fonctionnement" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "FAQ", href: "#faq" },
] as const;

export const faqs = [
  { question: "Le linge doit-il être lavé ?", answer: "Oui. Le service concerne le linge propre, lavé et prêt à être repassé." },
  { question: "Comment prendre rendez-vous ?", answer: "Envoyez simplement un SMS au 06 20 23 44 48. Nous conviendrons ensemble d’un créneau." },
  { question: "Proposez-vous la livraison ?", answer: "Oui, à Ittenheim et dans les communes voisines, sur rendez-vous. La livraison est gratuite à partir de 5 kg." },
  { question: "Combien coûte le repassage ?", answer: "Le tarif est de 8 € par kilo de linge propre, avec un supplément de 1 € par chemise et de 2 € par robe." },
  { question: "Quel est le délai ?", answer: "Le délai est convenu avec vous au moment de la prise de rendez-vous, selon la quantité de linge et les disponibilités." },
] as const;
