import React, { useState } from 'react';
import { ChevronRight, ArrowRight, CheckCircle, Clock, PlusCircle } from 'lucide-react';

export default function ProjectsView({
  projects,
  onSelectProject,
  onOpenAdminProjectModal
}) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Road Construction',
    'Drainage System',
    'Healthcare Facilities',
    'Community Development'
  ];

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="py-12 bg-[#F4F6FA] animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="mb-8 text-left">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#E83225] font-semibold">Infrastructure Projects</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102044]">
                Infrastructure & Capital Projects
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Delivering sustainable infrastructure across all wards in Ejigbo LCDA.
              </p>
            </div>
            <button
              onClick={onOpenAdminProjectModal}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#E83225] hover:bg-[#c92419] px-4 py-2.5 rounded-lg shadow-sm transition"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Publish / Edit Project</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                activeCategory === cat
                  ? 'bg-[#102044] text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition cursor-pointer flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#102044]/90 backdrop-blur-xs text-white text-[10px] font-semibold px-2.5 py-1 rounded">
                    {project.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs text-gray-900 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow-xs">
                    {project.status === 'Completed' ? (
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Clock className="w-3 h-3 text-amber-500" />
                    )}
                    <span>{project.status}</span>
                  </div>
                </div>

                <div className="p-5 text-left">
                  <h3 className="font-bold text-base text-[#102044] group-hover:text-[#E83225] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-3 text-[11px] text-gray-500 font-medium">
                    📍 {project.location}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 bg-[#F4F6FA] border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#102044] group-hover:text-[#E83225]">
                <span>View Engineering Specifications</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
