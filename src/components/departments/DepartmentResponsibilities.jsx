import React from 'react';
import { Check } from 'lucide-react';

export default function DepartmentResponsibilities({ responsibilities }) {
  return (
    <div className="bg-[#F4F6FA] rounded-2xl p-5 sm:p-6 border border-blue-100/70 shadow-2xs text-left h-full">
      <h2 className="text-lg sm:text-xl font-extrabold text-[#102044] mb-5">
        Key Responsibilities
      </h2>

      <ul className="space-y-3.5">
        {responsibilities.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="w-5 h-5 rounded-full bg-[#102044] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
              <Check className="w-3 h-3 stroke-[2.5]" />
            </span>
            <span className="text-xs sm:text-sm text-gray-700 font-medium leading-snug">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
