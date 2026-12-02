import React from 'react';
import DepartmentIcon from './DepartmentIcon';

export default function DepartmentServices({ servicesSubtitle, services }) {
  const isFiveCols = services.length === 5;

  return (
    <section className="py-10 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="w-8 h-1 bg-[#E83225] rounded-full mx-auto mb-2.5" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] tracking-tight">
            Our Services
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-500 font-normal">
            {servicesSubtitle}
          </p>
        </div>

        {/* Horizontal Service Cards (4 or 5 across on desktop matching references) */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            isFiveCols ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
          } gap-4`}
        >
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-gray-200/80 hover:border-[#102044]/30 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-200 flex items-center gap-3.5 text-left group"
            >
              {/* Navy Circular Icon */}
              <div className="w-11 h-11 rounded-full bg-[#102044] group-hover:bg-[#E83225] text-white flex items-center justify-center flex-shrink-0 transition-colors duration-200 shadow-xs">
                <DepartmentIcon name={service.iconName} className="w-5 h-5 text-white" />
              </div>

              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold text-[#102044] leading-snug">
                  {service.title}
                </h3>
                {service.description && (
                  <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-2 leading-snug">
                    {service.description}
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
