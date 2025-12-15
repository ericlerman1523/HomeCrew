import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HomeCrew",
  description: "Chores that actually happen."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
