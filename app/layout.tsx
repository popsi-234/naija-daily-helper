import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "Naija Daily Helper | Everyday Tools for Nigerians",
    template: "%s | Naija Daily Helper",
  },
  description:
    "Access critical data, utilities, and daily essentials designed specifically for the Nigerian lifestyle. From fuel prices to AI help, we've got you covered.",
  keywords: [
    "Nigeria",
    "tools",
    "exchange rate",
    "fuel price",
    "JAMB",
    "WAEC",
    "electricity calculator",
    "AI assistant",
  ],
  authors: [{ name: "Naija Daily Helper" }],
  openGraph: {
    title: "Naija Daily Helper",
    description: "Everyday Tools for Nigerians",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-on-surface font-inter antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1d2021",
              color: "#e1e3e4",
              border: "1px solid rgba(255,255,255,0.1)",
            },
          }}
        />
      </body>
    </html>
  );
}
