import React from 'react';
import { ArrowRight, PlusCircle, CheckCircle, Clock } from 'lucide-react';

export default function ProjectsSection({
  projects,
  onSelectProject,
  onOpenAdminProjectModal
}) {
  return (
    <section id="projects-section" className="py-16 md:py-20 bg-[#F4F6FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] tracking-tight">
              Our Projects
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-gray-500 font-normal">
              Building infrastructure for a better Ejigbo.
            </p>
          </div>

          {/* Admin Publish / Manage Projects Action */}
          <div className="flex justify-center sm:justify-end">
            <button
              onClick={onOpenAdminProjectModal}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102044] bg-white hover:bg-gray-50 border border-gray-200 px-3.5 py-2 rounded-lg shadow-2xs hover:shadow-xs transition"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#E83225]" />
              <span>Admin: Manage / Add Project</span>
            </button>
          </div>
        </div>

        {/* 4 Project Cards Grid (4 columns on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group relative rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col hover:-translate-y-1"
            >
              {/* Project Photograph */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Status Badge */}
                <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-medium text-white flex items-center gap-1">
                  {project.status === 'Completed' ? (
                    <CheckCircle className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Clock className="w-3 h-3 text-amber-400" />
                  )}
                  <span>{project.status}</span>
                </div>
              </div>

              {/* Bottom Image Overlay Bar matching reference */}
              <div className="bg-[#102044] px-4 py-3.5 flex items-center justify-between text-white border-t border-[#1a3164]">
                <span className="font-bold text-sm tracking-tight group-hover:text-red-300 transition-colors">
                  {project.title}
                </span>

                {/* Red Circular Arrow Icon */}
                <div className="w-7 h-7 rounded-full bg-[#E83225] flex items-center justify-center flex-shrink-0 group-hover:bg-red-700 group-hover:scale-110 transition-all shadow-sm">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
