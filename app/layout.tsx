import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/syne/700.css";
import "./globals.css";
import Providers from "@/components/core/Providers";

export const metadata: Metadata = {
  title: "Hossein Shahverdi, AI researcher and software engineer",
  description:
    "Hossein Shahverdi builds AI for sensor signals and medical images and tests when its answers can be trusted. Publications, software and contact.",
  openGraph: {
    title: "Hossein Shahverdi",
    description: "AI for sensor signals and medical images, and tests of when its answers can be trusted.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b1e",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
