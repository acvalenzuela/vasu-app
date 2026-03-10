import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VASU App",
  description:
    "Early childhood education (VASU) app for daycare workers and parents/guardians.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
