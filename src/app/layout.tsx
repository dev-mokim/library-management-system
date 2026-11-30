import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "aos/dist/aos.css";
import "./globals.css";
import { AppProviders } from "@/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LibraryHub | Dinajpur Govt Polytechnic Institute LMS",
  description:
    "Your library, organised and online. Browse books, submit borrow requests, and track due dates seamlessly.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-base text-ink">
        <AppProviders>
          <Navbar />
          <main className="flex-1 overflow-x-clip pb-16 md:pb-0">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
