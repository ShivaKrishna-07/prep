// components/ThemeToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react"; // Optional, or use any icons

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="btn-icon"
    >
      {theme === "dark" ? (
        <Sun className="w-[18px] h-[18px] text-foreground" strokeWidth={1.9} />
      ) : (
        <Moon className="w-[18px] h-[18px] text-foreground" strokeWidth={1.9} />
      )}
    </button>
  );
}
