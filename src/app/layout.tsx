import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ARCO | Construction & Restoration",
  description: "High-end renovation and restoration services in Belgium.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* suppressHydrationWarning: Eklenti kaynaklı hataları susturur */}
      <body className="antialiased" suppressHydrationWarning>
        <Navbar />
        {/* min-h-screen: Sayfa kısa olsa bile Footer'ın en altta kalmasını sağlar */}
        <main className="pt-20 min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}