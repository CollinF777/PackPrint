import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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
          <main className="container-page flex-1 py-10">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}