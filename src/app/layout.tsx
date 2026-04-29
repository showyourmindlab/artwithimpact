import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Art With Impact",
  description: "Sogang Art With Impact Initiative"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
