import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Gatekeeper",
  description: "A secure authentication app built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
