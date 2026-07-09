import type { Metadata } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kirameki — The Japanese countryside, still shining",
  description:
    "Immersive cultural travel in Kitahiroshima, Hiroshima. Multi-day programs, historic farmhouse stays, and hands-on tradition that helps keep rural Japan alive.",
  openGraph: {
    title: "Kirameki — The Japanese countryside, still shining",
    description:
      "Immersive cultural travel in Kitahiroshima, Hiroshima. Multi-day programs, historic farmhouse stays, and hands-on tradition.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${newsreader.variable} ${schibsted.variable}`}>
      <body className="font-sans antialiased">
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
