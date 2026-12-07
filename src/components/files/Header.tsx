"use client";
import React from "react";
import { Library } from "lucide-react";
import { IoIosArrowBack } from "react-icons/io";
import { useRouter } from "next/navigation";

interface HeaderProps {
  total?: number;
  heading: string;
  tag?: string;
}

const Header: React.FC<HeaderProps> = ({ total, heading, tag }) => {
  const router = useRouter();

  return (
    <div className="mb-7 pb-6 border-b border-line animate-rise">
      <div
        onClick={() => router.back()}
        className="group mb-7 w-fit cursor-pointer flex items-center gap-2.5 text-sm font-semibold text-muted transition-colors duration-200 hover:text-foreground"
      >
        <button className="btn-icon group-hover:-translate-x-0.5">
          <IoIosArrowBack className="w-[18px] h-[18px]" />
        </button>
        <p className="">Back</p>
      </div>
      <div className="flex items-center gap-3.5 mb-2.5">
        <div className="icon-box h-12 w-12 shadow-xs">
          <Library className="w-6 h-6" strokeWidth={1.9} />
        </div>
        <h1 className="page-title">
          {heading}
        </h1>
      </div>
      <div className="flex justify-between items-center gap-3">
        <p className="text-muted text-sm md:text-base">
          Access and download your important documents
        </p>
        {tag && (
          <span className="badge-soft shrink-0 text-muted text-[11px] md:text-xs px-3">
            {total} {total === 1 ? tag : tag}
          </span>
        )}
      </div>
    </div>
  );
};

export default Header;
