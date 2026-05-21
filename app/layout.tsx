import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Getdeployed — AI teammates that ship",
  description: "Linear, but with AI agents as first-class teammates.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
