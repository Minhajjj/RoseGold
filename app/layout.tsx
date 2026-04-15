import "./globals.css";
import { fontHeading, fontBody, fontScript } from "@/lib/fonts";
import SideRail from "@/components/layout/SideRail";
import MobileSheet from "@/components/layout/MobileSheet";
import TopStrip from "@/components/layout/TopStrip";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";

export const metadata = {
  title: "Rose Gold Studio",
  description: "Where Beauty Becomes Unforgettable. The premium destination for bridal and salon services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontHeading.variable} ${fontBody.variable} ${fontScript.variable}`} suppressHydrationWarning>
      <body className="antialiased bg-[var(--color-cream)] text-[var(--color-mocha)]" suppressHydrationWarning>
        <TopStrip />
        <MobileSheet />
        <div className="flex">
          <SideRail />
          <div className="flex-1 w-full md:pl-[60px] min-h-screen flex flex-col relative">
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
        </div>
        <WhatsAppFab />
      </body>
    </html>
  );
}
