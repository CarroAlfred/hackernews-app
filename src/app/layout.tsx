import type { Metadata } from "next";
import { Nova_Flat } from "next/font/google";
import "@/styles/globals.scss";

const novaFlat = Nova_Flat({
  weight: "400",
});
export const metadata: Metadata = {
  title: "Hacker News",
  description: "Quick Scheme for hacker news articles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${novaFlat.className}`}>{children}</body>
    </html>
  );
}
