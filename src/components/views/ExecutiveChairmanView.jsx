import React, { useState } from 'react';
import { Home, ChevronRight, ArrowRight, Users, Handshake, TrendingUp, Landmark, Mail, Phone, X, Award, CheckCircle2, Search, Briefcase } from 'lucide-react';
import { councilInfo, executiveLeadership, councillorsData } from '../../data/ejigboData';

export default function ExecutiveChairmanView({
  onNavigate,
  onOpenChairmanModal
}) {
  const { chairman, viceChairman } = councilInfo;
  const [selectedOfficial, setSelectedOfficial] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [leaderSearch, setLeaderSearch] = useState('');

  const categories = [
    'All',
    'Executive Council',
    'Cabinet & Finance',
    'Departmental Directors',
    'Strategic Units'
  ];

  const filteredLeaders = executiveLeadership.filter((leader) => {
    const matchesCat = activeCategory === 'All' || leader.category === activeCategory;
    const matchesSearch =
      leader.name.toLowerCase().includes(leaderSearch.toLowerCase()) ||
      leader.title.toLowerCase().includes(leaderSearch.toLowerCase()) ||
      (leader.subtitle && leader.subtitle.toLowerCase().includes(leaderSearch.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-white min-h-screen text-gray-800 animate-in fade-in duration-200">
      {/* SECTION A: HERO BANNER */}
      <div className="relative w-full overflow-hidden bg-[#091A3C] min-h-[260px] md:min-h-[300px] flex items-center">
        {/* Photographic background with dark navy gradient overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-clean.jpg"
            alt="Ejigbo LCDA Gateway"
            className="w-full h-full object-cover object-right brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091A3C]/95 via-[#091A3C]/80 to-[#091A3C]/40" />
        </div>

        {/* Content */}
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
            <span className="text-[#E83225] font-semibold">Executive Chairman & Council</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
            Executive Chairman & Council
          </h1>
          <p className="text-gray-200 text-sm sm:text-base font-normal max-w-xl">
            Strong leadership for a greater Ejigbo.
          </p>
        </div>
      </div>

      {/* SECTION B: EXECUTIVE CHAIRMAN PROFILE */}
      <section className="py-14 md:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Chairman Official Portrait (4 cols) */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-[#F4F6FA] group">
                <img
                  src={chairman.image}
                  alt={chairman.name}
                  className="w-full h-[360px] object-cover object-top group-hover:scale-102 transition duration-300"
                />
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-xs border border-gray-100 text-[11px] font-semibold text-[#102044] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block" />
                  <span>Executive Chairman</span>
                </div>
              </div>
            </div>

            {/* Middle: Welcome Message & Bio (5 cols) */}
            <div className="lg:col-span-5 text-left">
              <div className="w-10 h-1 bg-[#E83225] rounded-full mb-3" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] mb-1">
                {chairman.name}
              </h2>
              <div className="text-sm font-semibold text-gray-500 mb-4">
                {chairman.title}
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal mb-6">
                <p>{chairman.welcomeQuote}</p>
                <p>{chairman.secondaryQuote}</p>
              </div>

              <button
                onClick={onOpenChairmanModal}
                className="inline-flex items-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-md transition shadow-sm hover:shadow group"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right: "Our Leadership" Card (3 cols) */}
            <div className="lg:col-span-3">
              <div className="bg-[#F4F6FA] p-6 rounded-2xl border border-gray-100 shadow-2xs text-left">
                <h3 className="text-base font-bold text-[#102044] mb-5">
                  Our Leadership
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center flex-shrink-0 text-[#102044]">
                      <Users className="w-4 h-4 text-[#102044]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#102044]">A Dedicated Team</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">for a Greater Ejigbo</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center flex-shrink-0 text-[#102044]">
                      <Handshake className="w-4 h-4 text-[#102044]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#102044]">People-Centred</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">Governance & Inclusion</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center flex-shrink-0 text-[#102044]">
                      <TrendingUp className="w-4 h-4 text-[#102044]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#102044]">Sustainable</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">Development & Growth</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vice Chairman Executive Profile Card (Same portrait size as Chairman) */}
          {viceChairman && (
            <div className="mt-12 pt-12 border-t border-gray-100">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 flex justify-center lg:justify-start">
                  <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-[#F4F6FA] group">
                    <img
                      src={viceChairman.image}
                      alt={viceChairman.name}
                      className="w-full h-[360px] object-cover object-top group-hover:scale-102 transition duration-300"
                    />
                    <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-xs border border-gray-100 text-[11px] font-semibold text-[#102044] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block" />
                      <span>{viceChairman.subtitle}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="bg-[#F4F6FA] rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-2xs text-left">
                    <div className="w-10 h-1 bg-[#E83225] rounded-full mb-3" />
                    <div className="text-xs font-bold uppercase tracking-wider text-[#E83225] mb-1">
                      Office of the Vice Chairman
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102044]">
                      {viceChairman.name}
                    </h3>
                    <div className="text-sm font-semibold text-gray-500 mt-0.5 mb-3">
                      {viceChairman.title}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mb-5">
                      {viceChairman.summary}
                    </p>
                    <button
                      onClick={() =>
                        setSelectedOfficial({
                          ...viceChairman,
                          category: 'Executive Council',
                          bio: viceChairman.summary
                        })
                      }
                      className="inline-flex items-center gap-2 bg-[#102044] hover:bg-[#193064] text-white font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-md transition shadow-xs group"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION C: COUNCIL LEADERSHIP & MANAGEMENT TEAM */}
      <section className="py-14 md:py-18 bg-[#F8F9FB] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="w-10 h-1 bg-[#E83225] rounded-full mx-auto mb-2.5" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044]">
              Council Leadership & Management Team
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Meet the executive leadership, departmental directors, and unit heads of Ejigbo LCDA.
            </p>
          </div>

          {/* Category Tabs & Quick Search */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-gray-200 rounded-xl shadow-2xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'bg-[#102044] text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {cat === 'All' ? `All Leadership (${executiveLeadership.length})` : cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={leaderSearch}
                onChange={(e) => setLeaderSearch(e.target.value)}
                placeholder="Search by name or title..."
                className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E83225] bg-white"
              />
            </div>
          </div>

          {/* Leaders Grid (Responsive 2 to 6 columns with 4:5 portrait aspect ratio) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
            {filteredLeaders.map((leader) => (
              <div
                key={leader.id}
                onClick={() => setSelectedOfficial(leader)}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group hover:-translate-y-1"
              >
                {/* HD Portrait Container with 4:5 ratio and centered framing */}
                <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-black/65 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                    {leader.category}
                  </div>
                </div>

                {/* Info */}
                <div className="p-3.5 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-[#102044] group-hover:text-[#E83225] transition-colors leading-snug line-clamp-2 text-xs sm:text-sm">
                      {leader.name}
                    </h3>
                    <p className="text-[11px] font-bold text-[#E83225] mt-1 line-clamp-2">
                      {leader.title}
                    </p>
                    {leader.subtitle && (
                      <p className="text-[10px] text-gray-500 font-medium line-clamp-1 mt-0.5">
                        {leader.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-center gap-1 text-[10px] font-semibold text-gray-400 group-hover:text-[#102044] transition-colors">
                    <span>View Profile</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredLeaders.length === 0 && (
            <div className="py-12 text-center text-gray-400 text-xs">
              No leadership personnel matching "{leaderSearch}".
            </div>
          )}
        </div>
      </section>

      {/* SECTION D: OUR COUNCILLORS (LEGISLATIVE ARM) */}
      <section className="py-14 md:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-10 h-1 bg-[#E83225] rounded-full mx-auto mb-2.5" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044]">
              Our Councillors (Legislators)
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Honourable members of the Ejigbo LCDA Legislative Council representing our wards.
            </p>
          </div>

          {/* 6-column responsive grid aligned cleanly with Leadership cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {councillorsData.map((councillor) => (
              <div
                key={councillor.id}
                onClick={() => setSelectedOfficial(councillor)}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group hover:-translate-y-1"
              >
                <div className="aspect-[4/5] w-full bg-slate-100 overflow-hidden relative">
                  <img
                    src={councillor.image}
                    alt={councillor.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-[#102044]/85 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                    Legislative Council
                  </div>
                </div>

                <div className="p-3.5 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-[#102044] group-hover:text-[#E83225] transition-colors leading-snug line-clamp-2 text-xs sm:text-sm">
                      {councillor.name}
                    </h3>
                    <p className="text-[11px] font-bold text-[#E83225] mt-1 line-clamp-2">
                      {councillor.role}
                    </p>
                    <p className="text-[10px] text-gray-500 font-medium line-clamp-1 mt-0.5">
                      {councillor.wardName}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-center gap-1 text-[10px] font-semibold text-gray-400 group-hover:text-[#102044] transition-colors">
                    <span>View Profile</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: CALL TO ACTION */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="bg-[#091A3C] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-blue-900/40">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-[#102044] border border-blue-900/60 flex items-center justify-center flex-shrink-0 text-white">
                <Landmark className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Working Together for a Better Ejigbo
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm mt-0.5">
                  A responsive council, a progressive community.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('departments')}
                className="inline-flex items-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-lg transition shadow-md group"
              >
                <span>Explore Our Departments</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Official Profile Details Modal */}
      {selectedOfficial && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
            <div className="bg-[#102044] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#E83225]" />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-base text-white">{selectedOfficial.name}</h4>
                  <p className="text-xs text-gray-300">{selectedOfficial.title || selectedOfficial.designation}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedOfficial(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 text-left space-y-4">
              <div className="w-48 h-56 mx-auto rounded-xl overflow-hidden bg-slate-100 shadow-sm border border-gray-100 flex items-center justify-center">
                <img
                  src={selectedOfficial.image}
                  alt={selectedOfficial.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div>
                <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Designation & Role
                </h5>
                <p className="text-sm font-semibold text-[#102044]">
                  {selectedOfficial.title || selectedOfficial.designation}
                </p>
                {selectedOfficial.community && (
                  <p className="text-xs text-gray-600 mt-1">
                    <strong>Ward Coverage:</strong> {selectedOfficial.community}
                  </p>
                )}
                {selectedOfficial.bio && (
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                    {selectedOfficial.bio}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-gray-100 text-xs text-gray-600 space-y-1.5">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#E83225]" />
                  <span>{selectedOfficial.phone || councilInfo.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#E83225]" />
                  <span>{selectedOfficial.contact || councilInfo.email}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setSelectedOfficial(null)}
                className="bg-[#102044] hover:bg-[#1a3164] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
