"use client";
import React, { Suspense } from "react";
import { NextPage } from "next";
import Link from "next/link";
import { NavLink } from "./NavLink";
import ThemeToggle from "@/components/ThemeToggle";
import UserIcon from "../UserIcon";

interface NavLink {
  name: string;
  path: string;
  external?: boolean;
}

const Navbar: NextPage = () => {
  const navLinks: NavLink[] = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Chatbot",
      path: "/chatbot",
    },
    {
      name: "Analyze",
      path: "/analyze",
    },
    {
      name: "GitHub",
      path: "https://github.com/ShivaKrishna-07/prep",
      external: true,
    },
  ];

  return (
    <Suspense>
      <nav className="top-0 h-16 flex items-center z-40 sticky border-b border-line mx-auto bg-card/75 backdrop-blur-xl backdrop-saturate-150">
        <div className="flex justify-between items-center px-5 md:px-8 w-full max-w-6xl mx-auto">
          {/* Logo: the black P mark and the wordmark */}
          <div id="logo-ph">
            <Link
              href="/"
              className="group inline-flex h-10 items-center gap-2.5 text-foreground rounded-box font-extrabold text-[1.6rem] tracking-[-0.045em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-primary text-primary-foreground text-[1.2rem] font-extrabold leading-none tracking-[-0.04em] shadow-xs transition-transform duration-300 ease-spring group-hover:scale-105 group-active:scale-95"
              >
                P
              </span>
              Prep
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex justify-between items-center gap-3 md:gap-4">
            <div className="hidden md:flex items-center gap-5">
              <ul className="flex items-center gap-1 text-[0.95rem]">
                {navLinks.map((navLink) => (
                  <li key={navLink.path}>
                    {navLink.external ? (
                      <NavLink
                        href={navLink.path}
                        aria-label="desktop navbar link"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={(active) =>
                          active
                            ? "inline-block py-2 px-3.5 text-center rounded-full font-semibold text-foreground bg-sunken transition-colors duration-200"
                            : "inline-block py-2 px-3.5 text-center rounded-full font-medium text-muted transition-colors duration-200 hover:text-foreground hover:bg-accent"
                        }
                      >
                        {navLink.name}
                      </NavLink>
                    ) : (
                      <NavLink
                        href={navLink.path}
                        className={(active) =>
                          active
                            ? "inline-block py-2 px-3.5 text-center rounded-full font-bold text-foreground bg-sunken transition-colors duration-200"
                            : "inline-block py-2 px-3.5 text-center rounded-full font-medium text-muted transition-colors duration-200 hover:text-foreground hover:bg-accent"
                        }
                      >
                        {navLink.name}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>

              {/* Theme Toggle Button */}
            </div>
            <ThemeToggle />
            <div>
              <UserIcon />
            </div>
          </div>
        </div>
      </nav>
    </Suspense>
  );
};

export default Navbar;
