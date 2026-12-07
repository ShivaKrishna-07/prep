import { ChevronRight, NotepadTextIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

interface Year {
  year: string;
  link: string;
  IconComponent: any;
  title: string;
}

const YearCard = ({ year, link, IconComponent, title }: Year) => {
  return (
    <Link href={link} className="surface-link group">
      <div className="px-5 py-4 md:px-6 md:py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="icon-box h-12 w-12 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground">
              <IconComponent className={`w-6 h-6`} strokeWidth={1.9} />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold tracking-snug text-foreground">
                {title}
              </h3>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-faint group-hover:text-foreground transform group-hover:translate-x-1 transition-all duration-300 ease-glide" />
        </div>
      </div>
    </Link>
  );
};

export default YearCard;
