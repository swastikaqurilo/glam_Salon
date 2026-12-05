
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://theglamsalon.co"),

  title: "The Glam Salon | Beauty, Tailored to You",

  description:
    "Expert care. Personalised experiences. Discover hair, skin, beauty, nails, and wellness services at The Glam Salon.",

  openGraph: {
    title: "The Glam Salon | Beauty, Tailored to You",
    description:
      "Expert care. Personalised experiences. Discover hair, skin, beauty, nails, and wellness services at The Glam Salon.",
    siteName: "The Glam Salon",
    images: [
      {
        url: "/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "The Glam Salon - Beauty, Tailored to You",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "The Glam Salon | Beauty, Tailored to You",
    description:
      "Expert care. Personalised experiences. Discover hair, skin, beauty, nails, and wellness services at The Glam Salon.",
    images: ["/images/logo.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
