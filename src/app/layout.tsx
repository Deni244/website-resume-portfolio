import Header from "@/components/layout/header/header";
import BottomNavigation from "@/components/ui/BottomNavigation";
import Footer from "@/components/layout/footer";
import { ModalProvider } from "@/context/modalContext";
import "./globals.scss";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ModalProvider>
          <Header />
        <main>
          {children}
        </main>
        <Footer />
        <BottomNavigation />
        </ModalProvider>
      </body>
    </html>
  );
}
