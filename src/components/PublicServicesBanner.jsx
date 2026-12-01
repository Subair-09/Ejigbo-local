import React from 'react';
import { Headphones, FileText, UserCheck, PhoneCall, ArrowRight } from 'lucide-react';

export default function PublicServicesBanner({
  onSubmitComplaint,
  onRequestAssistance,
  onContactDepartments
}) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Dark Navy Rounded Container */}
        <div className="bg-[#091A3C] rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl border border-[#162a55]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left: Support Icon & Heading */}
            <div className="flex items-center gap-4 text-left w-full lg:w-auto">
              <div className="w-14 h-14 rounded-2xl bg-[#102044] border border-blue-900/40 flex items-center justify-center flex-shrink-0 text-white shadow-inner">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Public Services
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm mt-0.5">
                  Access our services quickly and easily.
                </p>
              </div>
            </div>

            {/* Middle: 3 Functional Service Shortcuts with dividers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full lg:w-auto py-2 sm:py-0 border-y sm:border-y-0 sm:border-x border-blue-900/60 sm:px-6">
              {/* Shortcut 1: Submit a Complaint */}
              <button
                onClick={onSubmitComplaint}
                className="group flex items-center sm:flex-col sm:items-center text-left sm:text-center gap-3 sm:gap-2 p-2 rounded-lg hover:bg-white/5 transition"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#E83225] transition-colors">
                  <FileText className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-200 group-hover:text-white">
                  Submit a Complaint
                </span>
              </button>

              {/* Shortcut 2: Request Assistance */}
              <button
                onClick={onRequestAssistance}
                className="group flex items-center sm:flex-col sm:items-center text-left sm:text-center gap-3 sm:gap-2 p-2 rounded-lg hover:bg-white/5 transition"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#E83225] transition-colors">
                  <UserCheck className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-200 group-hover:text-white">
                  Request Assistance
                </span>
              </button>

              {/* Shortcut 3: Contact Departments */}
              <button
                onClick={onContactDepartments}
                className="group flex items-center sm:flex-col sm:items-center text-left sm:text-center gap-3 sm:gap-2 p-2 rounded-lg hover:bg-white/5 transition"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#E83225] transition-colors">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-200 group-hover:text-white">
                  Contact Departments
                </span>
              </button>
            </div>

            {/* Right: Red "Get Started →" Button */}
            <div className="w-full lg:w-auto flex justify-center lg:justify-end">
              <button
                onClick={onSubmitComplaint}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-sm px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-red-900/30 group"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
