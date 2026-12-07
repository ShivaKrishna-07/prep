import Header from "@/components/files/Header";
import YearCard from "@/components/YearCard";
import { years } from "@/data/branch";
import { icons } from "lucide-react";

const Notes = () => {
  return (
    <div className="min-h-screen px-5 py-8 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Header heading="Select your Academic Year" />
        <div className="stagger flex flex-col gap-3">
          {years.map((year) => {
            const IconComponent = icons[year.icon as keyof typeof icons];
            return (
              <YearCard
                key={year.year}
                IconComponent={IconComponent}
                year={year.year}
                link={year.link}
                title={year.title}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Notes;
