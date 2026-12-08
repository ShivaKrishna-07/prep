"use client";

// The app's own chrome around a page: the navbar on top, then the footer on wide screens or the bottom tab bar on
// phones. The chatbot draws its own bar, and profile pages go without the navbar.
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/header/Navbar";
import MobileMenuBar from "@/components/mobile/BottomNavigation";
import { useIsMobile } from "@/hooks/useIsMobile";
import { usePathname } from "next/navigation";

export default function AppChrome({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const hideFooter = pathname.startsWith("/chatbot");
  const hideNavbar = pathname.startsWith("/chatbot") || pathname.startsWith("/profile");

  return (
    <>
      {!hideNavbar && <Navbar />}

      {children}

      {isMobile ? <MobileMenuBar /> : !hideFooter && <Footer />}

      {/* Add padding so content doesn't go behind fixed mobile menu */}
      {isMobile && !hideFooter && <div className="h-[100px]" />}
    </>
  );
}
