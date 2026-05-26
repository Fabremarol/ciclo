import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Pigo Pérez | Ciclismo en Costa Rica",
    template: "%s | Pigo Pérez",
  },
  description:
    "Tu tienda de ciclismo en Costa Rica. Bicicletas, repuestos, accesorios, ropa y servicio técnico profesional. Envío a todo el país.",
  keywords: [
    "ciclismo",
    "bicicletas",
    "Costa Rica",
    "repuestos",
    "accesorios",
    "Pigo Pérez",
    "tienda ciclismo",
  ],
  openGraph: {
    title: "Pigo Pérez | Ciclismo en Costa Rica",
    description:
      "Tu tienda de ciclismo en Costa Rica. Bicicletas, repuestos, accesorios y servicio técnico profesional.",
    locale: "es_CR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: "12px",
                background: "var(--surface)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
