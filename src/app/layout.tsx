import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChineseName - Discover Your Chinese Name",
  description: "Discover Your Chinese Name | Calligraphy & Five Elements",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Zhi+Mang+Xing&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}