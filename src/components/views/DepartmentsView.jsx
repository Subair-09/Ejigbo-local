import React, { useState } from 'react';
import { 
  Search, 
  ChevronRight, 
  Building2, 
  CircleDollarSign, 
  Sprout, 
  Users, 
  PieChart, 
  HeartPulse, 
  DraftingCompass, 
  Leaf, 
  HardHat, 
  ArrowRight,
  Mail,
  Phone
} from 'lucide-react';
import { departmentsData } from '../../data/ejigboData';

export default function DepartmentsView({ onSelectDepartment }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Icon mapping helper
  const getDepartmentIcon = (iconName) => {
    const iconClass = "w-10 h-10 text-[#102044] group-hover:text-white transition-colors duration-300 stroke-[1.8]";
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

  const filteredDepts = departmentsData.filter(
    (dept) =>
      dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.shortDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.responsibilities.some((r) => r.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="py-12 md:py-16 bg-white animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Breadcrumb & Header */}
        <div className="mb-10 text-left">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#E83225] font-semibold">Council Departments</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102044]">
                Council Departments Directory
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Explore the nine operational departments serving Ejigbo LCDA residents.
              </p>
            </div>

            {/* Department Search Filter */}
            <div className="w-full md:w-72 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter departments..."
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E83225]"
              />
            </div>
          </div>
        </div>

        {/* 9 Departments Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepts.map((dept) => (
            <div
              key={dept.id}
              onClick={() => onSelectDepartment(dept)}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1 hover:border-red-200"
            >
              <div>
                {/* Header Icon Banner */}
                <div className="h-32 w-full bg-[#F4F6FA] group-hover:bg-[#102044] transition-colors duration-300 flex items-center justify-between px-6 relative border-b border-gray-100">
                  <div className="w-16 h-16 rounded-2xl bg-white group-hover:bg-white/10 flex items-center justify-center shadow-xs transition-colors duration-300">
                    {getDepartmentIcon(dept.iconName)}
                  </div>
                  <span className="bg-[#102044] group-hover:bg-[#E83225] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider transition-colors duration-300">
                    Official Dept
                  </span>
                </div>

                <div className="p-6 text-left">
                  <h3 className="font-bold text-lg text-[#102044] group-hover:text-[#E83225] transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                    {dept.shortDesc}
                  </p>

                  <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500 space-y-1">
                    <div className="font-bold text-[#102044]">{dept.head}</div>
                    <div className="text-[11px] text-gray-500">{dept.title}</div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-[#F4F6FA] border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#E83225] group-hover:bg-red-50/50 transition-colors">
                <span>View Full Mandate & Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
