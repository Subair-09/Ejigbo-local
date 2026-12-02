import React from 'react';
import DepartmentPageTemplate from './DepartmentPageTemplate';
import { getDepartmentBySlug } from '../../data/departmentsPortalData';

export default function PlanningBudgeting({ onNavigate, onOpenReportModal }) {
  const department = getDepartmentBySlug('planning-budgeting');
  return (
    <DepartmentPageTemplate
      department={department}
      onNavigate={onNavigate}
      onOpenReportModal={onOpenReportModal}
    />
  );
}
