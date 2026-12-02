import React from 'react';
import { Target } from 'lucide-react';

export default function DepartmentOverview({ aboutParagraphs, mandate }) {
  return (
    <div className="text-left flex flex-col justify-between h-full">
      <div>
        {/* Small red decorative accent line */}
        <div className="w-10 h-1 bg-[#E83225] rounded-full mb-3" />

        <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#102044] mb-3.5 leading-snug">
          About the Department
        </h2>

        <div className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal mb-5">
          {aboutParagraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>
      </div>

      {/* Light Blue Mandate Card matching reference screenshots */}
      <div className="bg-[#F4F6FA] border border-blue-100/70 rounded-xl p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
        <div className="w-10 h-10 rounded-full bg-white border border-gray-100 shadow-xs flex items-center justify-center flex-shrink-0 text-[#102044]">
          <Target className="w-5 h-5 text-[#102044]" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-[#102044] mb-0.5">
            Our Mandate
          </h3>
          <p className="text-xs text-gray-600 leading-relaxed font-normal">
            {mandate}
          </p>
        </div>
      </div>
    </div>
  );
}
