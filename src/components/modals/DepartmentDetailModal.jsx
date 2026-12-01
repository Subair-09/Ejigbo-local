import React from 'react';
import { 
  X, 
  Mail, 
  Phone, 
  CheckCircle, 
  ArrowRight, 
  Building2, 
  CircleDollarSign, 
  Sprout, 
  Users, 
  PieChart, 
  HeartPulse, 
  DraftingCompass, 
  Leaf, 
  HardHat 
} from 'lucide-react';

export default function DepartmentDetailModal({ department, onClose, onOpenReportModal }) {
  if (!department) return null;

  const getDepartmentIcon = (iconName) => {
    const iconClass = "w-6 h-6 text-white stroke-[1.8]";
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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
        {/* Modal Header with Department Theme */}
        <div className="relative py-8 px-6 w-full bg-[#102044] overflow-hidden flex-shrink-0 text-left">
          <div className="absolute inset-0 bg-gradient-to-r from-[#102044] via-[#091A3C] to-[#15274d]" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10 flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0 shadow-inner">
              {getDepartmentIcon(department.iconName)}
            </div>

            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E83225] text-white text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                Official Council Department
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {department.name}
              </h2>
              <p className="text-gray-200 text-xs sm:text-sm mt-0.5 font-normal">
                {department.tagline || department.shortDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-left">
          {/* Leadership Info */}
          <div className="bg-[#F4F6FA] p-4 rounded-xl border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs text-gray-500 font-medium">Head of Department</div>
              <div className="text-sm font-bold text-[#102044]">{department.head}</div>
              <div className="text-xs text-gray-600 italic">{department.title}</div>
            </div>
            <div className="flex flex-col sm:items-end text-xs text-gray-600 gap-1">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#E83225]" />
                <a href={`mailto:${department.contact}`} className="hover:underline text-blue-900 font-medium">
                  {department.contact}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#E83225]" />
                <span>{department.phone}</span>
              </div>
            </div>
          </div>

          {/* Key Responsibilities */}
          <div>
            <h3 className="text-sm font-bold text-[#102044] uppercase tracking-wider mb-3">
              Key Responsibilities & Public Mandate
            </h3>
            <ul className="grid grid-cols-1 gap-2.5">
              {department.responsibilities.map((resp, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action CTA Box */}
          <div className="bg-red-50/60 border border-red-100 p-4 rounded-xl flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-[#102044]">Need services from this department?</div>
              <div className="text-[11px] text-gray-600 mt-0.5">Submit an inquiry or report an issue directly to council desk.</div>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenReportModal();
              }}
              className="bg-[#E83225] hover:bg-[#c92419] text-white text-xs font-semibold px-4 py-2 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 shadow-xs"
            >
              <span>Submit Request</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
