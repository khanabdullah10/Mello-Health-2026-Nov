import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mello Health — Diagnostics, Home Sample Collection & Doctor Care",
    short_name: "Mello Health",
    description:
      "NABL-certified home blood sample collection, preventive health panels, imaging diagnostics, and doctor video consultations across Mumbai, Navi Mumbai, and Thane.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#044340",
    icons: [
      {
        src: "/images/mello-health-mark.png",
        sizes: "205x240",
        type: "image/png",
      },
    ],
  };
}
