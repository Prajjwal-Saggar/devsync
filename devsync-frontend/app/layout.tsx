import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Providers } from "@/components/Providers";
import "./globals.css";

const neue = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-neue",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "DevSync",
  description: "Sync your team. Ship faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${neue.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-dm antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#16161f",
                color: "#F6F7FF",
                border: "1px solid #1e1e2e",
                borderRadius: "12px",
                fontFamily: "DM Sans",
              },
              success: {
                iconTheme: { primary: "#1D9E75", secondary: "#16161f" },
              },
              error: { iconTheme: { primary: "#e53e3e", secondary: "#16161f" } },
            }}
          />
          {children}
        </Providers>
      </body>
    </html>
  );
}
