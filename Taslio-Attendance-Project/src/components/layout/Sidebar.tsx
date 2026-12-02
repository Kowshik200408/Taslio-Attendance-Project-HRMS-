import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  FileText, 
  Clock, 
  CheckSquare, 
  CreditCard, 
  MapPin, 
  FileCode2, 
  ChevronLeft, 
  ChevronRight, 
  Briefcase, 
  CalendarDays, 
  CalendarRange,
  FolderKanban 
} from 'lucide-react';
import { UserRole } from '../../types/hrms';
import { TaslioLogo } from '../common/TaslioLogo';

export type ActiveTab = 
  | 'dashboard' 
  | 'employees' 
  | 'projects' 
  | 'designations' 
  | 'kyc' 
  | 'letters' 
  | 'roster'
  | 'attendance' 
  | 'daily-muster' 
  | 'approvals' 
  | 'payroll' 
  | 'geofence' 
  | 'audit' 
  | 'my-payslips' 
  | 'my-documents';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  currentRole: UserRole;
  employeeCount?: number;
  pendingKycCount: number;
  pendingApprovalsCount: number;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onLogout?: () => void;
}

interface NavItem {
  id: ActiveTab;
  getLabel: (role: UserRole) => string;
  icon: any;
  getBadge?: (counts: { employeeCount?: number; pendingKycCount: number; pendingApprovalsCount: number }) => string | undefined;
  badgeColor?: string;
  roles: UserRole[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  currentRole,
  employeeCount,
  pendingKycCount,
  pendingApprovalsCount,
  isCollapsed,
  onToggleCollapse
}) => {
  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      getLabel: (role) =>
        role === 'SUPER_ADMIN'
          ? 'Executive Command'
          : role === 'HR_ADMIN'
          ? 'HR Operations Hub'
          : role === 'FINANCE'
          ? 'Accounts & Payroll Hub'
          : role === 'MANAGER'
          ? 'Team Manager Hub'
          : 'Employee Self-Service',
      icon: LayoutDashboard,
      roles: ['SUPER_ADMIN', 'HR_ADMIN', 'FINANCE', 'MANAGER', 'EMPLOYEE'],
    },
    {
      id: 'employees',
      getLabel: () => 'Departments & Employees',
      icon: Users,
      roles: ['SUPER_ADMIN', 'HR_ADMIN'],
    },
    {
      id: 'projects',
      getLabel: () => 'Projects & Staffing',
      icon: FolderKanban,
      roles: ['SUPER_ADMIN', 'HR_ADMIN', 'MANAGER'],
    },
    {
      id: 'designations',
      getLabel: () => 'Job Architecture',
      icon: Briefcase,
      roles: ['SUPER_ADMIN', 'HR_ADMIN'],
    },
    {
      id: 'kyc',
      getLabel: () => 'Statutory KYC',
      icon: ShieldCheck,
      getBadge: ({ pendingKycCount: count }) => (count > 0 ? `${count}` : undefined),
      badgeColor: 'bg-[#00A8FF] text-white border border-[#00A8FF]',
      roles: ['SUPER_ADMIN', 'HR_ADMIN'],
    },
    {
      id: 'letters',
      getLabel: (role) => (role === 'EMPLOYEE' ? 'My Official Letters' : 'Document Engine'),
      icon: FileText,
      roles: ['SUPER_ADMIN', 'HR_ADMIN', 'EMPLOYEE'],
    },
    {
      id: 'roster',
      getLabel: () => 'Roster',
      icon: CalendarRange,
      roles: ['SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'EMPLOYEE'],
    },
    {
      id: 'attendance',
      getLabel: (role) =>
        role === 'EMPLOYEE'
          ? 'My Attendance Telemetry'
          : role === 'MANAGER'
          ? 'Team Telemetry'
          : 'Attendance Telemetry',
      icon: Clock,
      roles: ['SUPER_ADMIN', 'HR_ADMIN', 'FINANCE', 'MANAGER', 'EMPLOYEE'],
    },
    {
      id: 'daily-muster',
      getLabel: () => 'Muster Roll Ledger',
      icon: CalendarDays,
      roles: ['SUPER_ADMIN', 'HR_ADMIN'],
    },
    {
      id: 'approvals',
      getLabel: (role) => (role === 'MANAGER' ? 'Team Approvals' : 'Regularization & Approvals'),
      icon: CheckSquare,
      getBadge: ({ pendingApprovalsCount: count }) =>
        count > 0 ? `${count}` : undefined,
      badgeColor: 'bg-[#00A8FF] text-white border border-[#00A8FF]',
      roles: ['SUPER_ADMIN', 'HR_ADMIN', 'MANAGER'],
    },
    {
      id: 'geofence',
      getLabel: () => 'Terminal & Geofence',
      icon: MapPin,
      roles: ['SUPER_ADMIN'],
    },
    {
      id: 'payroll',
      getLabel: (role) => (role === 'EMPLOYEE' ? 'My Salary & Payslips' : 'Payroll Processing'),
      icon: CreditCard,
      roles: ['SUPER_ADMIN', 'HR_ADMIN', 'FINANCE', 'EMPLOYEE'],
    },
    {
      id: 'audit',
      getLabel: () => 'Audit & Governance',
      icon: FileCode2,
      roles: ['SUPER_ADMIN'],
    },
  ];

  return (
    <aside 
      className={`fixed left-0 top-0 bottom-0 z-40 flex flex-col bg-[#071A3D] text-white border-r border-[#071A3D] transition-all duration-300 ease-in-out select-none ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      {isCollapsed ? (
        <div className="h-16 flex items-center justify-center relative border-b border-[#071A3D] shrink-0">
          <button
            onClick={onToggleCollapse}
            className="group relative flex items-center justify-center p-1 rounded-xl hover:bg-[#071A3D] hover:ring-1 hover:ring-[#00A8FF] transition cursor-pointer"
            title="Click to expand sidebar"
            aria-label="Expand sidebar"
          >
            <TaslioLogo isCollapsed={true} currentRole={currentRole} variant="white" />
            <span className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-[#071A3D] border border-[#00A8FF] text-white group-hover:text-[#00A8FF] transition">
              <ChevronRight className="w-3 h-3" />
            </span>
          </button>
        </div>
      ) : (
        <div className="h-16 flex items-center justify-between px-3.5 border-b border-[#071A3D] shrink-0">
          <TaslioLogo isCollapsed={false} currentRole={currentRole} variant="white" />
          <button 
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg text-white hover:text-[#00A8FF] border border-[#00A8FF] transition shrink-0 ml-1 cursor-pointer"
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Items (Single Unified List) */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {navItems
          .filter(item => item.roles.includes(currentRole))
          .map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const label = item.getLabel(currentRole);
            const badge = item.getBadge
              ? item.getBadge({ employeeCount, pendingKycCount, pendingApprovalsCount })
              : undefined;

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                title={isCollapsed ? label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative cursor-pointer ${
                  isActive
                    ? 'bg-[#155EEF] text-white border border-[#155EEF]'
                    : 'text-white hover:text-white hover:bg-[#071A3D] hover:border-[#00A8FF] border border-transparent'
                }`}
              >
                <Icon
                  className="w-4 h-4 shrink-0 text-white"
                />

                {!isCollapsed && <span className="flex-1 text-left truncate text-white">{label}</span>}

                {!isCollapsed && badge && (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      item.badgeColor || 'bg-[#00A8FF] text-white border border-[#00A8FF]'
                    }`}
                  >
                    {badge}
                  </span>
                )}

                {/* Active Indicator Bar on left */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r bg-[#00A8FF]" />
                )}
              </button>
            );
          })}
      </div>
    </aside>
  );
};
