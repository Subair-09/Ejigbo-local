import React from 'react';
import DepartmentHero from '../../components/departments/DepartmentHero';
import DepartmentProfile from '../../components/departments/DepartmentProfile';
import DepartmentOverview from '../../components/departments/DepartmentOverview';
import DepartmentResponsibilities from '../../components/departments/DepartmentResponsibilities';
import DepartmentServices from '../../components/departments/DepartmentServices';
import DepartmentStaff from '../../components/departments/DepartmentStaff';
import DepartmentProjects from '../../components/departments/DepartmentProjects';
import DepartmentContact from '../../components/departments/DepartmentContact';

export default function DepartmentPageTemplate({
  department,
  onNavigate,
  onOpenReportModal
}) {
  if (!department) return null;

  return (
    <div className="bg-white min-h-screen text-gray-800 animate-in fade-in duration-200">
      {/* 1. DEPARTMENT HERO BANNER */}
      <DepartmentHero department={department} onNavigate={onNavigate} />

      {/* 2. MAIN 3-COLUMN DEPARTMENT PROFILE SECTION */}
      <section className="py-12 md:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
            {/* LEFT COLUMN: Head of Department Profile (4 cols on desktop) */}
            <div className="lg:col-span-4">
              <DepartmentProfile hod={department.hod} />
            </div>

            {/* MIDDLE COLUMN: About the Department & Our Mandate (4 cols on desktop) */}
            <div className="lg:col-span-4">
              <DepartmentOverview
                aboutParagraphs={department.aboutParagraphs}
                mandate={department.mandate}
              />
            </div>

            {/* RIGHT COLUMN: Key Responsibilities Light-Blue Card (4 cols on desktop) */}
            <div className="lg:col-span-4">
              <DepartmentResponsibilities
                responsibilities={department.responsibilities}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES SECTION */}
      <DepartmentServices
        servicesSubtitle={department.servicesSubtitle}
        services={department.services}
      />

      {/* 4. MEET OUR TEAM SECTION */}
      <DepartmentStaff
        teamIntro={department.teamIntro}
        staff={department.staff}
      />

      {/* 5. ACTIVITIES & PROJECTS SECTION */}
      <DepartmentProjects
        departmentName={department.heroTitle}
        activitiesSubtitle={department.activitiesSubtitle}
        activities={department.activities}
      />

      {/* 6. CONTACT DEPARTMENT DARK NAVY BANNER */}
      <DepartmentContact
        contactSection={department.contactSection}
        heroImage={department.heroImage}
        onSendMessage={() => onOpenReportModal && onOpenReportModal(department)}
      />
    </div>
  );
}
