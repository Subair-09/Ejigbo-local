import React from 'react';
import { UserCheck, User } from 'lucide-react';

export default function DepartmentProfile({ hod }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 flex flex-col h-full">
      {/* Head of Department Portrait */}
      <div className="relative w-full h-[280px] sm:h-[310px] bg-[#F4F6FA] overflow-hidden">
        {hod.image ? (
          <img
            src={hod.image}
            alt={hod.name}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-slate-100 p-6">
            <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center mb-2">
              <User className="w-10 h-10 text-[#102044]/50" />
            </div>
            <span className="text-[11px] font-medium text-gray-500">Official Portrait Pending</span>
          </div>
        )}

        {/* Verification Badge */}
        {hod.isVerified && (
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-xs border border-gray-100 text-[10px] font-semibold text-[#102044] flex items-center gap-1">
            <UserCheck className="w-3 h-3 text-emerald-600" />
            <span>Verified Director</span>
          </div>
        )}
      </div>

      {/* Dark Navy Bottom Label matching reference screenshots */}
      <div className="bg-[#0B1B3E] text-white px-5 py-4 text-center flex-1 flex flex-col justify-center">
        <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
          {hod.name}
        </h3>
        <p className="text-xs text-gray-300 font-medium mt-0.5">
          {hod.title}
        </p>
      </div>
    </div>
  );
}
