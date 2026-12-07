import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

interface CollegeProps{
  IconComponent: any;
  title: string;
  description: string;
  link: string;
}

const CollegeCard = ({IconComponent, title, description, link}:CollegeProps) => {
  return (
    <Link href={link} className="surface-link group">
      <div className="px-5 py-4 md:px-6 md:py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="icon-box h-12 w-12 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground">
              <IconComponent className={`w-6 h-6`} strokeWidth={1.9} />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-bold tracking-snug text-foreground">
                {title}
              </h3>
              <p className="text-muted text-sm mt-0.5">{description}</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-faint transform group-hover:text-foreground group-hover:translate-x-1 transition-all duration-300 ease-glide" />
        </div>
      </div>
    </Link>
  )
}

export default CollegeCard
