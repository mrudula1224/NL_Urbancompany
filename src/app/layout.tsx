import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Return Lab — Urban Company Consumer Growth",
  description: "An evidence-led discovery workspace for understanding home-service repeat behavior.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Browser extensions may add attributes to <body> before React hydrates.
  // Suppress that extension-only mismatch while keeping app markup checked.
  return <html lang="en"><body suppressHydrationWarning>{children}</body></html>;
}
