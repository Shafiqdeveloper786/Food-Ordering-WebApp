import type { Metadata } from "next";
import Notifications from "@/components/Notifications";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Massimo — Food Delivery",
  description: "Order fresh, delicious food delivered to your door. Pizzas, burgers, pastas and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased font-sans"
      style={{
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
      }}
    >
      <body className="min-h-full flex flex-col">
        <Notifications/>
        <Navbar/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
