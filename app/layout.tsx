
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sri Sankara Silpa Sala | Stone Sculptures & Temple Architecture",
  description:
    "Traditional stone sculptures, granite idols and South Indian temple architecture. Visit Sri Sankara Silpa Sala in Hoskote, near Bengaluru.",
  keywords: [
    "Sri Sankara Silpa Sala",
    "Stone sculptures",
    "Temple architecture",
    "Granite idols",
    "Stone carving",
    "Hoskote",
    "Bengaluru",
    "Sthapathi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
