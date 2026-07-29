import { MetadataRoute } from "next";
import { AUTHOR_NAME, JOB_TITLE, SITE_DESCRIPTION } from "@/lib/seo-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${AUTHOR_NAME} — ${JOB_TITLE}`,
    short_name: AUTHOR_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#171717",
    icons: [
      {
        src: "/profile.png",
        sizes: "1900x1899",
        type: "image/png",
      },
    ],
  };
}
