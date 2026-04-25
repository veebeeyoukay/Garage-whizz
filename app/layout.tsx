import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Garage Genius — Your garage, finally intelligent.",
  description:
    "An AI-native co-pilot for people who work on their own cars. Ask anything. Get answers from your manual, the forums, and the people who've been there.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="font-sans bg-bg text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
