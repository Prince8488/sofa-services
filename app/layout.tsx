import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Urban Sofa Care | Sofa Repair & Cleaning",
  description:
    "Professional sofa repair, upholstery and sofa cleaning services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a
          href="https://wa.me/919999999999?text=Hi%20I%20want%20sofa%20repair%20quote"
          className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full"
        >
          WhatsApp
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
