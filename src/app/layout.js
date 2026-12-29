import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppWidget from "./components/WhatsAppWidget";
import MotionProvider from "./components/MotionProvider";
import ScrollToTop from "./components/ScrollToTop";

export const metadata = {
  metadataBase: new URL("https://pace.co.ke"),
  title: "Pace | WISP Billing & Management",
  description: "Complete billing, user management and monitoring system for Wireless Internet Service Providers.",
  icons: {
    icon: "/pace-wisp-icon.png",
    apple: "/pace-wisp-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-background font-inter text-on-surface">
        <MotionProvider>
          <ScrollToTop />
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <WhatsAppWidget />
        </MotionProvider>
      </body>
    </html>
  );
}