import React from 'react';
import { User } from 'lucide-react';

export default function DepartmentStaff({ teamIntro, staff }) {
  return (
    <section className="py-10 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="w-8 h-1 bg-[#E83225] rounded-full mx-auto mb-2.5" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] tracking-tight">
            Meet Our Team
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-500 font-normal">
            {teamIntro}
          </p>
        </div>

        {/* 4-Column Staff Grid on Large Desktop, 2 Columns on Tablet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {staff.map((member) => (
            <div
              key={member.id}
              className="bg-white border border-gray-150 rounded-xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-200 flex flex-col text-center"
            >
              {/* Staff Photograph or Neutral Placeholder Frame */}
              <div className="h-52 w-full bg-[#F4F6FA] overflow-hidden relative flex items-center justify-center">
                {!member.isPlaceholder && member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-b from-[#EDF1F8] to-[#E3E9F4] flex flex-col items-center justify-center px-4">
                    <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-blue-100 flex items-center justify-center mb-2.5">
                      <User className="w-10 h-10 text-[#102044]/60" />
                    </div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/90 text-[#102044] text-[10px] font-semibold border border-blue-100">
                      Placeholder Profile
                    </span>
                  </div>
                )}
              </div>

              {/* Staff Name, Position & Unit */}
              <div className="p-4 flex-1 flex flex-col justify-center">
                <h3 className="text-sm font-extrabold text-[#102044] leading-snug">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-gray-600 mt-1">
                  {member.role}
                </p>
                {member.unit && (
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    {member.unit}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
