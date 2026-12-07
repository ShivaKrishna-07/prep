"use client";

import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoaderProps {
  className?: string; // Optional className prop
}

// The spinner fills its box, so the className a caller passes (w-4 h-4, text-background) sizes and colours it
const Loader: React.FC<LoaderProps> = ({ className }) => {
  return (
    <div className={cn("flex justify-center items-center w-10 h-10 text-muted", className)}>
      <LoaderCircle className="animate-spin w-full h-full" strokeWidth={2.2} />
    </div>
  );
};

export default Loader;
