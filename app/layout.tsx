import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "System Design Advisor",
  description: "AI-powered architecture diagram generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-neutral-950 text-neutral-100">
        {children}
      </body>
    </html>
  );
}
