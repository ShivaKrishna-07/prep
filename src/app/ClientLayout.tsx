"use client";

import AppChrome from "@/components/AppChrome";
import { usePathname } from "next/navigation";

// Pages that draw their own chrome: "/" (the landing for visitors; for a signed-in student it wraps the home in
// AppChrome itself, see app/page.tsx) and /demo. Every other page gets the app's navbar, footer and tab bar.
const OWN_CHROME = ["/", "/demo"];

type ClientLayoutProps = {
  children: React.ReactNode;
};

const ClientLayout = ({ children }: ClientLayoutProps) => {
  const pathname = usePathname();
  // trailingSlash is on, so "/demo/" is "/demo"
  const path = pathname.replace(/\/+$/, "") || "/";

  return <div>{OWN_CHROME.includes(path) ? children : <AppChrome>{children}</AppChrome>}</div>;
};

export default ClientLayout;
