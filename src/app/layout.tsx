import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CompareProvider } from "@/context/CompareContext";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Campus Compass",
  description:
    "Explore, compare and discover the best colleges with rankings, fees, placements and detailed insights.",
  keywords: [
    "Campus Compass",
    "College Finder",
    "College Comparison",
    "University Search",
    "Placements",
    "College Rankings",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-black text-white antialiased`}
      >
        <AuthProvider>
          <CompareProvider>
            {/* Navigation */}
            <Navbar />

            {/* Main Content */}
            <main className="min-h-screen">
              {children}
            </main>

            {/* Footer */}
            <Footer />
          </CompareProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
