import React, { useState } from 'react';
import { ArrowRight, X, CheckCircle, Info } from 'lucide-react';

export default function DepartmentProjects({ departmentName, activitiesSubtitle, activities }) {
  const [selectedActivity, setSelectedActivity] = useState(null);

  return (
    <section className="py-10 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="w-8 h-1 bg-[#E83225] rounded-full mx-auto mb-2.5" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] tracking-tight">
            Activities & Projects
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-500 font-normal">
            {activitiesSubtitle}
          </p>
        </div>

        {/* 3-Column Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activities.map((activity) => (
            <div
              key={activity.id}
              onClick={() => setSelectedActivity(activity)}
              className="group bg-white border border-gray-200/80 rounded-xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-0.5 text-left"
            >
              {/* Activity Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {activity.isDemo && (
                  <span className="absolute top-2.5 right-2.5 bg-black/65 backdrop-blur-xs text-white text-[9px] font-semibold px-2 py-0.5 rounded uppercase tracking-wide">
                    Demonstration Content
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-[#102044] text-sm sm:text-base group-hover:text-[#E83225] transition-colors leading-snug mb-1.5">
                    {activity.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-2 mb-4 font-normal">
                    {activity.summary}
                  </p>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 bg-[#102044] group-hover:bg-[#E83225] text-white text-[11px] font-semibold px-4 py-1.5 rounded-full transition-colors duration-200">
                    <span>Read More</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Details Modal */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
            <div className="relative h-52 w-full bg-[#102044] overflow-hidden">
              <img
                src={selectedActivity.image}
                alt={selectedActivity.title}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091A3C] via-[#091A3C]/40 to-transparent" />
              <button
                onClick={() => setSelectedActivity(null)}
                aria-label="Close activity details"
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-left">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E83225] text-white text-[10px] font-bold uppercase tracking-wider mb-1">
                  {departmentName}
                </span>
                <h3 className="text-xl font-extrabold text-white leading-snug">
                  {selectedActivity.title}
                </h3>
              </div>
            </div>

            <div className="p-6 text-left space-y-4">
              {selectedActivity.isDemo && (
                <div className="bg-amber-50 border border-amber-200/80 rounded-lg p-3 flex items-start gap-2.5 text-[11px] text-amber-900">
                  <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Demonstration Content:</strong> Sample departmental activity item displayed until official council project data is published via the Admin portal.
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Status: {selectedActivity.status}</span>
              </div>

              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {selectedActivity.details || selectedActivity.summary}
              </p>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setSelectedActivity(null)}
                className="bg-[#102044] hover:bg-[#1a3164] text-white text-xs font-semibold px-5 py-2 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
