import React from 'react';
import DepartmentPageTemplate from './DepartmentPageTemplate';
import { getDepartmentBySlug } from '../../data/departmentsPortalData';

export default function Agriculture({ onNavigate, onOpenReportModal }) {
  const department = getDepartmentBySlug('agriculture');
  return (
    <DepartmentPageTemplate
      department={department}
      onNavigate={onNavigate}
      onOpenReportModal={onOpenReportModal}
    />
  );
}
