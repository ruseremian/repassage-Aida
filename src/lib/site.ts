const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ?? (vercelProductionUrl ? `https://${vercelProductionUrl}` : "https://repassage-aida.vercel.app");
