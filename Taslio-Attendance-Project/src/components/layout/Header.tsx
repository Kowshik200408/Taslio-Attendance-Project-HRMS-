import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Search, 
  Bell, 
  Shield, 
  UserCheck, 
  Briefcase, 
  Coins, 
  CheckCircle2, 
  AlertCircle, 
  LogOut, 
  ChevronDown, 
  Mail, 
  Building2, 
  MapPin, 
  Phone, 
  Clock, 
  BadgeCheck,
  CalendarDays,
  ArrowRight,
  FolderKanban,
  FileText,
  CheckSquare,
  CreditCard,
  Users,
  LayoutDashboard,
  CalendarRange,
  ChevronRight,
  FileCode2,
  ShieldCheck,
  Check,
  X,
  Trash2,
  RotateCcw
} from 'lucide-react';
import { UserRole, Employee } from '../../types/hrms';
import { ActiveTab } from '../layout/Sidebar';
import { resetAppStorage } from '../../utils/storage';

interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  roles: UserRole[];
  tab: ActiveTab;
  actionText: string;
  iconType: 'alert' | 'check' | 'clock' | 'calendar';
  read: boolean;
}

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-kyc',
    title: 'New KYC Document Uploaded',
    message: 'Kavya Nair submitted Aadhaar for verification.',
    time: '10m ago',
    roles: ['SUPER_ADMIN', 'HR_ADMIN', 'HR_EXECUTIVE'],
    tab: 'kyc',
    actionText: 'Review in KYC Desk',
    iconType: 'alert',
    read: false
  },
  {
    id: 'notif-payroll-admin',
    title: 'September Payroll Calculated',
    message: '142 payslips ready for HR & Accounts review.',
    time: '2h ago',
    roles: ['SUPER_ADMIN', 'HR_ADMIN', 'HR_EXECUTIVE'],
    tab: 'payroll',
    actionText: 'Open Payroll Processing',
    iconType: 'check',
    read: false
  },
  {
    id: 'notif-payroll-emp',
    title: 'September Payslip Released',
    message: 'Your official salary slip is ready for download.',
    time: '2h ago',
    roles: ['EMPLOYEE'],
    tab: 'my-payslips',
    actionText: 'View My Payslip',
    iconType: 'check',
    read: false
  },
  {
    id: 'notif-payroll-fin',
    title: 'September Payroll Ready for Disbursement',
    message: '142 payslips verified for direct bank transfer.',
    time: '2h ago',
    roles: ['FINANCE'],
    tab: 'payroll',
    actionText: 'Disburse Payroll',
    iconType: 'check',
    read: false
  },
  {
    id: 'notif-approvals-admin',
    title: 'Attendance Regularization Pending',
    message: '2 WFH & biometric requests awaiting approval.',
    time: '4h ago',
    roles: ['SUPER_ADMIN', 'HR_ADMIN', 'MANAGER'],
    tab: 'approvals',
    actionText: 'Review Approvals Queue',
    iconType: 'clock',
    read: false
  },
  {
    id: 'notif-roster-admin',
    title: 'October Roster Published',
    message: 'Weekly shift rotations & holiday calendars published.',
    time: '1d ago',
    roles: ['SUPER_ADMIN', 'HR_ADMIN', 'HR_EXECUTIVE', 'MANAGER'],
    tab: 'roster',
    actionText: 'Open Roster Matrix',
    iconType: 'calendar',
    read: false
  },
  {
    id: 'notif-roster-emp',
    title: 'October Shift Schedule Assigned',
    message: 'Check your assigned shifts and company festival holidays.',
    time: '1d ago',
    roles: ['EMPLOYEE'],
    tab: 'roster',
    actionText: 'Check My Schedule',
    iconType: 'calendar',
    read: false
  },
  {
    id: 'notif-leave-emp',
    title: 'Annual Leave Request Approved',
    message: 'Privilege Leave (24–28 Sep) approved by Madhu Saranya.',
    time: '2d ago',
    roles: ['EMPLOYEE'],
    tab: 'attendance',
    actionText: 'View Leave Details',
    iconType: 'check',
    read: false
  }
];

interface HeaderProps {
  currentRole: UserRole;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  unreadNotificationsCount?: number;
  onLogout?: () => void;
  onNavigate?: (tab: ActiveTab) => void;
  employees?: Employee[];
  onSelectEmployee?: (emp: Employee) => void;
  currentUser?: Employee;
  onRoleChange?: (newRole: UserRole) => void;
}

interface UserProfileDetails {
  name: string;
  designation: string;
  avatar: string;
  empId: string;
  email: string;
  phone: string;
  department: string;
  location: string;
  shift: string;
  employmentType: string;
  status: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  searchQuery,
  onSearchChange,
  unreadNotificationsCount,
  onLogout,
  onNavigate,
  employees = [],
  onSelectEmployee,
  currentUser,
  onRoleChange
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Filter notifications strictly relevant to the active role
  const roleNotifications = useMemo(() => {
    return notifications.filter(n => n.roles.includes(currentRole));
  }, [notifications, currentRole]);

  // Total active message count for the active role (strictly synchronized 1:1 with message box)
  const roleMessageCount = roleNotifications.length;

  // Clear all notifications for the current role
  const handleClearAll = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const roleIds = new Set(roleNotifications.map(n => n.id));
    setNotifications(prev => prev.filter(n => !roleIds.has(n.id)));
  };

  // Dismiss / clear an individual notification so it disappears immediately
  const handleDismiss = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Clicking/viewing a notification: message disappears from box, badge decrements, and user is navigated
  const handleNotificationClick = (item: AppNotification) => {
    setNotifications(prev => prev.filter(n => n.id !== item.id));
    if (onNavigate) {
      onNavigate(item.tab);
    }
    setShowNotifications(false);
  };

  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (profileRef.current && !profileRef.current.contains(target)) {
        setShowProfileDropdown(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(target)) {
        setShowNotifications(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, []);

  const roleConfig: Record<UserRole, { label: string; bg: string; text: string; icon: React.ReactNode }> = {
    SUPER_ADMIN: {
      label: 'Super Admin',
      bg: 'bg-white border-[#00A8FF]',
      text: 'text-[#071A3D]',
      icon: <Shield className="w-3.5 h-3.5 text-[#155EEF]" />
    },
    HR_ADMIN: {
      label: 'HR Admin',
      bg: 'bg-white border-[#00A8FF]',
      text: 'text-[#071A3D]',
      icon: <UserCheck className="w-3.5 h-3.5 text-[#155EEF]" />
    },
    HR_EXECUTIVE: {
      label: 'HR Executive',
      bg: 'bg-white border-[#00A8FF]',
      text: 'text-[#071A3D]',
      icon: <UserCheck className="w-3.5 h-3.5 text-[#155EEF]" />
    },
    FINANCE: {
      label: 'Accounts Lead',
      bg: 'bg-white border-[#00A8FF]',
      text: 'text-[#071A3D]',
      icon: <Coins className="w-3.5 h-3.5 text-[#155EEF]" />
    },
    MANAGER: {
      label: 'Dept Manager',
      bg: 'bg-white border-[#00A8FF]',
      text: 'text-[#071A3D]',
      icon: <Briefcase className="w-3.5 h-3.5 text-[#155EEF]" />
    },
    EMPLOYEE: {
      label: 'Employee View',
      bg: 'bg-white border-[#00A8FF]',
      text: 'text-[#071A3D]',
      icon: <UserCheck className="w-3.5 h-3.5 text-[#155EEF]" />
    }
  };

  const userProfiles: Record<UserRole, UserProfileDetails> = {
    SUPER_ADMIN: {
      name: 'Ashok',
      designation: 'Managing Director & Superior',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
      empId: 'TS-EXEC-001',
      email: 'superior@gmail.com',
      phone: '+91 98765 00001',
      department: 'Executive Directorate',
      location: 'Hyderabad HQ (Madhapur)',
      shift: 'Executive Schedule',
      employmentType: 'Full-Time (Executive)',
      status: 'Active • Superior Access'
    },
    HR_ADMIN: {
      name: 'Bhargavi',
      designation: 'HR Business Partner (Lead)',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      empId: 'TS-HR-001',
      email: 'hr@gmail.com',
      phone: '+91 98765 43210',
      department: 'People & Culture / HR Operations',
      location: 'Hyderabad HQ (Madhapur)',
      shift: 'Day Shift (09:30 AM - 06:30 PM)',
      employmentType: 'Full-Time (On-Site)',
      status: 'Active • HR Lead'
    },
    HR_EXECUTIVE: {
      name: 'Meera Nambiar',
      designation: 'HR Operations Executive',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      empId: 'TS-HR-002',
      email: 'meera@taslio.com',
      phone: '+91 98765 43211',
      department: 'Human Resources',
      location: 'Hyderabad HQ (Madhapur)',
      shift: 'Day Shift (09:30 AM - 06:30 PM)',
      employmentType: 'Full-Time (On-Site)',
      status: 'Active • Verified'
    },
    FINANCE: {
      name: 'Lokesh',
      designation: 'Accounts Controller & Lead',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
      empId: 'TS-ACC-001',
      email: 'finance@gmail.com',
      phone: '+91 98765 43212',
      department: 'Accounts',
      location: 'Hyderabad HQ (Madhapur)',
      shift: 'Day Shift (09:30 AM - 06:30 PM)',
      employmentType: 'Full-Time (On-Site)',
      status: 'Active • Accounts Lead'
    },
    MANAGER: {
      name: 'Madhu Saranya',
      designation: 'Engineering Department Manager',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      empId: 'TS-ENG-001',
      email: 'manager@gmail.com',
      phone: '+91 98765 43213',
      department: 'Engineering & Technology',
      location: 'Hyderabad HQ (Madhapur)',
      shift: 'Day Shift (10:00 AM - 07:00 PM)',
      employmentType: 'Full-Time (Hybrid)',
      status: 'Active • Team Lead'
    },
    EMPLOYEE: {
      name: currentUser?.name || 'Praveen Mulagalapati',
      designation: currentUser?.designation || 'Software Engineer',
      avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
      empId: currentUser?.id || 'TS-ENG-017',
      email: currentUser?.email || 'mulagalapatipraveen012@gmail.com',
      phone: currentUser?.phone || '+91 98765 43214',
      department: currentUser?.department || 'Engineering & Technology',
      location: 'Hyderabad HQ (Madhapur)',
      shift: 'Day Shift (10:00 AM - 07:00 PM)',
      employmentType: 'Full-Time (Hybrid)',
      status: 'Active • Verified'
    }
  };

  const currentProfile = userProfiles[currentRole] || userProfiles.HR_ADMIN;
  const activeConfig = roleConfig[currentRole];

  interface SearchItem {
    id: string;
    title: string;
    subtitle: string;
    category: string;
    keywords: string[];
    icon: React.ReactNode;
    onSelect: () => void;
  }

  const searchableItems = useMemo<SearchItem[]>(() => {
    if (currentRole === 'EMPLOYEE') {
      // STRICT RBAC FOR EMPLOYEE: ONLY items suitable for this specific employee!
      return [
        {
          id: 'emp-dashboard',
          title: 'Employee Self-Service Dashboard',
          subtitle: 'Personal metrics, live attendance clock & leave overview',
          category: 'My Self-Service',
          keywords: ['dashboard', 'self service', 'home', 'overview', 'summary', 'portal', 'status'],
          icon: <LayoutDashboard className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('dashboard')
        },
        {
          id: 'emp-attendance',
          title: 'My Attendance Telemetry',
          subtitle: 'Web punch in/out, biometric status & attendance log',
          category: 'My Attendance',
          keywords: ['attendance', 'punch', 'web punch', 'check in', 'check out', 'biometric', 'telemetry', 'hours', 'log'],
          icon: <Clock className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('attendance')
        },
        {
          id: 'emp-payroll',
          title: 'My Salary & Payslips',
          subtitle: 'Monthly salary statements, tax breakdown & take-home pay',
          category: 'My Compensation',
          keywords: ['salary', 'payslip', 'payslips', 'ctc', 'earnings', 'deductions', 'take home', 'pay slip', 'bank'],
          icon: <CreditCard className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('payroll')
        },
        {
          id: 'emp-letters',
          title: 'My Official Letters & Documents',
          subtitle: 'Appointment letter, offer letter & verified certificates',
          category: 'My Documents',
          keywords: ['letters', 'documents', 'appointment letter', 'offer letter', 'official letters', 'certificate', 'id card', 'kyc'],
          icon: <FileText className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('letters')
        },
        {
          id: 'emp-roster',
          title: 'My Roster & Holiday Calendar',
          subtitle: 'Assigned shift schedule, working days & official company holidays',
          category: 'My Schedule',
          keywords: ['roster', 'schedule', 'shift', 'timings', 'holidays', 'calendar', 'off days', 'working days'],
          icon: <CalendarRange className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('roster')
        },
        {
          id: 'emp-leave',
          title: 'Leave Application & Time Off',
          subtitle: 'Apply for Casual, Sick, or Privilege leave & check approval status',
          category: 'My Time Off',
          keywords: ['leave', 'apply leave', 'casual leave', 'sick leave', 'privilege leave', 'vacation', 'time off', 'half day'],
          icon: <CalendarDays className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('dashboard')
        },
        {
          id: 'emp-profile',
          title: `${currentUser?.id || 'TS-ENG-017'} • ${currentUser?.name || 'Praveen Mulagalapati'}`,
          subtitle: `${currentUser?.designation || 'Software Engineer'} • Hyderabad HQ (Madhapur)`,
          category: 'My Profile',
          keywords: ['praveen', 'mulagalapati', 'rohan', 'gupta', 'ts-eng-017', 'eng-017', 'profile', 'software engineer', 'hyderabad'],
          icon: <UserCheck className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('dashboard')
        }
      ];
    }

    if (currentRole === 'MANAGER') {
      const baseManagerItems: SearchItem[] = [
        {
          id: 'mgr-dashboard',
          title: 'Team Manager Hub',
          subtitle: 'Department operations, team attendance overview & metrics',
          category: 'Manager Hub',
          keywords: ['dashboard', 'manager hub', 'overview', 'operations', 'team metrics'],
          icon: <LayoutDashboard className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('dashboard')
        },
        {
          id: 'mgr-projects',
          title: 'Projects & Staffing Hub',
          subtitle: 'Active corporate projects, team allocation & milestone tracking',
          category: 'Projects',
          keywords: ['projects', 'staffing', 'allocation', 'milestone', 'gis', 'engineering projects'],
          icon: <FolderKanban className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('projects')
        },
        {
          id: 'mgr-attendance',
          title: 'Team Attendance & Telemetry',
          subtitle: 'Live team clock-ins, in-office presence & remote status',
          category: 'Team Telemetry',
          keywords: ['attendance', 'team attendance', 'telemetry', 'check in', 'present', 'wfh', 'clock'],
          icon: <Clock className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('attendance')
        },
        {
          id: 'mgr-approvals',
          title: 'Team Approvals & Regularization',
          subtitle: 'Review pending attendance regularization and leave requests',
          category: 'Approvals',
          keywords: ['approvals', 'regularization', 'requests', 'pending approvals', 'leave approvals'],
          icon: <CheckSquare className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('approvals')
        },
        {
          id: 'mgr-roster',
          title: 'Team Roster & Shift Schedule',
          subtitle: 'Department shift distribution & weekly schedules',
          category: 'Roster',
          keywords: ['roster', 'shifts', 'schedule', 'team roster', 'calendar'],
          icon: <CalendarRange className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('roster')
        }
      ];

      // Scoped team members in Manager's departments
      const teamEmployees = (employees || []).filter(e => e.department === 'Engineering' || e.department === 'GIS & Mapping');
      const teamItems: SearchItem[] = teamEmployees.map(emp => ({
        id: `emp-${emp.id}`,
        title: `${emp.id} • ${emp.name}`,
        subtitle: `${emp.designation} • ${emp.department}`,
        category: 'Team Member',
        keywords: [emp.name.toLowerCase(), emp.id.toLowerCase(), emp.designation.toLowerCase(), emp.department.toLowerCase()],
        icon: <UserCheck className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => {
          if (onSelectEmployee) onSelectEmployee(emp);
          else onNavigate?.('attendance');
        }
      }));

      return [...baseManagerItems, ...teamItems];
    }

    if (currentRole === 'FINANCE') {
      return [
        {
          id: 'fin-dashboard',
          title: 'Accounts & Payroll Operations Hub',
          subtitle: 'Gross payroll calculations, statutory deductions & net disbursal',
          category: 'Accounts Hub',
          keywords: ['dashboard', 'accounts hub', 'payroll hub', 'overview'],
          icon: <LayoutDashboard className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('dashboard')
        },
        {
          id: 'fin-payroll',
          title: 'Payroll Processing & Salary Register',
          subtitle: 'Monthly salary registers, bank advice generation & LOP audits',
          category: 'Payroll',
          keywords: ['payroll', 'salary', 'salary register', 'disbursal', 'bank advice', 'tax', 'deductions', 'pf', 'esi', 'net salary'],
          icon: <CreditCard className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('payroll')
        },
        {
          id: 'fin-attendance',
          title: 'Attendance Telemetry Reconciliation',
          subtitle: 'Attendance logs used for LOP deductions and paid days calculation',
          category: 'Attendance Audit',
          keywords: ['attendance', 'telemetry', 'reconciliation', 'lop', 'loss of pay', 'muster'],
          icon: <Clock className="w-4 h-4 text-[#155EEF]" />,
          onSelect: () => onNavigate?.('attendance')
        }
      ];
    }

    // Role: HR_ADMIN, HR_EXECUTIVE, SUPER_ADMIN
    const adminModules: SearchItem[] = [
      {
        id: 'adm-dashboard',
        title: currentRole === 'SUPER_ADMIN' ? 'Executive Command Dashboard' : 'HR Operations Hub',
        subtitle: 'Enterprise operational command & organizational analytics',
        category: 'Overview',
        keywords: ['dashboard', 'command', 'overview', 'operations', 'executive'],
        icon: <LayoutDashboard className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('dashboard')
      },
      {
        id: 'adm-employees',
        title: 'Departments & Employees Directory',
        subtitle: 'Complete corporate personnel database & departments directory',
        category: 'Directory',
        keywords: ['employees', 'employee directory', 'departments', 'directory', 'staff'],
        icon: <Users className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('employees')
      },
      {
        id: 'adm-projects',
        title: 'Projects & Staffing Hub',
        subtitle: 'Organizational project assignments, client allocations & staffing',
        category: 'Projects',
        keywords: ['projects', 'staffing', 'client projects', 'allocations'],
        icon: <FolderKanban className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('projects')
      },
      {
        id: 'adm-designations',
        title: 'Job Architecture & Titles',
        subtitle: 'Standardized job roles, reporting hierarchies & grade bands',
        category: 'Job Architecture',
        keywords: ['designations', 'job architecture', 'titles', 'bands', 'hierarchy', 'roles'],
        icon: <Briefcase className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('designations')
      },
      {
        id: 'adm-kyc',
        title: 'Statutory KYC Desk',
        subtitle: 'Aadhaar, PAN, Bank verification & statutory document audit',
        category: 'Compliance',
        keywords: ['kyc', 'statutory kyc', 'aadhaar', 'pan', 'verification', 'compliance', 'documents'],
        icon: <ShieldCheck className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('kyc')
      },
      {
        id: 'adm-letters',
        title: 'Corporate Document Engine & Letter Generator',
        subtitle: 'Issue Appointment letters, Offer releases & Leave acceptances',
        category: 'Letter Engine',
        keywords: ['letters', 'document engine', 'appointment letter', 'offer letter', 'templates'],
        icon: <FileText className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('letters')
      },
      {
        id: 'adm-roster',
        title: 'Master Roster & Scheduling Hub',
        subtitle: 'Company-wide shift matrix, holiday calendars & schedule overrides',
        category: 'Roster',
        keywords: ['roster', 'shifts', 'schedule', 'holidays', 'calendar'],
        icon: <CalendarRange className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('roster')
      },
      {
        id: 'adm-attendance',
        title: 'Attendance Telemetry & Daily Stream',
        subtitle: 'Live punch telemetry across Hyderabad HQ and geofenced zones',
        category: 'Attendance',
        keywords: ['attendance', 'telemetry', 'punch', 'geofence attendance', 'stream'],
        icon: <Clock className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('attendance')
      },
      {
        id: 'adm-muster',
        title: 'Muster Roll Ledger',
        subtitle: 'Monthly statutory attendance register & muster roll compliance',
        category: 'Muster Roll',
        keywords: ['muster roll', 'muster', 'statutory register', 'attendance roll'],
        icon: <CalendarDays className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('daily-muster')
      },
      {
        id: 'adm-approvals',
        title: 'Regularization & Approvals',
        subtitle: 'Manage organization-wide attendance & regularization requests',
        category: 'Approvals',
        keywords: ['approvals', 'regularization', 'requests', 'leave approvals'],
        icon: <CheckSquare className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('approvals')
      },
      {
        id: 'adm-payroll',
        title: 'Payroll Processing',
        subtitle: 'Payroll computation, tax registers and salary records',
        category: 'Payroll',
        keywords: ['payroll', 'salary', 'processing', 'disbursal'],
        icon: <CreditCard className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('payroll')
      }
    ];

    if (currentRole === 'SUPER_ADMIN') {
      adminModules.push({
        id: 'adm-geofence',
        title: 'Terminal & Geofence Settings',
        subtitle: 'Configure Hyderabad HQ GPS geofences and biometric terminal rules',
        category: 'Security',
        keywords: ['geofence', 'terminal', 'gps', 'location', 'coordinates', 'radius'],
        icon: <MapPin className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('geofence')
      });
      adminModules.push({
        id: 'adm-audit',
        title: 'Executive Audit & Governance Logs',
        subtitle: 'Full immutable compliance logs, security trail & access ledger',
        category: 'Governance',
        keywords: ['audit', 'governance', 'security logs', 'compliance', 'ledger', 'trail'],
        icon: <FileCode2 className="w-4 h-4 text-[#155EEF]" />,
        onSelect: () => onNavigate?.('audit')
      });
    }

    // Include all employee records for HR / Super Admin
    const allEmployeeRecords: SearchItem[] = (employees || []).map(emp => ({
      id: `emp-${emp.id}`,
      title: `${emp.id} • ${emp.name}`,
      subtitle: `${emp.designation} • ${emp.department}`,
      category: 'Employee Record',
      keywords: [emp.name.toLowerCase(), emp.id.toLowerCase(), emp.designation.toLowerCase(), emp.department.toLowerCase()],
      icon: <UserCheck className="w-4 h-4 text-[#155EEF]" />,
      onSelect: () => {
        if (onSelectEmployee) onSelectEmployee(emp);
        else onNavigate?.('employees');
      }
    }));

    return [...adminModules, ...allEmployeeRecords];
  }, [currentRole, employees, onNavigate, onSelectEmployee, currentUser]);

  const matchingResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchableItems.filter(item => {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSubtitle = item.subtitle.toLowerCase().includes(q);
      const matchCategory = item.category.toLowerCase().includes(q);
      const matchKeyword = item.keywords.some(k => k.includes(q) || q.includes(k));
      return matchTitle || matchSubtitle || matchCategory || matchKeyword;
    });
  }, [searchQuery, searchableItems]);

  const searchPlaceholder = useMemo(() => {
    if (currentRole === 'EMPLOYEE') return "Search my attendance, payslips, letters, roster... (Ctrl+K)";
    if (currentRole === 'MANAGER') return "Search team members, projects, approvals... (Ctrl+K)";
    if (currentRole === 'FINANCE') return "Search payroll, salary registers, attendance... (Ctrl+K)";
    if (currentRole === 'HR_ADMIN' || currentRole === 'HR_EXECUTIVE') return "Search employees, TS-ID, KYC desk, letters... (Ctrl+K)";
    return "Search enterprise modules, employees, audit... (Ctrl+K)";
  }, [currentRole]);

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-[#00A8FF] bg-white px-6 flex items-center justify-between transition-all">
      {/* Search Bar with Role-Based Access Control & Ctrl+K */}
      <div className="flex items-center gap-4 flex-1 max-w-lg" ref={searchContainerRef}>
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#155EEF]">
            <Search className="w-4 h-4" />
          </div>
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onFocus={() => setIsSearchOpen(true)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setIsSearchOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if (matchingResults.length > 0) {
                  matchingResults[0].onSelect();
                  setIsSearchOpen(false);
                  onSearchChange('');
                } else {
                  setIsSearchOpen(true);
                }
              }
            }}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-16 py-2 bg-white border border-[#00A8FF] rounded-xl text-xs sm:text-sm text-[#071A3D] placeholder-[#071A3D]/70 focus:outline-none focus:border-[#155EEF] transition"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1.5">
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setIsSearchOpen(false);
                }}
                className="text-[#071A3D] hover:text-[#155EEF] text-xs font-bold mr-1 cursor-pointer"
                title="Clear search"
              >
                ✕
              </button>
            )}
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] text-[#071A3D] bg-white rounded border border-[#00A8FF] font-semibold">
              Ctrl+K
            </kbd>
          </div>

          {/* Role-Restricted Search Results Dropdown */}
          {isSearchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border-2 border-[#00A8FF] shadow-2xl overflow-hidden z-50 animate-fadeIn">
              {/* Header Status Bar */}
              <div className="px-3.5 py-2 border-b border-[#00A8FF] bg-white flex items-center justify-between text-[11px] font-semibold text-[#071A3D]">
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#155EEF]" />
                  <span>Scope: {activeConfig.label}</span>
                </span>
                <span className="text-[#155EEF] font-bold">
                  {matchingResults.length} {matchingResults.length === 1 ? 'match' : 'matches'}
                </span>
              </div>

              {/* Matching Results List */}
              {matchingResults.length > 0 ? (
                <div className="max-h-80 overflow-y-auto p-1.5 space-y-1">
                  {matchingResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.onSelect();
                        setIsSearchOpen(false);
                        onSearchChange('');
                      }}
                      className="w-full text-left p-2.5 rounded-xl border border-transparent hover:border-[#00A8FF] hover:bg-white transition flex items-center justify-between group cursor-pointer focus:outline-none focus:border-[#155EEF]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-lg bg-white border border-[#00A8FF] text-[#155EEF] shrink-0 group-hover:border-[#155EEF] transition-colors">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#071A3D] group-hover:text-[#155EEF] transition-colors truncate">
                              {item.title}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full border border-[#00A8FF] bg-white text-[#155EEF] font-semibold shrink-0">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#071A3D] opacity-80 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#155EEF] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              ) : (
                /* Found Nothing Message State */
                <div className="p-5 text-center space-y-2.5">
                  <div className="w-9 h-9 mx-auto rounded-full bg-white border-2 border-[#155EEF] flex items-center justify-center text-[#155EEF]">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#071A3D]">
                      Found nothing
                    </h3>
                    <p className="text-xs text-[#071A3D] mt-1 max-w-sm mx-auto">
                      Found nothing matching <span className="font-bold text-[#155EEF]">"{searchQuery}"</span> within your role permissions.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-[#00A8FF] text-[11px] text-[#071A3D] text-left">
                    <span className="font-bold text-[#155EEF] block mb-0.5">Role Permission Policy:</span>
                    As <span className="font-semibold text-[#071A3D]">{activeConfig.label}</span>, you only have access to items authorized for your role. Other employee records and administrative tools are restricted.
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Authenticated Role Badge (Read-Only) */}
        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border ${activeConfig.bg} ${activeConfig.text} text-xs font-semibold select-none`}
          title={`Authenticated Role: ${activeConfig.label}`}
        >
          {activeConfig.icon}
          <span className="font-semibold tracking-wide">{activeConfig.label}</span>
        </div>

        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-[#071A3D] hover:bg-slate-50 border border-[#00A8FF] transition cursor-pointer"
            aria-label="Notifications"
            title={roleMessageCount > 0 ? `${roleMessageCount} notifications` : 'No notifications'}
          >
            <Bell className="w-4 h-4 text-[#155EEF]" />
            {roleMessageCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-[#155EEF] text-[9px] font-bold text-white shadow-xs">
                {roleMessageCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border-2 border-[#00A8FF] p-3 z-50 text-[#071A3D] animate-fadeIn shadow-2xl">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#00A8FF] px-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#071A3D]">Notifications</span>
                  {roleMessageCount > 0 ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-[#155EEF] border border-[#00A8FF] font-bold">
                      {roleMessageCount} New
                    </span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-[#071A3D] border border-[#00A8FF] font-medium">
                      All caught up
                    </span>
                  )}
                </div>
                {roleMessageCount > 0 && (
                  <button 
                    type="button"
                    onClick={handleClearAll}
                    className="text-[11px] font-bold text-[#155EEF] hover:text-[#071A3D] px-2 py-0.5 rounded-lg border border-[#00A8FF] bg-white hover:bg-blue-50 transition cursor-pointer flex items-center gap-1"
                    title="Clear all messages for this role"
                  >
                    <Trash2 className="w-3 h-3 text-[#155EEF]" />
                    <span>Clear all</span>
                  </button>
                )}
              </div>

              <div className="divide-y divide-[#00A8FF]/30 mt-1 max-h-80 overflow-y-auto">
                {roleNotifications.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <div className="w-10 h-10 mx-auto rounded-full bg-white border border-[#00A8FF] flex items-center justify-center text-[#155EEF]">
                      <CheckCircle2 className="w-5 h-5 text-[#155EEF]" />
                    </div>
                    <p className="text-xs font-bold text-[#071A3D]">All caught up!</p>
                    <p className="text-[11px] text-[#071A3D]/70 max-w-xs mx-auto">
                      No new notifications or pending items for {activeConfig.label}.
                    </p>
                  </div>
                ) : (
                  roleNotifications.map((notif) => {
                    const renderIcon = () => {
                      switch (notif.iconType) {
                        case 'alert':
                          return <AlertCircle className="w-4 h-4 text-[#155EEF] mt-0.5 shrink-0" />;
                        case 'check':
                          return <CheckCircle2 className="w-4 h-4 text-[#155EEF] mt-0.5 shrink-0" />;
                        case 'clock':
                          return <Clock className="w-4 h-4 text-[#155EEF] mt-0.5 shrink-0" />;
                        case 'calendar':
                        default:
                          return <CalendarDays className="w-4 h-4 text-[#155EEF] mt-0.5 shrink-0" />;
                      }
                    };

                    return (
                      <div
                        key={notif.id}
                        onClick={() => handleNotificationClick(notif)}
                        className="py-2.5 px-2 flex items-start gap-2.5 hover:bg-blue-50/50 rounded-xl cursor-pointer transition-colors group bg-white"
                      >
                        {renderIcon()}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <p className="text-xs text-[#071A3D] font-bold group-hover:text-[#155EEF] transition flex items-center gap-1.5 truncate">
                              <span className="truncate">{notif.title}</span>
                              <span className="w-1.5 h-1.5 rounded-full bg-[#155EEF] inline-block shrink-0" />
                            </p>
                            <span className="text-[10px] text-[#071A3D]/70 shrink-0 font-medium">{notif.time}</span>
                          </div>
                          <p className="text-[11px] text-[#071A3D]/80 mt-0.5 leading-snug">{notif.message}</p>
                          <div className="flex items-center justify-between mt-1.5 pt-0.5">
                            <span className="text-[10px] font-bold text-[#155EEF] inline-flex items-center gap-1 group-hover:underline">
                              <span>{notif.actionText}</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </span>
                            <button
                              type="button"
                              onClick={(e) => handleDismiss(notif.id, e)}
                              className="text-[10px] text-[#071A3D]/60 hover:text-rose-600 hover:bg-rose-50 px-1.5 py-0.5 rounded cursor-pointer font-semibold transition border border-transparent hover:border-rose-200 flex items-center gap-1"
                              title="Clear notification"
                            >
                              <X className="w-2.5 h-2.5" />
                              <span>Clear</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Account Persona Pill with Dropdown containing Profile Details & Sign Out Button */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl border border-[#00A8FF] bg-white hover:border-[#155EEF] transition group cursor-pointer focus:outline-none"
            title="Click to view profile & sign out"
            aria-expanded={showProfileDropdown}
          >
            <div className="relative">
              <img
                src={currentProfile.avatar}
                alt={currentProfile.name}
                className="w-7 h-7 rounded-full object-cover border border-[#00A8FF]"
              />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-semibold text-[#071A3D] group-hover:text-[#155EEF] transition flex items-center gap-1.5">
                <span className="font-mono text-[10px] text-[#155EEF] bg-white px-1.5 py-0.2 rounded border border-[#00A8FF]">{currentProfile.empId}</span>
                <span>{currentProfile.name}</span>
              </p>
              <p className="text-[10px] text-[#071A3D] truncate max-w-[160px]">
                {currentProfile.designation}
              </p>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-[#155EEF] transition-transform duration-200 ${showProfileDropdown ? 'rotate-180' : ''}`} />
          </button>

          {/* Profile Dropdown Menu */}
          {showProfileDropdown && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-[#00A8FF] p-4 z-50 text-[#071A3D] animate-fadeIn">
              {/* Header: Persona Summary */}
              <div className="flex items-start gap-3 pb-3 border-b border-[#00A8FF]">
                <div className="relative">
                  <img
                    src={currentProfile.avatar}
                    alt={currentProfile.name}
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-[#00A8FF]"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-sm font-bold text-[#071A3D] truncate flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-[#155EEF] bg-white px-1.5 py-0.5 rounded border border-[#00A8FF] shrink-0">{currentProfile.empId}</span>
                      <span className="truncate">{currentProfile.name}</span>
                    </h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-white text-[#071A3D] border border-[#00A8FF] shrink-0">
                      Online
                    </span>
                  </div>
                  <p className="text-xs text-[#155EEF] font-medium truncate mt-0.5">
                    {currentProfile.designation}
                  </p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${activeConfig.bg} ${activeConfig.text}`}>
                      {activeConfig.icon}
                      {activeConfig.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Switch Role Persona */}
              {onRoleChange && (
                <div className="py-2.5 border-b border-[#00A8FF]">
                  <div className="text-[10px] font-bold text-[#071A3D] uppercase tracking-wider px-1 mb-2 flex items-center justify-between">
                    <span>Switch Role Persona</span>
                    <span className="text-[9px] text-[#155EEF] font-mono font-semibold">Instant Switch</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['SUPER_ADMIN', 'HR_ADMIN', 'FINANCE', 'MANAGER', 'EMPLOYEE'] as UserRole[]).map((role) => {
                      const cfg = roleConfig[role];
                      const isCurrent = currentRole === role;
                      return (
                        <button
                          key={role}
                          onClick={() => {
                            setShowProfileDropdown(false);
                            onRoleChange(role);
                          }}
                          className={`flex items-center gap-1.5 p-2 rounded-xl text-[11px] font-semibold transition-all text-left cursor-pointer border ${
                            isCurrent
                              ? 'bg-[#155EEF] text-white border-[#155EEF] shadow-xs'
                              : 'bg-white hover:bg-slate-50 text-[#071A3D] border-[#00A8FF]/40 hover:border-[#155EEF]'
                          }`}
                        >
                          <span className={isCurrent ? 'text-white' : 'text-[#155EEF]'}>{cfg.icon}</span>
                          <span className="truncate">{cfg.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Profile Details Information List */}
              <div className="py-3 space-y-2.5 text-xs">
                <div className="text-[10px] font-bold text-[#071A3D] uppercase tracking-wider px-1">
                  Profile Information
                </div>

                <div className="bg-white rounded-xl p-2.5 border border-[#00A8FF] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#071A3D] flex items-center gap-1.5 text-[11px]">
                      <BadgeCheck className="w-3.5 h-3.5 text-[#155EEF] shrink-0" />
                      Employee ID
                    </span>
                    <span className="text-[#155EEF] font-mono font-bold text-[11px]">
                      {currentProfile.empId}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#071A3D] flex items-center gap-1.5 text-[11px]">
                      <Mail className="w-3.5 h-3.5 text-[#155EEF] shrink-0" />
                      Email
                    </span>
                    <span className="text-[#071A3D] text-[11px] truncate select-all">
                      {currentProfile.email}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#071A3D] flex items-center gap-1.5 text-[11px]">
                      <Phone className="w-3.5 h-3.5 text-[#155EEF] shrink-0" />
                      Contact
                    </span>
                    <span className="text-[#071A3D] text-[11px]">
                      {currentProfile.phone}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#071A3D] flex items-center gap-1.5 text-[11px]">
                      <Building2 className="w-3.5 h-3.5 text-[#155EEF] shrink-0" />
                      Department
                    </span>
                    <span className="text-[#071A3D] text-[11px] truncate max-w-[190px] text-right font-medium">
                      {currentProfile.department}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#071A3D] flex items-center gap-1.5 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-[#155EEF] shrink-0" />
                      Location
                    </span>
                    <span className="text-[#071A3D] text-[11px] truncate max-w-[190px] text-right font-medium">
                      {currentProfile.location}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#071A3D] flex items-center gap-1.5 text-[11px]">
                      <Clock className="w-3.5 h-3.5 text-[#155EEF] shrink-0" />
                      Shift & Timing
                    </span>
                    <span className="text-[#071A3D] text-[11px] truncate max-w-[190px] text-right">
                      {currentProfile.shift}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between px-1 text-[11px]">
                  <span className="text-[#071A3D]">Employment Type</span>
                  <span className="text-[#071A3D] font-semibold">{currentProfile.employmentType}</span>
                </div>
              </div>

              {/* Bottom Actions: Reset Demo State & Sign Out */}
              <div className="pt-2 border-t border-[#00A8FF] space-y-1.5">
                <button
                  onClick={() => {
                    if (window.confirm('Reset all demo data back to factory default? Any added employees, changes, and updated passwords will be restored.')) {
                      resetAppStorage();
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 hover:border-rose-200 text-xs font-semibold transition-all cursor-pointer"
                  title="Clear localStorage and restore default seed data"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-500 hover:text-rose-600" />
                  <span>Reset Demo State</span>
                </button>

                {onLogout && (
                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      onLogout();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#071A3D] hover:bg-[#155EEF] text-white text-xs font-semibold transition-all cursor-pointer"
                    title="Sign Out to Login Page"
                  >
                    <LogOut className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
                    <span>Sign Out</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
