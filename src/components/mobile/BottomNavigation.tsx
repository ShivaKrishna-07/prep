"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

import { RiRobot2Fill } from "react-icons/ri";
import { BiSolidAnalyse } from "react-icons/bi";
import { FaUserAlt } from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";

interface MenuItem {
  label: string;
  href: string;
  icon: React.ReactElement;
}

const menuItems: MenuItem[] = [
  { label: "Home", href: "/", icon: <FaHouse size={24} /> },
  { label: "Chatbot", href: "/chatbot", icon: <RiRobot2Fill size={24} /> },
  { label: "Analyze", href: "/analyze", icon: <BiSolidAnalyse size={24} /> },
  { label: "Profile", href: "/profile", icon: <FaUserAlt size={22} /> },
];

export default function MobileMenuBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 w-full bg-card/80 backdrop-blur-xl backdrop-saturate-150 text-foreground flex justify-around border-t border-line items-center z-50 pt-2.5 pb-[max(0.25rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(20,20,20,0.05)]">
      {menuItems.map(({ label, href, icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link key={href} href={href} className="group flex flex-col items-center gap-1 w-[64px] transition-transform duration-200 ease-spring active:scale-90">
            {React.cloneElement(icon, {
              className: `transition-colors duration-200 ${isActive ? "text-foreground" : "text-faint group-hover:text-muted"}`,
            })}
            <span
              className={`text-[11px] font-semibold tracking-[-0.01em] transition-all duration-300 ease-glide ${
                isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
              }`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
