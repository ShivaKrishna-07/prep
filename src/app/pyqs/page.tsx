import CollegeCard from '@/components/CollegeCard';
import Header from '@/components/files/Header';
import { colleges } from '@/data/branch';
import { icons } from 'lucide-react';

const page = () => {
  return (
    <div className="min-h-screen px-5 py-8 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Header heading={"Select your College"} />
        <div className="stagger flex flex-col gap-3">
          {colleges.map((college) => {
            const IconComponent = icons[college.icon as keyof typeof icons];
            return (
              <CollegeCard
                key={college.link}
                IconComponent={IconComponent}
                description={college.description}
                link={college.link}
                title={college.title}
              />
            );
          })}
        </div>
      </div>
    </div>
  )
}

export default page