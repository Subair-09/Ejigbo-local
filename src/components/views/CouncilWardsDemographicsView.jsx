import React, { useState } from 'react';
import { Home, ChevronRight, Users, Building, MapPin, UsersRound, X, ArrowRight, Phone, Mail, CheckCircle, PieChart as ChartIcon } from 'lucide-react';
import { wardsData, demographicsStats, councilInfo } from '../../data/ejigboData';

export default function CouncilWardsDemographicsView({ onNavigate }) {
  const [selectedWard, setSelectedWard] = useState(null);
  const [activeAdminTab, setActiveAdminTab] = useState('all'); // 'all' (10 wards) or 'admin' (6 primary)

  const displayedWards = activeAdminTab === 'admin'
    ? wardsData.slice(0, 6)
    : wardsData;

  return (
    <div className="bg-white min-h-screen text-gray-800 animate-in fade-in duration-200">
      {/* SECTION A: HERO BANNER */}
      <div className="relative w-full overflow-hidden bg-[#091A3C] min-h-[260px] md:min-h-[300px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-clean.jpg"
            alt="Ejigbo LCDA Community"
            className="w-full h-full object-cover object-right brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091A3C]/95 via-[#091A3C]/80 to-[#091A3C]/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-14 w-full text-left">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-gray-300 mb-3">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-1 hover:text-white transition"
            >
              <Home className="w-3.5 h-3.5 text-gray-300" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-gray-300">About Us</span>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-[#E83225] font-semibold">Council Wards & Demographics</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
            Council Wards & Demographics
          </h1>
          <p className="text-gray-200 text-sm sm:text-base font-normal max-w-xl">
            Know your wards and learn more about Ejigbo LCDA.
          </p>
        </div>
      </div>

      {/* SECTION B: INTRODUCTION TO OUR WARDS (3-COLUMN LAYOUT) */}
      <section className="py-14 md:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Large Aerial Photograph (4 cols) */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 w-full h-[280px] sm:h-[320px] bg-gray-100 group">
                <img
                  src="/images/about/wards-aerial.jpg"
                  alt="Aerial Overview of Ejigbo Communities"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Middle: Introduction Text (5 cols) */}
            <div className="lg:col-span-5 text-left">
              <div className="w-10 h-1 bg-[#E83225] rounded-full mb-3" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] mb-3">
                Our Council Wards
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                <p>
                  Ejigbo LCDA is divided into several administrative wards to ensure effective governance and closer grassroots development.
                </p>
                <p>
                  Below is a list of our council wards and key demographic information about our community. Each ward is represented by an elected councillor dedicated to addressing neighborhood infrastructure, sanitation, and social welfare priorities.
                </p>
              </div>
            </div>

            {/* Right: Key Demographics 2x2 Grid (3 cols) */}
            <div className="lg:col-span-3">
              <div className="bg-[#F8F9FB] p-6 rounded-2xl border border-gray-100 shadow-2xs text-left">
                <h3 className="text-base font-bold text-[#102044] mb-5">
                  Key Demographics
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {/* Population */}
                  <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-xs">
                    <Users className="w-5 h-5 text-[#102044] mb-2" />
                    <div className="text-[11px] text-gray-500 font-medium">Population (Est.)</div>
                    <div className="text-sm font-bold text-[#102044] mt-0.5">{demographicsStats.populationEst}</div>
                  </div>

                  {/* Total Wards */}
                  <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-xs">
                    <Building className="w-5 h-5 text-[#102044] mb-2" />
                    <div className="text-[11px] text-gray-500 font-medium">Total Wards</div>
                    <div className="text-sm font-bold text-[#102044] mt-0.5">10</div>
                  </div>

                  {/* Area */}
                  <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-xs">
                    <MapPin className="w-5 h-5 text-[#102044] mb-2" />
                    <div className="text-[11px] text-gray-500 font-medium">Area</div>
                    <div className="text-sm font-bold text-[#102044] mt-0.5">{demographicsStats.area}</div>
                  </div>

                  {/* Households */}
                  <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-xs">
                    <UsersRound className="w-5 h-5 text-[#102044] mb-2" />
                    <div className="text-[11px] text-gray-500 font-medium">Households</div>
                    <div className="text-sm font-bold text-[#102044] mt-0.5">{demographicsStats.households}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: OUR WARDS (10 CARDS GRID) */}
      <section className="py-14 md:py-18 bg-[#F8F9FB] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="w-10 h-1 bg-[#E83225] rounded-full mx-auto mb-2.5" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044]">
              Our Wards
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              A closer look at the 10 council wards in Ejigbo LCDA.
            </p>

            {/* Quick Filter: All 10 Wards vs 6 Principal Administrative Wards */}
            <div className="inline-flex p-1 bg-white border border-gray-200 rounded-lg mt-4 shadow-2xs">
              <button
                onClick={() => setActiveAdminTab('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                  activeAdminTab === 'all'
                    ? 'bg-[#102044] text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All 10 Community Wards
              </button>
              <button
                onClick={() => setActiveAdminTab('admin')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                  activeAdminTab === 'admin'
                    ? 'bg-[#102044] text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                6 Official Administrative Wards
              </button>
            </div>
          </div>

          {/* 5 columns x 2 rows matching Reference Image 3 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {displayedWards.map((ward) => (
              <div
                key={ward.id}
                onClick={() => setSelectedWard(ward)}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-2xs hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col text-center group hover:-translate-y-1"
              >
                <div className="h-28 sm:h-32 w-full bg-gray-100 overflow-hidden relative">
                  <img
                    src={ward.image}
                    alt={`${ward.number} - ${ward.name}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold px-2 py-0.5 rounded">
                    {ward.adminCode}
                  </div>
                </div>
                <div className="p-3 bg-white">
                  <h3 className="font-bold text-xs sm:text-sm text-[#102044] group-hover:text-[#E83225] transition-colors">
                    {ward.number}
                  </h3>
                  <p className="text-[11px] text-gray-500 font-medium truncate mt-0.5">
                    {ward.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D: DEMOGRAPHICS OVERVIEW WITH INTERACTIVE CHART */}
      <section className="py-14 md:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="bg-[#F8F9FB] rounded-2xl p-6 sm:p-10 border border-gray-100 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Title & Description (4 cols) */}
              <div className="lg:col-span-4 text-left">
                <div className="w-10 h-1 bg-[#E83225] rounded-full mb-3" />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] mb-2.5">
                  Demographics Overview
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal mb-6">
                  Ejigbo LCDA is home to a diverse and vibrant population, contributing to the growth and development of Lagos State.
                </p>
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-lg transition shadow-sm group"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Center Column: SVG Visual Donut Chart with Legend (5 cols) */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row items-center justify-center gap-6">
                {/* SVG Donut Chart */}
                <div className="relative w-36 h-36 flex-shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    {/* Circle 1: Adults (56%) - Orange */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#F97316"
                      strokeWidth="20"
                      strokeDasharray="251.2"
                      strokeDashoffset="0"
                    />
                    {/* Circle 2: Children (34%) - Blue */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#0284C7"
                      strokeWidth="20"
                      strokeDasharray="85.4 251.2"
                      strokeDashoffset="-140.6"
                    />
                    {/* Circle 3: Seniors (10%) - Green */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#10B981"
                      strokeWidth="20"
                      strokeDasharray="25.1 251.2"
                      strokeDashoffset="-226"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[11px] font-bold text-gray-400">Total</span>
                    <span className="text-xs font-black text-[#102044]">100%</span>
                  </div>
                </div>

                {/* Legend */}
                <div className="space-y-3 text-left">
                  {demographicsStats.ageDistribution.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="w-3.5 h-3.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                      <span className="text-xs font-medium text-gray-700">{item.label}</span>
                      <span className="text-xs font-bold text-[#102044] ml-auto">{item.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: 3 Stat Badges (3 cols) */}
              <div className="lg:col-span-3 space-y-3 text-left">
                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-2xs flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0284C7]/10 flex items-center justify-center text-[#0284C7]">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#102044]">{demographicsStats.populationEst}</div>
                    <div className="text-[11px] text-gray-500 font-medium">Population</div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-2xs flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#F97316]/10 flex items-center justify-center text-[#F97316]">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#102044]">{demographicsStats.households}</div>
                    <div className="text-[11px] text-gray-500 font-medium">Households</div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-2xs flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center text-[#10B981]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#102044]">12 km²</div>
                    <div className="text-[11px] text-gray-500 font-medium">Land Area</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ward Details Modal */}
      {selectedWard && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
            <div className="relative h-44 w-full bg-[#102044] overflow-hidden">
              <img
                src={selectedWard.image}
                alt={selectedWard.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102044] via-[#102044]/40 to-transparent" />
              <button
                onClick={() => setSelectedWard(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-left">
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#E83225] text-white text-[10px] font-bold uppercase mb-1">
                  {selectedWard.adminCode} • {selectedWard.number}
                </span>
                <h3 className="text-2xl font-extrabold text-white">
                  {selectedWard.name}
                </h3>
              </div>
            </div>

            <div className="p-6 text-left space-y-4">
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Community Profile & Description
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  {selectedWard.description}
                </p>
              </div>

              <div className="p-3 bg-[#F8F9FB] rounded-xl border border-gray-100 space-y-2 text-xs text-gray-700">
                <div>
                  <span className="font-bold text-[#102044]">Serving Councillor: </span>
                  <span>{selectedWard.councillor}</span>
                </div>
                <div>
                  <span className="font-bold text-[#102044]">Key Streets / Coverage: </span>
                  <span>{selectedWard.coverage}</span>
                </div>
                <div>
                  <span className="font-bold text-[#102044]">Estimated Population: </span>
                  <span>{selectedWard.populationEst} residents</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setSelectedWard(null)}
                className="bg-[#102044] hover:bg-[#1a3164] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
