import React, { useState, useEffect } from 'react';
import { Phone, Clock, Search, ChevronDown, Menu, X, AlertCircle, Building2, MapPin, ShieldAlert, Award, FileText, Users, Calendar } from 'lucide-react';
import { councilInfo, departmentsData } from '../data/ejigboData';

export default function Navbar({
  currentView,
  setCurrentView,
  onOpenReportModal,
  onOpenSearchModal,
  onSelectDepartment,
  onSelectSection
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view, sectionId = null) => {
    setCurrentView(view);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="w-full z-50 transition-all duration-200">
      {/* 1. TOP INFORMATION BAR */}
      <div className="bg-[#F8F9FA] border-b border-gray-200 text-[#4B5563] text-xs py-2 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Left: Phone & Hours */}
          <div className="flex items-center gap-6">
            <a
              href={`tel:${councilInfo.phone}`}
              className="flex items-center gap-1.5 hover:text-[#E83225] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-gray-500" />
              <span>{councilInfo.phone}</span>
            </a>
            <span className="hidden sm:inline-block text-gray-300">|</span>
            <div className="flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-gray-500" />
              <span>{councilInfo.hours}</span>
            </div>
          </div>

          {/* Right: Quick Council Links */}
          <div className="flex items-center gap-3 text-[11px] sm:text-xs">
            <button
              onClick={() => handleNavClick('about')}
              className="hover:text-[#E83225] transition-colors"
            >
              Council
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => handleNavClick('vacancies')}
              className="hover:text-[#E83225] transition-colors"
            >
              Vacancies
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={onOpenReportModal}
              className="hover:text-[#E83225] transition-colors font-semibold text-gray-700"
            >
              Complaints
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR */}
      <nav
        className={`bg-white sticky top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          isScrolled ? 'shadow-md border-gray-200 py-2.5' : 'border-gray-100 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo & Brand Name */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <img
              src="/images/ejigbo-logo.png"
              alt="Ejigbo LCDA Logo"
              className="w-11 h-11 md:w-12 md:h-12 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
            />
            <div>
              <div className="text-[#102044] font-extrabold text-lg md:text-xl tracking-tight leading-tight group-hover:text-[#E83225] transition-colors">
                Ejigbo LCDA
              </div>
              <div className="text-gray-500 text-[11px] md:text-xs font-medium tracking-wide">
                Lagos State, Nigeria
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-[#102044]">
            {/* Home */}
            <button
              onClick={() => handleNavClick('home')}
              className={`transition-colors py-2 relative ${
                currentView === 'home'
                  ? 'text-[#E83225] font-semibold'
                  : 'text-gray-700 hover:text-[#E83225]'
              }`}
            >
              Home
              {currentView === 'home' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#E83225]" />
              )}
            </button>

            {/* About Us with Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('about')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('about-executive')}
                className={`flex items-center gap-1 py-2 transition-colors relative ${
                  ['about', 'about-executive', 'about-vision', 'about-wards'].includes(currentView)
                    ? 'text-[#E83225] font-semibold'
                    : 'text-gray-700 hover:text-[#E83225]'
                }`}
              >
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5" />
                {['about', 'about-executive', 'about-vision', 'about-wards'].includes(currentView) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#E83225]" />
                )}
              </button>

              {activeDropdown === 'about' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <button
                    onClick={() => handleNavClick('about-executive')}
                    className={`w-full text-left px-4 py-2 text-xs font-medium block transition ${
                      currentView === 'about-executive'
                        ? 'bg-red-50 text-[#E83225] font-bold'
                        : 'hover:bg-[#F4F6FA] hover:text-[#E83225] text-gray-700'
                    }`}
                  >
                    Executive Chairman & Council
                  </button>
                  <button
                    onClick={() => handleNavClick('about-vision')}
                    className={`w-full text-left px-4 py-2 text-xs font-medium block transition ${
                      currentView === 'about-vision'
                        ? 'bg-red-50 text-[#E83225] font-bold'
                        : 'hover:bg-[#F4F6FA] hover:text-[#E83225] text-gray-700'
                    }`}
                  >
                    Vision, Mission & Values
                  </button>
                  <button
                    onClick={() => handleNavClick('about-wards')}
                    className={`w-full text-left px-4 py-2 text-xs font-medium block transition ${
                      currentView === 'about-wards'
                        ? 'bg-red-50 text-[#E83225] font-bold'
                        : 'hover:bg-[#F4F6FA] hover:text-[#E83225] text-gray-700'
                    }`}
                  >
                    Council Wards & Demographics
                  </button>
                </div>
              )}
            </div>

            {/* Departments with Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('departments')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('departments')}
                className={`flex items-center gap-1 py-2 transition-colors relative ${
                  currentView === 'departments' || currentView.startsWith('department:')
                    ? 'text-[#E83225] font-semibold'
                    : 'text-gray-700 hover:text-[#E83225]'
                }`}
              >
                <span>Departments</span>
                <ChevronDown className="w-3.5 h-3.5" />
                {(currentView === 'departments' || currentView.startsWith('department:')) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#E83225]" />
                )}
              </button>

              {activeDropdown === 'departments' && (
                <div className="absolute top-full -left-20 w-[440px] bg-white rounded-lg shadow-xl border border-gray-100 p-3 z-50 grid grid-cols-2 gap-1 animate-in fade-in slide-in-from-top-1 duration-150">
                  {departmentsData.map((dept) => {
                    const isActiveDept = currentView === `department:${dept.slug || dept.id}`;
                    return (
                      <button
                        key={dept.id}
                        onClick={() => {
                          onSelectDepartment(dept);
                          setActiveDropdown(null);
                        }}
                        className={`text-left p-2 rounded text-xs transition flex items-center gap-2 ${
                          isActiveDept
                            ? 'bg-red-50 text-[#E83225] font-bold'
                            : 'hover:bg-[#F4F6FA] hover:text-[#E83225] text-gray-700'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${isActiveDept ? 'bg-[#E83225]' : 'bg-[#102044]/50'}`} />
                        <span className="truncate font-medium">{dept.name}</span>
                      </button>
                    );
                  })}
                  <div className="col-span-2 pt-2 mt-1 border-t border-gray-100 flex justify-between items-center text-xs">
                    <button
                      onClick={() => handleNavClick('departments')}
                      className={`font-semibold hover:underline ${
                        currentView === 'departments' ? 'text-[#E83225]' : 'text-[#102044] hover:text-[#E83225]'
                      }`}
                    >
                      View All 9 Departments →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Projects */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('projects')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('projects', 'projects-section')}
                className={`flex items-center gap-1 py-2 transition-colors ${
                  currentView === 'projects'
                    ? 'text-[#E83225] font-semibold'
                    : 'text-gray-700 hover:text-[#E83225]'
                }`}
              >
                <span>Projects</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {activeDropdown === 'projects' && (
                <div className="absolute top-full left-0 w-60 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                  <button
                    onClick={() => handleNavClick('projects', 'projects-section')}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-[#F4F6FA] hover:text-[#E83225] text-gray-700 block"
                  >
                    All Infrastructure Projects
                  </button>
                  <button
                    onClick={() => handleNavClick('projects', 'projects-section')}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-[#F4F6FA] hover:text-[#E83225] text-gray-700 block"
                  >
                    Roads & Walkways
                  </button>
                  <button
                    onClick={() => handleNavClick('projects', 'projects-section')}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-[#F4F6FA] hover:text-[#E83225] text-gray-700 block"
                  >
                    Flood & Drainage Control
                  </button>
                  <button
                    onClick={() => handleNavClick('projects', 'projects-section')}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-[#F4F6FA] hover:text-[#E83225] text-gray-700 block"
                  >
                    Health & Civic Facilities
                  </button>
                </div>
              )}
            </div>

            {/* News */}
            <button
              onClick={() => handleNavClick('news', 'news-section')}
              className={`flex items-center gap-1 py-2 transition-colors ${
                currentView === 'news'
                  ? 'text-[#E83225] font-semibold'
                  : 'text-gray-700 hover:text-[#E83225]'
              }`}
            >
              <span>News</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {/* Events */}
            <button
              onClick={() => handleNavClick('events', 'events-section')}
              className={`flex items-center gap-1 py-2 transition-colors ${
                currentView === 'events'
                  ? 'text-[#E83225] font-semibold'
                  : 'text-gray-700 hover:text-[#E83225]'
              }`}
            >
              <span>Events</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {/* Contact */}
            <button
              onClick={() => handleNavClick('contact', 'contact-section')}
              className={`flex items-center gap-1 py-2 transition-colors ${
                currentView === 'contact'
                  ? 'text-[#E83225] font-semibold'
                  : 'text-gray-700 hover:text-[#E83225]'
              }`}
            >
              <span>Contact</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right: Search Icon + Red Outlined "Report an Issue" Button */}
          <div className="flex items-center space-x-3">
            {/* Search Icon */}
            <button
              onClick={onOpenSearchModal}
              aria-label="Search council portal"
              className="p-2 text-gray-600 hover:text-[#E83225] hover:bg-gray-100 rounded-full transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Red Outlined "Report an Issue" Button */}
            <button
              onClick={onOpenReportModal}
              className="hidden sm:inline-flex items-center border-2 border-[#E83225] text-[#E83225] hover:bg-[#E83225] hover:text-white font-semibold text-xs md:text-sm px-4 py-2 rounded-md transition-all duration-200 shadow-sm"
            >
              Report an Issue
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-[#102044] rounded-md focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION DRAWER */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('home')}
                className="w-full text-left py-2.5 px-3 rounded-md font-semibold text-[#102044] hover:bg-gray-50 flex items-center justify-between"
              >
                <span>Home</span>
                {currentView === 'home' && <span className="w-2 h-2 rounded-full bg-[#E83225]" />}
              </button>
              <div className="py-1 border-y border-gray-100 my-1 bg-gray-50/70 rounded-md">
                <div className="text-[10px] uppercase font-bold text-gray-400 px-3 py-1">About Us Pages</div>
                <button
                  onClick={() => handleNavClick('about-executive')}
                  className={`w-full text-left py-2 px-3 text-xs font-semibold rounded flex items-center justify-between ${
                    currentView === 'about-executive' ? 'text-[#E83225] bg-red-50' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>Executive Chairman & Council</span>
                  {currentView === 'about-executive' && <span className="w-1.5 h-1.5 rounded-full bg-[#E83225]" />}
                </button>
                <button
                  onClick={() => handleNavClick('about-vision')}
                  className={`w-full text-left py-2 px-3 text-xs font-semibold rounded flex items-center justify-between ${
                    currentView === 'about-vision' ? 'text-[#E83225] bg-red-50' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>Vision, Mission & Values</span>
                  {currentView === 'about-vision' && <span className="w-1.5 h-1.5 rounded-full bg-[#E83225]" />}
                </button>
                <button
                  onClick={() => handleNavClick('about-wards')}
                  className={`w-full text-left py-2 px-3 text-xs font-semibold rounded flex items-center justify-between ${
                    currentView === 'about-wards' ? 'text-[#E83225] bg-red-50' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>Council Wards & Demographics</span>
                  {currentView === 'about-wards' && <span className="w-1.5 h-1.5 rounded-full bg-[#E83225]" />}
                </button>
              </div>
              <div className="py-1 border-b border-gray-100 mb-1 bg-gray-50/70 rounded-md">
                <div className="flex items-center justify-between px-3 py-1">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Departments (9)</span>
                  <button
                    onClick={() => handleNavClick('departments')}
                    className="text-[10px] font-bold text-[#E83225] hover:underline"
                  >
                    Directory →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1 px-2 pb-1.5">
                  {departmentsData.map((dept) => {
                    const isActiveDept = currentView === `department:${dept.slug || dept.id}`;
                    return (
                      <button
                        key={dept.id}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onSelectDepartment(dept);
                        }}
                        className={`text-left py-1.5 px-2 text-[11px] font-semibold rounded truncate ${
                          isActiveDept ? 'text-[#E83225] bg-red-50' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {dept.name}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                onClick={() => handleNavClick('projects', 'projects-section')}
                className="w-full text-left py-2.5 px-3 rounded-md font-medium text-gray-700 hover:bg-gray-50"
              >
                Our Projects
              </button>
              <button
                onClick={() => handleNavClick('news', 'news-section')}
                className="w-full text-left py-2.5 px-3 rounded-md font-medium text-gray-700 hover:bg-gray-50"
              >
                Latest News & Events
              </button>
              <button
                onClick={() => handleNavClick('contact', 'contact-section')}
                className="w-full text-left py-2.5 px-3 rounded-md font-medium text-gray-700 hover:bg-gray-50"
              >
                Contact & Council Secretariat
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReportModal();
                }}
                className="w-full text-center border-2 border-[#E83225] text-[#E83225] font-semibold py-2.5 rounded-md hover:bg-[#E83225] hover:text-white transition"
              >
                Report an Issue
              </button>
              <a
                href={`tel:${councilInfo.phone}`}
                className="text-center text-xs text-gray-600 py-1 font-medium flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#E83225]" />
                Call Secretariat: {councilInfo.phone}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
