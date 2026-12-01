import React from 'react';
import { 
  Building2, 
  CircleDollarSign, 
  Sprout, 
  Users, 
  PieChart, 
  HeartPulse, 
  DraftingCompass, 
  Leaf, 
  HardHat, 
  ArrowRight 
} from 'lucide-react';
import { departmentsData } from '../data/ejigboData';

export default function DepartmentsSection({ onSelectDepartment }) {
  // Helper to render the matching official Lucide icon
  const getDepartmentIcon = (iconName) => {
    const iconClass = "w-8 h-8 sm:w-9 sm:h-9 text-[#102044] group-hover:text-white transition-colors duration-300 stroke-[1.8]";
    switch (iconName) {
      case 'Building2':
        return <Building2 className={iconClass} />;
      case 'CircleDollarSign':
        return <CircleDollarSign className={iconClass} />;
      case 'Sprout':
        return <Sprout className={iconClass} />;
      case 'Users':
        return <Users className={iconClass} />;
      case 'PieChart':
        return <PieChart className={iconClass} />;
      case 'HeartPulse':
        return <HeartPulse className={iconClass} />;
      case 'DraftingCompass':
        return <DraftingCompass className={iconClass} />;
      case 'Leaf':
        return <Leaf className={iconClass} />;
      case 'HardHat':
        return <HardHat className={iconClass} />;
      default:
        return <Building2 className={iconClass} />;
    }
  };

  return (
    <section id="departments-section" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="w-10 h-1 bg-[#E83225] rounded-full mx-auto mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] tracking-tight">
            Explore Our Departments
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-500 font-normal">
            Discover our key departments and their services.
          </p>
        </div>

        {/* 3-Column Desktop Grid for 9 Departments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {departmentsData.map((dept) => (
            <div
              key={dept.id}
              onClick={() => onSelectDepartment(dept)}
              className="group bg-white border border-gray-150 hover:border-[#E83225]/40 rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(16,32,68,0.08)] transition-all duration-300 flex items-start gap-4 sm:gap-4.5 cursor-pointer hover:-translate-y-1"
            >
              {/* Department Icon Container */}
              <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-[#F4F6FA] group-hover:bg-[#102044] flex items-center justify-center flex-shrink-0 transition-all duration-300 border border-gray-100 group-hover:border-[#102044] shadow-2xs group-hover:shadow-md">
                {getDepartmentIcon(dept.iconName)}
              </div>

              {/* Department Name & Short Description */}
              <div className="flex-1 min-w-0 pt-0.5 text-left">
                <h3 className="font-bold text-[#102044] text-base group-hover:text-[#E83225] transition-colors leading-snug">
                  {dept.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed font-normal">
                  {dept.shortDesc}
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E83225] group-hover:text-[#c92419] transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
