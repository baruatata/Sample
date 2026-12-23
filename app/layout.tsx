import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sample — Preview",
  description: "Next.js preview of the Sample repository.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sw">
      <body>{children}</body>
    </html>
  );
}
