import React from 'react';
import { X, MapPin, Calendar, DollarSign, CheckCircle2, Building, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ProjectDetailModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[92vh]">
        {/* Project Header Image */}
        <div className="relative h-56 sm:h-64 w-full bg-[#102044] overflow-hidden flex-shrink-0">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102044] via-[#102044]/60 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E83225] text-white text-[11px] font-bold uppercase tracking-wider mb-2">
              {project.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {project.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-200 mt-2">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E83225]" />
                {project.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-300" />
                {project.completionDate}
              </span>
            </div>
          </div>
        </div>

        {/* Project Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-left">
          {/* Status & Budget Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-[#F4F6FA] p-3 rounded-xl border border-gray-100">
              <div className="text-[11px] text-gray-500 font-medium">Project Status</div>
              <div className="text-sm font-bold text-[#102044] flex items-center gap-1.5 mt-0.5">
                <span className={`w-2 h-2 rounded-full ${project.status === 'Completed' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                <span>{project.status}</span>
              </div>
            </div>

            <div className="bg-[#F4F6FA] p-3 rounded-xl border border-gray-100">
              <div className="text-[11px] text-gray-500 font-medium">Allocated Budget</div>
              <div className="text-sm font-bold text-emerald-700 mt-0.5">
                {project.budget || 'Council Capital Expenditure'}
              </div>
            </div>

            <div className="bg-[#F4F6FA] p-3 rounded-xl border border-gray-100 col-span-2 sm:col-span-1">
              <div className="text-[11px] text-gray-500 font-medium">Executing Body</div>
              <div className="text-sm font-bold text-[#102044] mt-0.5">
                Works & Infrastructure Dept.
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold text-[#102044] uppercase tracking-wider mb-2">
              Project Overview & Community Impact
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Deliverables & Engineering Scope */}
          {project.keyHighlights && (
            <div>
              <h3 className="text-sm font-bold text-[#102044] uppercase tracking-wider mb-3">
                Key Engineering Deliverables & Milestones
              </h3>
              <ul className="space-y-2">
                {project.keyHighlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#102044] hover:bg-[#1a3164] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
