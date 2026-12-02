import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ChairmanSection from './components/ChairmanSection';
import DepartmentsSection from './components/DepartmentsSection';
import ProjectsSection from './components/ProjectsSection';
import NewsSection from './components/NewsSection';
import PublicServicesBanner from './components/PublicServicesBanner';
import Footer from './components/Footer';

// Modals
import DepartmentDetailModal from './components/modals/DepartmentDetailModal';
import ProjectDetailModal from './components/modals/ProjectDetailModal';
import AdminProjectModal from './components/modals/AdminProjectModal';
import NewsDetailModal from './components/modals/NewsDetailModal';
import ReportIssueModal from './components/modals/ReportIssueModal';
import SearchModal from './components/modals/SearchModal';
import ChairmanDetailModal from './components/modals/ChairmanDetailModal';
import PillarDetailModal from './components/modals/PillarDetailModal';
import PrivacyFaqModal from './components/modals/PrivacyFaqModal';

// Dedicated Sub-views
import ExecutiveChairmanView from './components/views/ExecutiveChairmanView';
import VisionMissionValuesView from './components/views/VisionMissionValuesView';
import CouncilWardsDemographicsView from './components/views/CouncilWardsDemographicsView';
import AboutView from './components/views/AboutView';
import DepartmentsView from './components/views/DepartmentsView';
import ProjectsView from './components/views/ProjectsView';
import NewsView from './components/views/NewsView';
import ContactView from './components/views/ContactView';

// Complete Departments Portal Pages
import {
  Administration,
  Finance,
  Agriculture,
  CommunityDevelopment,
  PlanningBudgeting,
  PrimaryHealthCare,
  TownPlanning,
  EnvironmentSanitation,
  Works
} from './pages/departments';

// Initial Data
import { initialProjectsData } from './data/ejigboData';
import { getDepartmentBySlug } from './data/departmentsPortalData';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [projects, setProjects] = useState(initialProjectsData);

  // Modals state
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedNews, setSelectedNews] = useState(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportModalType, setReportModalType] = useState('complaint');
  const [reportTargetDept, setReportTargetDept] = useState(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [adminProjectModalOpen, setAdminProjectModalOpen] = useState(false);
  const [chairmanModalOpen, setChairmanModalOpen] = useState(false);
  const [pillarModal, setPillarModal] = useState(null);
  const [privacyFaqModal, setPrivacyFaqModal] = useState(null);

  // Synchronize route with pathname or hash
  useEffect(() => {
    const handleLocation = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const combined = hash || path;

      if (combined.includes('executive-chairman')) {
        setCurrentView('about-executive');
      } else if (combined.includes('vision-mission')) {
        setCurrentView('about-vision');
      } else if (combined.includes('council-wards') || combined.includes('demographics')) {
        setCurrentView('about-wards');
      } else if (combined.includes('/departments/')) {
        const rawSlug = combined.split('/departments/')[1].split(/[?#]/)[0].replace(/\/+$/, '');
        const matched = getDepartmentBySlug(rawSlug);
        if (matched) {
          setCurrentView(`department:${matched.slug}`);
        } else {
          setCurrentView('departments');
        }
      } else if (combined === '#/departments' || combined === '/departments' || combined === '#/departments/' || combined === '/departments/') {
        setCurrentView('departments');
      } else if (combined === '#/projects' || combined === '/projects') {
        setCurrentView('projects');
      } else if (combined === '#/news' || combined === '/news') {
        setCurrentView('news');
      } else if (combined === '#/events' || combined === '/events') {
        setCurrentView('events');
      } else if (combined === '#/contact' || combined === '/contact') {
        setCurrentView('contact');
      } else if (combined === '#/vacancies' || combined === '/vacancies') {
        setCurrentView('vacancies');
      } else if (combined === '#/' || combined === '/' || combined === '') {
        setCurrentView('home');
      }
    };

    handleLocation();
    window.addEventListener('popstate', handleLocation);
    window.addEventListener('hashchange', handleLocation);
    return () => {
      window.removeEventListener('popstate', handleLocation);
      window.removeEventListener('hashchange', handleLocation);
    };
  }, []);

  const handleNavigate = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (view === 'about-executive') {
      window.history.pushState({}, '', '#/about-us/executive-chairman-council');
    } else if (view === 'about-vision') {
      window.history.pushState({}, '', '#/about-us/vision-mission-values');
    } else if (view === 'about-wards') {
      window.history.pushState({}, '', '#/about-us/council-wards-demographics');
    } else if (view === 'departments') {
      window.history.pushState({}, '', '#/departments');
    } else if (view.startsWith('department:')) {
      const slug = view.replace('department:', '');
      window.history.pushState({}, '', `#/departments/${slug}`);
    } else if (['projects', 'news', 'events', 'contact', 'vacancies'].includes(view)) {
      window.history.pushState({}, '', `#/${view}`);
    } else if (view === 'home') {
      window.history.pushState({}, '', '#/');
    }
  };

  const handleOpenDepartmentPage = (dept) => {
    const slug = dept?.slug || dept?.id;
    if (slug) {
      handleNavigate(`department:${slug}`);
    } else {
      handleNavigate('departments');
    }
  };

  const handleOpenDepartmentMessage = (dept) => {
    setReportTargetDept(dept?.heroTitle || dept?.name || null);
    setReportModalType('assistance');
    setReportModalOpen(true);
  };

  // Scroll to section helper
  const scrollToSection = (sectionId) => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSaveProject = (newProj) => {
    setProjects([newProj, ...projects]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800 antialiased selection:bg-[#E83225] selection:text-white">
      {/* STICKY HEADER & TOP BAR */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleNavigate}
        onOpenReportModal={() => {
          setReportTargetDept(null);
          setReportModalType('complaint');
          setReportModalOpen(true);
        }}
        onOpenSearchModal={() => setSearchModalOpen(true)}
        onSelectDepartment={handleOpenDepartmentPage}
        onSelectSection={scrollToSection}
      />

      {/* MAIN CONTENT VIEW ROUTING */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            {/* HERO SECTION */}
            <Hero
              onExploreDepartments={() => scrollToSection('departments-section')}
              onExploreProjects={() => scrollToSection('projects-section')}
            />

            {/* CHAIRMAN'S WELCOME & 4 PILLARS */}
            <ChairmanSection
              onOpenChairmanModal={() => setChairmanModalOpen(true)}
              onOpenPillarModal={(pillar) => setPillarModal(pillar)}
              onExploreLeadership={() => handleNavigate('about-executive')}
            />

            {/* DEPARTMENTS SECTION (3x3 Grid) */}
            <DepartmentsSection
              onSelectDepartment={handleOpenDepartmentPage}
            />

            {/* PROJECTS SHOWCASE (4 Cards with bottom overlay & red arrow) */}
            <ProjectsSection
              projects={projects}
              onSelectProject={(proj) => setSelectedProject(proj)}
              onOpenAdminProjectModal={() => setAdminProjectModalOpen(true)}
            />

            {/* LATEST NEWS & EVENTS */}
            <NewsSection
              onSelectNews={(news) => setSelectedNews(news)}
            />

            {/* PUBLIC SERVICES DARK NAVY BANNER */}
            <PublicServicesBanner
              onSubmitComplaint={() => {
                setReportModalType('complaint');
                setReportModalOpen(true);
              }}
              onRequestAssistance={() => {
                setReportModalType('assistance');
                setReportModalOpen(true);
              }}
              onContactDepartments={() => scrollToSection('departments-section')}
            />
          </>
        )}

        {/* PAGE ONE: EXECUTIVE CHAIRMAN & COUNCIL */}
        {(currentView === 'about' || currentView === 'about-executive') && (
          <ExecutiveChairmanView
            onNavigate={handleNavigate}
            onOpenChairmanModal={() => setChairmanModalOpen(true)}
          />
        )}

        {/* PAGE TWO: VISION, MISSION & VALUES */}
        {currentView === 'about-vision' && (
          <VisionMissionValuesView
            onNavigate={handleNavigate}
          />
        )}

        {/* PAGE THREE: COUNCIL WARDS & DEMOGRAPHICS */}
        {currentView === 'about-wards' && (
          <CouncilWardsDemographicsView
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'departments' && (
          <DepartmentsView onNavigate={handleNavigate} />
        )}

        {currentView === 'department:administration' && (
          <Administration
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}
        {currentView === 'department:finance' && (
          <Finance
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}
        {currentView === 'department:agriculture' && (
          <Agriculture
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}
        {currentView === 'department:community-development' && (
          <CommunityDevelopment
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}
        {currentView === 'department:planning-budgeting' && (
          <PlanningBudgeting
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}
        {currentView === 'department:primary-health-care' && (
          <PrimaryHealthCare
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}
        {currentView === 'department:town-planning' && (
          <TownPlanning
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}
        {currentView === 'department:environment-sanitation' && (
          <EnvironmentSanitation
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}
        {currentView === 'department:works' && (
          <Works
            onNavigate={handleNavigate}
            onOpenReportModal={handleOpenDepartmentMessage}
          />
        )}

        {currentView === 'projects' && (
          <ProjectsView
            projects={projects}
            onSelectProject={(proj) => setSelectedProject(proj)}
            onOpenAdminProjectModal={() => setAdminProjectModalOpen(true)}
          />
        )}

        {currentView === 'news' && (
          <NewsView
            onSelectNews={(news) => setSelectedNews(news)}
          />
        )}

        {currentView === 'events' && (
          <NewsView
            onSelectNews={(news) => setSelectedNews(news)}
          />
        )}

        {currentView === 'contact' && (
          <ContactView
            onOpenReportModal={() => {
              setReportModalType('complaint');
              setReportModalOpen(true);
            }}
          />
        )}

        {currentView === 'vacancies' && (
          <div className="py-20 max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-3xl font-extrabold text-[#102044] mb-3">
              Council Careers & Vacancies
            </h1>
            <p className="text-gray-500 text-sm mb-8">
              Official civil service recruitments and ad-hoc job opportunities for Ejigbo residents.
            </p>
            <div className="bg-[#F4F6FA] p-8 rounded-2xl border border-gray-200">
              <p className="text-gray-600 text-sm">
                There are currently no active public vacancies. Upcoming recruitment announcements will be published through the Administration Department and official press statements.
              </p>
              <button
                onClick={() => handleNavigate('home')}
                className="mt-6 bg-[#102044] text-white px-5 py-2.5 rounded-lg text-xs font-semibold"
              >
                Return to Home
              </button>
            </div>
          </div>
        )}
      </main>

      {/* 5-COLUMN DARK NAVY FOOTER */}
      <Footer
        onNavigate={handleNavigate}
        onOpenReportModal={() => {
          setReportModalType('complaint');
          setReportModalOpen(true);
        }}
        onOpenPrivacyModal={() => setPrivacyFaqModal('privacy')}
        onOpenFaqModal={() => setPrivacyFaqModal('faq')}
      />

      {/* MODALS */}
      <DepartmentDetailModal
        department={selectedDepartment}
        onClose={() => setSelectedDepartment(null)}
        onOpenReportModal={() => {
          setReportModalType('complaint');
          setReportModalOpen(true);
        }}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AdminProjectModal
        projects={projects}
        onSaveProject={handleSaveProject}
        onClose={() => setAdminProjectModalOpen(false)}
        isOpen={adminProjectModalOpen}
      />

      <NewsDetailModal
        news={selectedNews}
        onClose={() => setSelectedNews(null)}
      />

      <ReportIssueModal
        isOpen={reportModalOpen}
        initialType={reportModalType}
        targetDepartment={reportTargetDept}
        onClose={() => {
          setReportModalOpen(false);
          setReportTargetDept(null);
        }}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        projects={projects}
        onSelectDepartment={handleOpenDepartmentPage}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onSelectNews={(news) => setSelectedNews(news)}
      />

      <ChairmanDetailModal
        isOpen={chairmanModalOpen}
        onClose={() => setChairmanModalOpen(false)}
      />

      <PillarDetailModal
        pillar={pillarModal}
        onClose={() => setPillarModal(null)}
      />

      <PrivacyFaqModal
        mode={privacyFaqModal}
        onClose={() => setPrivacyFaqModal(null)}
      />
    </div>
  );
}
