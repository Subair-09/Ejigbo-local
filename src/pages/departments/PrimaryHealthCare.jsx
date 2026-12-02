import React from 'react';
import DepartmentPageTemplate from './DepartmentPageTemplate';
import { getDepartmentBySlug } from '../../data/departmentsPortalData';

export default function PrimaryHealthCare({ onNavigate, onOpenReportModal }) {
  const department = getDepartmentBySlug('primary-health-care');
  return (
    <DepartmentPageTemplate
      department={department}
      onNavigate={onNavigate}
      onOpenReportModal={onOpenReportModal}
    />
  );
}
