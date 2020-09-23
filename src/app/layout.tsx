import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopFront - Your Premium Online Store",
  description:
    "Discover a curated selection of electronics, clothing, and accessories at unbeatable prices. Fast shipping and easy returns.",
  keywords: ["e-commerce", "online store", "shopping", "electronics", "fashion"],
  openGraph: {
    title: "ShopFront - Your Premium Online Store",
    description:
      "Discover a curated selection of electronics, clothing, and accessories.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
