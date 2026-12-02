import React, { useState } from 'react';
import { 
  Search, 
  Briefcase, 
  Users, 
  Code2, 
  Server, 
  CreditCard, 
  Boxes, 
  TrendingUp, 
  MapPin, 
  ArrowRight
} from 'lucide-react';
import { Employee } from '../../types/hrms';
import { DEPARTMENT_METADATA } from '../../data/mockData';

interface DesignationsViewProps {
  employees: Employee[];
  onSelectDepartment: (dept: string) => void;
}

interface DesignationInfo {
  title: string;
  count: number;
}

const DEPARTMENT_DESIGNATION_MAP: Record<string, { icon: any; titles: DesignationInfo[] }> = {
  'Engineering': {
    icon: Code2,
    titles: [
      { title: 'Senior Frontend Architect', count: 1 },
      { title: 'Software Development Engineer II', count: 1 },
      { title: 'Full Stack Developer', count: 1 },
      { title: 'Cloud & Infrastructure Specialist', count: 1 }
    ]
  },
  'IT & Infrastructure': {
    icon: Server,
    titles: [
      { title: 'Cloud & DevOps Engineer', count: 1 },
      { title: 'IT Systems Administrator', count: 1 },
      { title: 'Network Security Lead', count: 1 },
      { title: 'IT Helpdesk Specialist', count: 1 }
    ]
  },
  'Finance & Accounts': {
    icon: CreditCard,
    titles: [
      { title: 'Accounts Controller', count: 1 },
      { title: 'Senior Payroll Specialist', count: 1 },
      { title: 'Accounts Analyst', count: 2 },
      { title: 'Auditor & Compliance Specialist', count: 1 }
    ]
  },
  'Operations & Logistics': {
    icon: Boxes,
    titles: [
      { title: 'Operations Manager', count: 1 },
      { title: 'Operations Associate', count: 1 },
      { title: 'Facilities Coordinator', count: 2 },
      { title: 'Logistics Supervisor', count: 1 }
    ]
  },
  'Sales & Marketing': {
    icon: TrendingUp,
    titles: [
      { title: 'Enterprise Sales Lead', count: 1 },
      { title: 'Marketing Specialist', count: 1 },
      { title: 'Business Development Exec', count: 2 },
      { title: 'Brand & Creative Designer', count: 1 }
    ]
  },
  'GIS & Mapping': {
    icon: MapPin,
    titles: [
      { title: 'Lead GIS Analyst', count: 1 },
      { title: 'GIS Data Specialist', count: 1 },
      { title: 'Remote Sensing Specialist', count: 2 },
      { title: 'Cartographer', count: 1 }
    ]
  },
  'Human Resources': {
    icon: Users,
    titles: [
      { title: 'HR Business Partner', count: 1 },
      { title: 'Talent Acquisition Specialist', count: 1 },
      { title: 'People Experience Lead', count: 1 },
      { title: 'HR Compliance Officer', count: 1 }
    ]
  }
};

export const DesignationsView: React.FC<DesignationsViewProps> = ({
  employees,
  onSelectDepartment
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#071A3D] flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-[#155EEF]" />
            Job Architecture & Role Taxonomy
          </h1>
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[260px]">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#155EEF]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search designations..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-[#071A3D] placeholder-[#071A3D] focus:outline-none focus:border-[#155EEF]"
          />
        </div>
      </div>

      {/* Compact Horizontal Rows Table */}
      <div className="overflow-hidden rounded-xl bg-white border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-white text-[#071A3D] font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Total Titles</th>
                <th className="py-3 px-4">Designation Breakdown</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[#071A3D]">
              {Object.entries(DEPARTMENT_DESIGNATION_MAP).map(([dept, data]) => {
                const Icon = data.icon;
                const filteredTitles = data.titles.filter(t => 
                  t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  dept.toLowerCase().includes(searchTerm.toLowerCase())
                );

                if (filteredTitles.length === 0 && searchTerm) return null;

                const deptEmployees = employees.filter(e => e.department === dept);

                return (
                  <tr
                    key={dept}
                    onClick={() => onSelectDepartment(dept)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectDepartment(dept);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className="hover:bg-white transition cursor-pointer group focus:outline-none focus:bg-white"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg border border-slate-200 bg-white text-[#155EEF] shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-[#071A3D] group-hover:text-[#155EEF] transition-colors block">
                            {dept}
                          </span>
                          <span className="text-[10px] text-[#071A3D]">
                            {deptEmployees.length} Active Staff
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-[#071A3D]">
                      {data.titles.length} Standard Titles
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1.5 max-w-xl">
                        {filteredTitles.map((t) => (
                          <span
                            key={t.title}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white border border-slate-200 text-[#071A3D]"
                          >
                            <span>{t.title}</span>
                            <span className="font-bold text-[#155EEF]">({t.count})</span>
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectDepartment(dept);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#155EEF] hover:bg-[#155EEF] hover:text-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] transition cursor-pointer"
                      >
                        <span>View Staff</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
