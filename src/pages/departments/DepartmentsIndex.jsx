import React, { useState } from 'react';
import { Home, Search, ChevronRight, ArrowRight, UserCheck } from 'lucide-react';
import { departmentsPortalData } from '../../data/departmentsPortalData';
import DepartmentIcon from '../../components/departments/DepartmentIcon';

export default function DepartmentsIndex({ onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');

  const publishedDepts = departmentsPortalData.filter((d) => d.published !== false);

  const filteredDepts = publishedDepts.filter(
    (dept) =>
      dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.shortDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.heroDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.responsibilities.some((r) => r.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-200">
      {/* Directory Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#091A3C] min-h-[240px] md:min-h-[280px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-slide-1.png"
            alt="Ejigbo LCDA Secretariat"
            className="w-full h-full object-cover object-top brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091A3C]/95 via-[#091A3C]/85 to-[#091A3C]/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-12 w-full text-left">
          <div className="inline-block px-3 py-1 rounded-full bg-[#E83225] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-3 shadow-xs">
            OPERATIONAL DIRECTORY
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-white tracking-tight leading-tight mb-2">
            Council Departments
          </h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-2xl leading-relaxed mb-5">
            Explore the nine operational departments delivering governance, infrastructure, healthcare, environmental care, and social development across Ejigbo LCDA.
          </p>

          <nav className="flex items-center gap-2 text-xs text-gray-200">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <Home className="w-3.5 h-3.5 text-gray-300" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#E83225] font-semibold">Departments</span>
          </nav>
        </div>
      </section>

      {/* Search Bar & 3-Column Directory Grid */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="text-left">
              <div className="w-10 h-1 bg-[#E83225] rounded-full mb-2.5" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044]">
                All Nine Departments
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Select any department below to view its leadership, mandate, services, team, and activities.
              </p>
            </div>

            <div className="w-full md:w-72 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search departments or services..."
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E83225]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDepts.map((dept) => (
              <div
                key={dept.id}
                onClick={() => onNavigate(`department:${dept.slug}`)}
                className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1 hover:border-red-200"
              >
                <div>
                  {/* Department Photograph */}
                  <div className="relative h-48 w-full overflow-hidden bg-[#102044]">
                    <img
                      src={dept.heroImage}
                      alt={dept.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091A3C]/75 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/95 shadow-sm flex items-center justify-center">
                      <DepartmentIcon name={dept.iconName} className="w-5 h-5 text-[#102044]" />
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E83225] text-white text-[10px] font-bold uppercase tracking-wider">
                        Department Profile
                      </span>
                    </div>
                  </div>

                  {/* Department Details */}
                  <div className="p-5 sm:p-6 text-left">
                    <h3 className="font-extrabold text-lg sm:text-xl text-[#102044] group-hover:text-[#E83225] transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {dept.heroDesc || dept.shortDesc}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-gray-100 flex items-center gap-2.5">
                      {dept.hod.image && (
                        <img
                          src={dept.hod.image}
                          alt={dept.hod.name}
                          className="w-8 h-8 rounded-full object-cover object-top border border-gray-200 flex-shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#102044] truncate flex items-center gap-1">
                          <span>{dept.hod.name}</span>
                          {dept.hod.isVerified && <UserCheck className="w-3 h-3 text-emerald-600 flex-shrink-0" />}
                        </div>
                        <div className="text-[11px] text-gray-500 truncate">{dept.hod.title}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Explore Department Button */}
                <div className="px-5 sm:px-6 pb-5 pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(`department:${dept.slug}`);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#102044] group-hover:bg-[#E83225] text-white text-xs font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200"
                  >
                    <span>Explore Department</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredDepts.length === 0 && (
            <div className="py-16 text-center text-gray-400 text-sm">
              No departments found matching "{searchTerm}".
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
