import React from 'react';
import { Home, ChevronRight, Eye, Target, Handshake, Users, Scale, Cog, UsersRound, Leaf, ArrowRight } from 'lucide-react';
import { coreValuesData } from '../../data/ejigboData';

export default function VisionMissionValuesView({ onNavigate }) {
  const getIcon = (name) => {
    switch (name) {
      case 'Handshake':
        return <Handshake className="w-6 h-6 text-white" />;
      case 'Users':
        return <Users className="w-6 h-6 text-white" />;
      case 'Scale':
        return <Scale className="w-6 h-6 text-white" />;
      case 'Cog':
        return <Cog className="w-6 h-6 text-white" />;
      case 'UsersRound':
        return <UsersRound className="w-6 h-6 text-white" />;
      case 'Leaf':
        return <Leaf className="w-6 h-6 text-white" />;
      default:
        return <Handshake className="w-6 h-6 text-white" />;
    }
  };

  return (
    <div className="bg-white min-h-screen text-gray-800 animate-in fade-in duration-200">
      {/* SECTION A: HERO BANNER */}
      <div className="relative w-full overflow-hidden bg-[#091A3C] min-h-[260px] md:min-h-[300px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-clean.jpg"
            alt="Ejigbo Community Corridor"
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
            <span className="text-[#E83225] font-semibold">Vision, Mission & Values</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
            Vision, Mission & Values
          </h1>
          <p className="text-gray-200 text-sm sm:text-base font-normal max-w-xl">
            Our commitment to a greater Ejigbo.
          </p>
        </div>
      </div>

      {/* SECTION B & C: OUR VISION & OUR MISSION HORIZONTAL CARDS */}
      <section className="py-14 md:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* OUR VISION CARD */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-stretch">
              {/* Content Side */}
              <div className="p-6 sm:p-8 flex-1 text-left flex flex-col justify-center">
                <div className="w-14 h-14 rounded-full bg-[#E83225] flex items-center justify-center text-white mb-4 shadow-sm">
                  <Eye className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#102044] mb-3">
                  Our Vision
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  To be a model Local Council Development Area in Lagos State, known for good governance, sustainable development and the well-being of all residents.
                </p>
              </div>

              {/* Diagonal Cut Photo on Right */}
              <div className="sm:w-44 lg:w-48 h-48 sm:h-auto relative overflow-hidden flex-shrink-0 bg-gray-100">
                <img
                  src="/images/about/vision-photo.jpg"
                  alt="Ejigbo Model Development Vision"
                  className="w-full h-full object-cover"
                />
                <div className="hidden sm:block absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent" />
              </div>
            </div>

            {/* OUR MISSION CARD */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-stretch">
              {/* Content Side */}
              <div className="p-6 sm:p-8 flex-1 text-left flex flex-col justify-center">
                <div className="w-14 h-14 rounded-full bg-[#E83225] flex items-center justify-center text-white mb-4 shadow-sm">
                  <Target className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#102044] mb-3">
                  Our Mission
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  To deliver quality services, promote inclusive development and create a safe, healthy and prosperous environment for every resident of Ejigbo.
                </p>
              </div>

              {/* Diagonal Cut Photo on Right */}
              <div className="sm:w-44 lg:w-48 h-48 sm:h-auto relative overflow-hidden flex-shrink-0 bg-gray-100">
                <img
                  src="/images/about/mission-photo.jpg"
                  alt="Inclusive Service Delivery to Residents"
                  className="w-full h-full object-cover"
                />
                <div className="hidden sm:block absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D: OUR CORE VALUES (6 CARDS GRID) */}
      <section className="py-14 md:py-18 bg-[#F8F9FB] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="w-10 h-1 bg-[#E83225] rounded-full mx-auto mb-2.5" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044]">
              Our Core Values
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              The guiding principles behind our work.
            </p>
          </div>

          {/* 3 columns x 2 rows on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValuesData.map((val) => (
              <div
                key={val.id}
                className="bg-white rounded-xl p-5 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-lg transition-all duration-200 flex items-start gap-4 text-left group hover:-translate-y-0.5"
              >
                <div className="w-12 h-12 rounded-full bg-[#102044] group-hover:bg-[#E83225] flex items-center justify-center flex-shrink-0 transition-colors shadow-xs">
                  {getIcon(val.iconName)}
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#102044] group-hover:text-[#E83225] transition-colors mb-1">
                    {val.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-normal">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: OUR COMMITMENT BANNER */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="rounded-2xl overflow-hidden bg-[#091A3C] shadow-2xl flex flex-col lg:flex-row items-stretch border border-blue-900/40 relative">
            {/* Left Content Side */}
            <div className="p-8 sm:p-10 lg:p-12 flex-1 text-left flex flex-col justify-center z-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Our Commitment
              </h2>
              <p className="text-gray-200 text-xs sm:text-sm leading-relaxed mb-6 max-w-lg font-normal">
                Ejigbo LCDA is dedicated to building a peaceful, progressive and prosperous community for all.
              </p>
              <div>
                <button
                  onClick={() => onNavigate('departments')}
                  className="inline-flex items-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-lg transition shadow-md group"
                >
                  <span>Explore Our Departments</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Photo Side with Diagonal Red Border Accent */}
            <div className="lg:w-1/2 h-56 lg:h-auto relative overflow-hidden bg-gray-900 flex-shrink-0">
              <img
                src="/images/about/commitment-photo.jpg"
                alt="Ejigbo Community Boulevard & Roadways"
                className="w-full h-full object-cover"
              />
              {/* Red diagonal separator line matching reference */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-3 bg-[#E83225] transform -skew-x-12 origin-top-left -ml-1 z-10" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
