import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Senior Events — Cambridge & Greater Boston",
  description:
    "Accessible event listings for older adults in Cambridge and Greater Boston.",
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
