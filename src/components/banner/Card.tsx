import Link from "next/link";
import React, { ReactNode } from "react";
import { HiChartBar } from "react-icons/hi";
import { HiClipboard } from "react-icons/hi";
import { HiDocumentDuplicate } from "react-icons/hi";
import { HiBookmark } from "react-icons/hi";

interface Resources {
  title: string;
  link: string;
}

const icons = {
  Notes: HiBookmark,
  Syllabus: HiClipboard,
  Results: HiChartBar,
  PYQs: HiDocumentDuplicate,
};
const Card = ({ title, link }: Resources) => {
  const IconComponent = icons[title as keyof typeof icons];

  return (
    <Link href={link} className="surface-link group w-full max-w-[420px] rounded-panel">
      <div className="h-36 md:h-48 flex flex-col justify-between items-start w-full gap-2 text-foreground cursor-pointer p-6 md:p-8">
        <div className="icon-box h-14 w-14 rounded-[13px] group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground">
          <IconComponent className="text-[1.6rem]" />
        </div>
        <h4 className="text-2xl md:text-[1.7rem] font-extrabold tracking-[-0.035em] text-foreground" >{title}</h4>
      </div>
    </Link>
  ); 
};

export default Card;
