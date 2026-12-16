import type { Metadata } from "next";
import { profile } from "./profile";

export const origin = "https://denyschavez.github.io";

// Pages serves the exported file alongside a directory of Next.js route data.
export function projectPath(
  slug: string,
  exported = process.env.NODE_ENV === "production",
) {
  return `/projects/${slug}${exported ? ".html" : ""}`;
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = origin + path;
  const image = {
    url: origin + "/portfolio-preview.png",
    width: 1200,
    height: 630,
    alt: `${profile.name} — Cloud Computing, AWS Infrastructure, Infrastructure Security and SAP BTP`,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: profile.name,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
