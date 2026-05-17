import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechRod - Professional Mobile Unlocking Services",
  description: "Mobile unlocking, IMEI services, and GSM solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
