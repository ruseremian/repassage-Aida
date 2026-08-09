import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Repassage Aïda",
    short_name: "Repassage Aïda",
    description: "Service de repassage à domicile à Ittenheim et ses environs.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f0e6",
    theme_color: "#4a5e51",
    lang: "fr",
  };
}
