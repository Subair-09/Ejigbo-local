import React from 'react';
import { Home, ChevronRight } from 'lucide-react';

export default function DepartmentHero({ department, onNavigate }) {
  return (
    <section className="relative w-full overflow-hidden bg-[#091A3C] min-h-[260px] md:min-h-[300px] flex items-center">
      {/* Department-specific Hero Background Photo + Left Navy Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={department.heroImage}
          alt={`${department.heroTitle} - Ejigbo LCDA`}
          className="w-full h-full object-cover object-center brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091A3C]/95 via-[#091A3C]/80 md:via-[#091A3C]/65 to-[#091A3C]/20" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-12 w-full text-left">
        {/* Red DEPARTMENT PROFILE pill matching screenshots */}
        <div className="inline-block px-3 py-1 rounded-full bg-[#E83225] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-3 shadow-xs">
          DEPARTMENT PROFILE
        </div>

        {/* Department Title */}
        <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-white tracking-tight leading-tight mb-2.5 drop-shadow-xs">
          {department.heroTitle}
        </h1>

        {/* Department Short Description */}
        <p className="text-gray-100 text-sm sm:text-base font-normal max-w-xl leading-relaxed mb-5 drop-shadow-xs">
          {department.heroDesc}
        </p>

        {/* Breadcrumb Navigation */}
        <nav className="flex flex-wrap items-center gap-2 text-xs text-gray-200 pt-1">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 hover:text-white transition"
          >
            <Home className="w-3.5 h-3.5 text-gray-300" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <button
            onClick={() => onNavigate('departments')}
            className="hover:text-white transition"
          >
            Departments
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-white font-semibold">{department.name}</span>
        </nav>
      </div>
    </section>
  );
}
