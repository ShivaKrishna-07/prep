"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/chat/app-sidebar";
import UserIcon from "@/components/UserIcon";
import ThemeToggle from "@/components/ThemeToggle";

type LayoutProps = {
  children: React.ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="overflow-x-hidden flex-1 min-w-0">
        <nav className="sticky top-0 z-30 h-16 px-4 md:px-6 flex items-center justify-between border-b border-line bg-card/75 backdrop-blur-xl backdrop-saturate-150">
          <SidebarTrigger size={"icon"} className="h-9 w-9 !rounded-full border border-line bg-card shadow-xs hover:bg-accent" />
          <div className="flex items-center justify-center gap-3">
            <ThemeToggle/>
            <UserIcon />
          </div>
        </nav>
        {children}
      </main>
    </SidebarProvider>
  );
};

export default Layout;
