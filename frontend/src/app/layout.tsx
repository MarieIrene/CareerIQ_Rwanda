import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AppProvider } from "@/components/providers/app-provider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "CareerIQ Rwanda — AI-Powered Career & Labour Market Intelligence",
    template: "%s · CareerIQ Rwanda",
  },
  description:
    "CareerIQ Rwanda analyses career opportunities, labour market trends, economic indicators and emerging business opportunities to support smarter career and business decisions in Rwanda.",
  applicationName: "CareerIQ Rwanda",
};

export const viewport: Viewport = {
  themeColor: "#164E63",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full">
        <a href="#main" className="sr-only z-[200] rounded-lg bg-primary px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to main content
        </a>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
