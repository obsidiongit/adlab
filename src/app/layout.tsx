import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ad Lab — 1-on-1 Meta Ads Coaching with Brad Brown",
  description:
    "Private Meta ads coaching for entrepreneurs and marketers who want real, hands-on training. Live in your ad account, tailored to your business.",
  openGraph: {
    title: "Ad Lab — 1-on-1 Meta Ads Coaching",
    description:
      "Private coaching for people who want to actually learn how to run Meta ads. Sessions with Brad Brown.",
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // To experiment with palettes, change data-palette to "ivory" or "navy"
    <html lang="en" data-palette="obsidian">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
