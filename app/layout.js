
import Navbar from "../components/Navbar"
import Footer from "@/components/Footer";

// google Font Roboto
import { Roboto } from "next/font/google";

// Theme Provider
import ProviderTheme from "../components/ProviderTheme";
import "./globals.css";

// Toast Alert
import  { Toaster } from "react-hot-toast";

// Font
const roboto = Roboto({
  subsets:['latin'],
  variable:'--font-roboto',
  weight: ['300', '400', '500', '700', '800', '900'],
  display:'swap'
})

// Meta Data
export const metadata = {
  title: "Next.js E-Commerce",
  description: "Online Store With Next js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${roboto.variable} antialiased min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950`}
      >
        <ProviderTheme>
          <Navbar />
          <main className="pt-[70px] flex-1  container mx-auto px-4">
            {children}
            <Toaster position="top-right" reverseOrder={false} />
          </main>
          <Footer />
        </ProviderTheme>
      </body>
    </html>
  );
}
