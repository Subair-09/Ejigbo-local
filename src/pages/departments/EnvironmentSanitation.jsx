import React from 'react';
import DepartmentPageTemplate from './DepartmentPageTemplate';
import { getDepartmentBySlug } from '../../data/departmentsPortalData';

export default function EnvironmentSanitation({ onNavigate, onOpenReportModal }) {
  const department = getDepartmentBySlug('environment-sanitation');
  return (
    <DepartmentPageTemplate
      department={department}
      onNavigate={onNavigate}
      onOpenReportModal={onOpenReportModal}
    />
  );
}
