import React from 'react';
import { CheckCircle2, Clock, AlertCircle, FileText, Building2, Calendar } from 'lucide-react';

interface BadgeProps {
  status: string;
  className?: string;
}

export const StatusBadge: React.FC<BadgeProps> = ({ status, className = '' }) => {
  const getIcon = (val: string) => {
    switch (val.toLowerCase()) {
      case 'present':
      case 'active':
      case 'verified':
      case 'approved':
      case 'confirmed':
      case 'locked':
        return <CheckCircle2 className="w-3.5 h-3.5 text-[#155EEF] shrink-0 mr-1" />;
      case 'late':
      case 'under review':
      case 'probation':
      case 'hr review':
      case 'finance review':
      case 'pending':
        return <Clock className="w-3.5 h-3.5 text-[#155EEF] shrink-0 mr-1" />;
      case 'wfh':
      case 'hybrid':
        return <Building2 className="w-3.5 h-3.5 text-[#155EEF] shrink-0 mr-1" />;
      case 'absent':
      case 'single day absent':
      case 'rejected':
      case 'relieved':
      case 'notice period':
        return <AlertCircle className="w-3.5 h-3.5 text-[#071A3D] shrink-0 mr-1" />;
      case 'leave':
      case 'long leave':
      case 'on leave':
        return <Calendar className="w-3.5 h-3.5 text-[#155EEF] shrink-0 mr-1" />;
      case 'calculated':
      case 'candidate':
      case 'draft':
      case 'submitted':
      default:
        return <FileText className="w-3.5 h-3.5 text-[#155EEF] shrink-0 mr-1" />;
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white text-[#071A3D] border border-slate-200 ${className}`}>
      {getIcon(status)}
      <span>{status}</span>
    </span>
  );
};
