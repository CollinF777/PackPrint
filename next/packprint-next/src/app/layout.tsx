import type { Metadata } from "next";
import "./globals.css";
import "./legacy.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "PackPrint - Printing & packaging for business",
  description: "Compare trusted print and packaging suppliers and manage repeat orders in one place.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans">
        <Providers>
          <Header />
          <PageShell>{children}</PageShell>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}