import React from 'react';
import DepartmentPageTemplate from './DepartmentPageTemplate';
import { getDepartmentBySlug } from '../../data/departmentsPortalData';

export default function Administration({ onNavigate, onOpenReportModal }) {
  const department = getDepartmentBySlug('administration');
  return (
    <DepartmentPageTemplate
      department={department}
      onNavigate={onNavigate}
      onOpenReportModal={onOpenReportModal}
    />
  );
}
