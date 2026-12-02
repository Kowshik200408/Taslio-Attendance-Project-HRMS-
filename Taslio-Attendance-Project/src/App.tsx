import React, { useState, useEffect } from 'react';
import { UserRole, Employee, AttendanceRecord, RegularizationRequest, LeaveApplication, CompanyHoliday, RosterEntry, Project } from './types/hrms';
import { 
  MOCK_EMPLOYEES, 
  MOCK_ATTENDANCE_STREAM, 
  MOCK_REGULARIZATION_REQUESTS, 
  MOCK_AUDIT_LOGS,
  MOCK_LEAVE_APPLICATIONS
} from './data/mockData';
import { INITIAL_PROJECTS } from './data/projectData';
import { INITIAL_COMPANY_HOLIDAYS, generateInitialRosterEntries } from './data/rosterData';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from './utils/storage';
import { Sidebar, ActiveTab } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { LoginPage } from './components/auth/LoginPage';
import { SuperAdminDashboard } from './components/dashboard/SuperAdminDashboard';
import { HrDashboard } from './components/dashboard/HrDashboard';
import { FinanceDashboard } from './components/dashboard/FinanceDashboard';
import { ManagerDashboard } from './components/dashboard/ManagerDashboard';
import { EmployeeDashboard } from './components/dashboard/EmployeeDashboard';
import { EmployeeDirectory } from './components/core-hr/EmployeeDirectory';
import { EmployeeDetailView } from './components/core-hr/EmployeeDetailView';
import { DesignationsView } from './components/core-hr/DesignationsView';
import { EmployeeDrawer } from './components/core-hr/EmployeeDrawer';
import { AddEmployeeModal } from './components/core-hr/AddEmployeeModal';
import { KycVerificationDesk } from './components/core-hr/KycVerificationDesk';
import { LetterGeneratorModal } from './components/core-hr/LetterGeneratorModal';
import { DocumentEngineView } from './components/core-hr/DocumentEngineView';
import { TodayAttendance } from './components/attendance/TodayAttendance';
import { DailyMusterView } from './components/attendance/DailyMusterView';
import { ApprovalsQueue } from './components/attendance/ApprovalsQueue';
import { GeofenceSettings } from './components/attendance/GeofenceSettings';
import { PayrollWorkflow } from './components/payroll/PayrollWorkflow';
import { ProjectsHub } from './components/projects/ProjectsHub';
import { AuditLogsView } from './components/audit/AuditLogsView';
import { EmployeePayslipsView } from './components/employee/EmployeePayslipsView';
import { EmployeeLettersView } from './components/employee/EmployeeLettersView';
import { EmployeeAttendanceView } from './components/employee/EmployeeAttendanceView';
import { RosterView } from './components/roster/RosterView';
import { EmployeeRosterView } from './components/roster/EmployeeRosterView';
import { 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Sparkles, 
  Check, 
  X, 
  Building2, 
  Award,
  ArrowLeft 
} from 'lucide-react';

const getTabTitle = (tab: ActiveTab, role: UserRole): string => {
  switch (tab) {
    case 'employees': return 'Departments & Employees';
    case 'projects': return 'Projects & Staffing';
    case 'designations': return 'Job Architecture';
    case 'kyc': return 'Statutory KYC Desk';
    case 'letters': return role === 'EMPLOYEE' ? 'My Official Letters' : 'Document Engine';
    case 'roster': return role === 'EMPLOYEE' ? 'My Schedule & Holidays (Roster)' : 'Roster Hub';
    case 'attendance': return role === 'EMPLOYEE' ? 'My Attendance Telemetry' : role === 'MANAGER' ? 'Team Telemetry' : 'Attendance Telemetry';
    case 'daily-muster': return 'Muster Roll Ledger';
    case 'approvals': return role === 'MANAGER' ? 'Team Approvals' : 'Regularization & Approvals';
    case 'payroll': return role === 'EMPLOYEE' ? 'My Salary & Payslips' : 'Payroll Processing';
    case 'my-payslips': return 'My Payslips';
    case 'my-documents': return 'My Official Documents';
    case 'geofence': return 'Terminal & Geofence Settings';
    case 'audit': return 'Audit & Governance Logs';
    default: return 'Dashboard Overview';
  }
};

const DEFAULT_ISSUED_LETTERS: Record<string, {
  confirmation?: { issuedAt: string; issuedBy: string };
  appointment?: { issuedAt: string; issuedBy: string };
  offer?: { issuedAt: string; issuedBy: string };
  leave_acceptance?: { issuedAt: string; issuedBy: string };
}> = {
  'TS-ENG-001': {
    confirmation: { issuedAt: '2026-10-15', issuedBy: 'Bhargavi (Lead HRBP)' },
    appointment: { issuedAt: '2023-01-10', issuedBy: 'Bhargavi (Lead HRBP)' },
    offer: { issuedAt: '2022-12-20', issuedBy: 'Bhargavi (Lead HRBP)' }
  },
  'TS-ENG-017': {
    confirmation: { issuedAt: '2026-10-15', issuedBy: 'Bhargavi (Lead HRBP)' },
    appointment: { issuedAt: '2021-07-01', issuedBy: 'Bhargavi (Lead HRBP)' },
    offer: { issuedAt: '2021-06-02', issuedBy: 'Bhargavi (Lead HRBP)' }
  }
};

const DEFAULT_GEOFENCE = {
  officeName: 'Hyderabad HQ — Cyber Gateway',
  address: 'Building 14, Mindspace IT Park, Hitec City, Hyderabad 500081',
  latitude: '17.4435',
  longitude: '78.3772',
  radiusMeters: 100,
  graceMinutes: 15,
  shiftStart: '09:30',
  shiftEnd: '18:30'
};

export const ROLE_ALLOWED_TABS: Record<UserRole, ActiveTab[]> = {
  SUPER_ADMIN: [
    'dashboard', 'employees', 'projects', 'designations', 'kyc', 'letters',
    'roster', 'attendance', 'daily-muster', 'approvals', 'geofence', 'payroll', 'audit'
  ],
  HR_ADMIN: [
    'dashboard', 'employees', 'projects', 'designations', 'kyc', 'letters',
    'roster', 'attendance', 'daily-muster', 'approvals', 'payroll'
  ],
  HR_EXECUTIVE: [
    'dashboard', 'employees', 'projects', 'designations', 'kyc', 'letters',
    'roster', 'attendance', 'daily-muster', 'approvals', 'payroll'
  ],
  FINANCE: [
    'dashboard', 'attendance', 'payroll'
  ],
  MANAGER: [
    'dashboard', 'projects', 'roster', 'attendance', 'approvals'
  ],
  EMPLOYEE: [
    'dashboard', 'letters', 'roster', 'attendance', 'payroll', 'my-payslips', 'my-documents'
  ]
};

const generateInitialRosterMap = (): Record<string, RosterEntry> => {
  const dates: string[] = [];
  const start = new Date(2026, 8, 20); // Sept 20
  for (let i = 0; i < 60; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    dates.push(`${y}-${m}-${day}`);
  }
  return generateInitialRosterEntries(MOCK_EMPLOYEES, INITIAL_COMPANY_HOLIDAYS, dates);
};

export function App() {
  // Authentication State (Persisted across browser reload)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => 
    loadFromStorage<boolean>(STORAGE_KEYS.IS_AUTHENTICATED, false)
  );

  // Navigation & Role State
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [currentRole, setCurrentRole] = useState<UserRole>(() => 
    loadFromStorage<UserRole>(STORAGE_KEYS.CURRENT_ROLE, 'HR_ADMIN')
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [attendanceFilter, setAttendanceFilter] = useState('All');

  // Logged-in Identity State
  const [loggedInEmail, setLoggedInEmail] = useState<string>(() => 
    loadFromStorage<string>(STORAGE_KEYS.LOGGED_IN_USER_EMAIL, 'mulagalapatipraveen012@gmail.com')
  );
  const [loggedInEmpId, setLoggedInEmpId] = useState<string>(() => 
    loadFromStorage<string>(STORAGE_KEYS.LOGGED_IN_USER_ID, 'TS-ENG-017')
  );

  // Core Data State (persisted to localStorage across browser refreshes)
  const [employees, setEmployees] = useState<Employee[]>(() => 
    loadFromStorage<Employee[]>(STORAGE_KEYS.EMPLOYEES, MOCK_EMPLOYEES)
  );
  const [projects, setProjects] = useState<Project[]>(() => 
    loadFromStorage<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS)
  );
  const [geofenceSettings, setGeofenceSettings] = useState(() => 
    loadFromStorage(STORAGE_KEYS.GEOFENCE, DEFAULT_GEOFENCE)
  );
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => 
    loadFromStorage<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, MOCK_ATTENDANCE_STREAM)
  );
  const [regularizationRequests, setRegularizationRequests] = useState<RegularizationRequest[]>(() => 
    loadFromStorage<RegularizationRequest[]>(STORAGE_KEYS.REGULARIZATION, MOCK_REGULARIZATION_REQUESTS)
  );
  const [leaveApplications, setLeaveApplications] = useState<LeaveApplication[]>(() => 
    loadFromStorage<LeaveApplication[]>(STORAGE_KEYS.LEAVE_APPS, MOCK_LEAVE_APPLICATIONS)
  );
  const [auditLogs, setAuditLogs] = useState(() => 
    loadFromStorage(STORAGE_KEYS.AUDIT_LOGS, MOCK_AUDIT_LOGS)
  );

  // Roster & Official Holidays State (Shared between HR Admin and Employee Self-Service)
  const [companyHolidays, setCompanyHolidays] = useState<CompanyHoliday[]>(() => 
    loadFromStorage<CompanyHoliday[]>(STORAGE_KEYS.HOLIDAYS, INITIAL_COMPANY_HOLIDAYS)
  );
  const [rosterMap, setRosterMap] = useState<Record<string, RosterEntry>>(() => 
    loadFromStorage<Record<string, RosterEntry>>(STORAGE_KEYS.ROSTER_MAP, generateInitialRosterMap())
  );

  // Modals & Drawers State
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [isLetterGeneratorOpen, setIsLetterGeneratorOpen] = useState(false);
  const [letterEmployee, setLetterEmployee] = useState<Employee | null>(null);
  const [letterInitialType, setLetterInitialType] = useState<'confirmation' | 'appointment' | 'offer' | 'leave_acceptance'>('confirmation');
  const [selectedDrawerEmployee, setSelectedDrawerEmployee] = useState<Employee | null>(null);
  const [selectedDetailEmployee, setSelectedDetailEmployee] = useState<Employee | null>(null);
  const [employeeDetailInitialTab, setEmployeeDetailInitialTab] = useState<'overview' | 'projects' | 'personal' | 'employment' | 'attendance' | 'payroll' | 'documents' | 'kyc'>('overview');
  const [detailReturnTab, setDetailReturnTab] = useState<ActiveTab>('employees');

  // Issued Letters & Official Appointment Tracking State
  const [issuedLetters, setIssuedLetters] = useState(() => 
    loadFromStorage(STORAGE_KEYS.ISSUED_LETTERS, DEFAULT_ISSUED_LETTERS)
  );

  // Persistence Sync Effects: Automatically persist modified state to LocalStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.EMPLOYEES, employees);
  }, [employees]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROJECTS, projects);
  }, [projects]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.GEOFENCE, geofenceSettings);
  }, [geofenceSettings]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ATTENDANCE, attendanceRecords);
  }, [attendanceRecords]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.REGULARIZATION, regularizationRequests);
  }, [regularizationRequests]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LEAVE_APPS, leaveApplications);
  }, [leaveApplications]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.AUDIT_LOGS, auditLogs);
  }, [auditLogs]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.HOLIDAYS, companyHolidays);
  }, [companyHolidays]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ROSTER_MAP, rosterMap);
  }, [rosterMap]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ISSUED_LETTERS, issuedLetters);
  }, [issuedLetters]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CURRENT_ROLE, currentRole);
  }, [currentRole]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.IS_AUTHENTICATED, isAuthenticated);
  }, [isAuthenticated]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LOGGED_IN_USER_EMAIL, loggedInEmail);
  }, [loggedInEmail]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LOGGED_IN_USER_ID, loggedInEmpId);
  }, [loggedInEmpId]);

  // Current logged-in employee user dynamically matching logged-in user
  const currentEmployeeUser: Employee = React.useMemo(() => {
    const found = employees.find(e => 
      (loggedInEmail && e.email.toLowerCase() === loggedInEmail.toLowerCase()) || 
      (loggedInEmpId && e.id === loggedInEmpId)
    );
    if (found) return found;
    return employees.find(e => e.id === 'TS-ENG-017') || employees[0];
  }, [employees, loggedInEmail, loggedInEmpId]);

  const handleIssueLetter = (
    empId: string, 
    type: 'confirmation' | 'appointment' | 'offer' | 'leave_acceptance',
    issuedBy: string
  ) => {
    const today = new Date().toISOString().split('T')[0];
    setIssuedLetters(prev => ({
      ...prev,
      [empId]: {
        ...prev[empId],
        [type]: {
          issuedAt: today,
          issuedBy: issuedBy || (currentRole === 'SUPER_ADMIN' ? 'Ashok (Superior / MD)' : 'Bhargavi (Lead HRBP)')
        }
      }
    }));

    // Officially update employee status if appointment, confirmation, or offer
    if (type === 'appointment' || type === 'confirmation') {
      setEmployees(prev => prev.map(emp => emp.id === empId ? { ...emp, status: 'Confirmed' } : emp));
    } else if (type === 'offer') {
      setEmployees(prev => prev.map(emp => {
        if (emp.id === empId && (emp.status === 'Candidate' || emp.status === 'Selected')) {
          return { ...emp, status: 'Offer Released' };
        }
        return emp;
      }));
    }

    // Add audit log
    const targetEmp = employees.find(e => e.id === empId);
    const letterTitle = type === 'confirmation'
      ? 'Employment Confirmation Letter'
      : type === 'appointment' 
      ? 'Appointment Letter' 
      : type === 'offer' 
        ? 'Offer of Employment' 
        : 'Leave Acceptance Letter';

    const newLog = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-GB'),
      actor: issuedBy || currentRole.replace('_', ' '),
      role: currentRole,
      action: `${type.toUpperCase()}_LETTER_ISSUED`,
      entity: 'Employee Document',
      entityId: empId,
      changeSummary: `Officially issued ${letterTitle} for ${targetEmp?.name || empId}. Employee marked as Appointed/Confirmed.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Roster Audit Logging Handler
  const handleLogRosterAudit = (action: string, details: string) => {
    const newLog = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-GB'),
      actor: currentRole === 'SUPER_ADMIN' ? 'Ashok (Executive Superior)' : 'Bhargavi (Lead HRBP)',
      role: currentRole,
      action,
      entity: 'Roster Operations',
      entityId: 'ROSTER-SCHEDULE',
      changeSummary: details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // KYC Verification Handler
  const handleVerifyKyc = (empId: string, docId: string, status: 'Verified' | 'Rejected') => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        const updatedDocs = (emp.kycDocuments || []).map(doc => 
          (doc.id === docId || docId === 'ALL') ? { ...doc, status } : doc
        );
        const allVerified = updatedDocs.length > 0 && updatedDocs.every(d => d.status === 'Verified');
        const anyRejected = updatedDocs.some(d => d.status === 'Rejected');
        const overallStatus = allVerified ? 'Verified' : anyRejected ? 'Rejected' : 'Under Review';
        return {
          ...emp,
          kycDocuments: updatedDocs,
          kycStatus: overallStatus
        };
      }
      return emp;
    }));

    // Add Audit Log Entry
    const newLog = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-GB'),
      actor: currentRole.replace('_', ' '),
      role: currentRole,
      action: status === 'Verified' ? 'VERIFIED_KYC_DOCUMENT' : 'REJECTED_KYC_DOCUMENT',
      entity: 'Employee KYC',
      entityId: empId,
      changeSummary: `Marked document ${docId} as ${status}`
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Add Employee Handler
  const handleAddEmployee = (newEmp: Employee) => {
    setEmployees(prev => [newEmp, ...prev]);
    
    // Add Audit Log Entry
    const newLog = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-GB'),
      actor: currentRole.replace('_', ' '),
      role: currentRole,
      action: 'CREATED_EMPLOYEE_PROFILE',
      entity: 'Employee Master',
      entityId: newEmp.id,
      changeSummary: `Created profile for ${newEmp.name} (${newEmp.department})`
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Delete / Remove Employee Handler (Restricted strictly to HR & Admin, with full dependency cleanup)
  const handleDeleteEmployee = (empId: string) => {
    const targetEmp = employees.find(e => e.id === empId);
    if (!targetEmp) return;

    // 1. Remove from employees
    setEmployees(prev => prev.filter(e => e.id !== empId));
    if (selectedDetailEmployee?.id === empId) {
      setSelectedDetailEmployee(null);
    }
    if (selectedDrawerEmployee?.id === empId) {
      setSelectedDrawerEmployee(null);
    }

    // 2. Clean up project team member dependencies and leads
    setProjects(prev => prev.map(p => {
      const hasMember = p.teamMembers.some(m => m.employeeId === empId);
      const isLead = p.projectLead.id === empId;
      if (!hasMember && !isLead) return p;
      const updatedMembers = p.teamMembers.filter(m => m.employeeId !== empId);
      const fallbackLeadEmp = employees.find(e => e.id !== empId && e.department === 'Engineering') || 
                              employees.find(e => e.id !== empId);
      const updatedLead = isLead && fallbackLeadEmp ? {
        id: fallbackLeadEmp.id,
        name: fallbackLeadEmp.name,
        avatar: fallbackLeadEmp.avatar,
        role: fallbackLeadEmp.designation
      } : p.projectLead;
      return {
        ...p,
        teamMembers: updatedMembers,
        projectLead: updatedLead
      };
    }));

    // 3. Clean up attendance records
    setAttendanceRecords(prev => prev.filter(a => a.employeeId !== empId));

    // 4. Clean up leave applications
    setLeaveApplications(prev => prev.filter(l => l.employeeId !== empId));

    // 5. Clean up regularization requests
    setRegularizationRequests(prev => prev.filter(r => r.employeeId !== empId));

    // 6. Clean up roster entries
    setRosterMap(prev => {
      const nextMap = { ...prev };
      Object.keys(nextMap).forEach(key => {
        if (key.startsWith(`${empId}_`)) {
          delete nextMap[key];
        }
      });
      return nextMap;
    });

    // 7. Clean up issued letters
    setIssuedLetters(prev => {
      const nextLetters = { ...prev };
      delete nextLetters[empId];
      return nextLetters;
    });

    const actorName = currentRole === 'SUPER_ADMIN' 
      ? 'Ashok (Admin / Managing Director)' 
      : 'Bhargavi (HR Admin Lead)';

    const newLog = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-GB'),
      actor: actorName,
      role: currentRole,
      action: 'DELETED_EMPLOYEE_PROFILE',
      entity: 'Employee Master',
      entityId: empId,
      changeSummary: `Deleted employee profile for ${targetEmp.name} (${targetEmp.id}, ${targetEmp.department}) from corporate registry and cleaned up allocations.`
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Regularization Request Action Handler
  const handleRegularizationAction = (id: string, status: 'Approved' | 'Rejected') => {
    setRegularizationRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status } : req
    ));

    const req = regularizationRequests.find(r => r.id === id);
    if (req && status === 'Approved' && req.type === 'WFH Request') {
      // Add simulated WFH attendance record
      const newAtt: AttendanceRecord = {
        id: `att-${Date.now()}`,
        employeeId: req.employeeId,
        employeeName: req.employeeName,
        avatar: req.avatar,
        department: req.department,
        date: req.date,
        checkIn: '09:30 AM',
        status: 'WFH',
        officeName: 'Remote / Approved WFH',
        geofenceVerified: false,
        distanceFromOfficeMeters: 6200,
        device: 'Web Client / Chrome'
      };
      setAttendanceRecords(prev => [newAtt, ...prev]);
    }
  };

  // Open Letter Generator for specific employee with optional template type
  const handleOpenLetterFor = (emp?: Employee, type: 'confirmation' | 'appointment' | 'offer' | 'leave_acceptance' = 'confirmation') => {
    setLetterEmployee(emp || employees[0]);
    setLetterInitialType(type);
    setIsLetterGeneratorOpen(true);
  };

  const handleUpdateLeaveStatus = (leaveId: string, status: 'Accepted' | 'Rejected') => {
    setLeaveApplications(prev => prev.map(l => l.id === leaveId ? { ...l, status, approvedDate: '2026-09-23' } : l));
  };

  // Update Employee Compensation / Letter / Role Handler (Restricted to HR & Admin)
  const handleUpdateEmployee = (empId: string, updates: Partial<Employee>) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        return {
          ...emp,
          ...updates,
          salary: updates.salary ? { ...emp.salary, ...updates.salary } : emp.salary
        };
      }
      return emp;
    }));

    if (selectedDetailEmployee?.id === empId) {
      setSelectedDetailEmployee(prev => prev ? {
        ...prev,
        ...updates,
        salary: updates.salary ? { ...prev.salary, ...updates.salary } : prev.salary
      } : null);
    }

    if (letterEmployee?.id === empId) {
      setLetterEmployee(prev => prev ? {
        ...prev,
        ...updates,
        salary: updates.salary ? { ...prev.salary, ...updates.salary } : prev.salary
      } : null);
    }

    const targetEmp = employees.find(e => e.id === empId);
    const actorName = currentRole === 'SUPER_ADMIN'
      ? 'Ashok (Admin / Managing Director)'
      : 'Bhargavi (HR Admin Lead)';

    const newLog = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-GB'),
      actor: actorName,
      role: currentRole,
      action: 'UPDATED_EMPLOYEE_COMPENSATION_OR_LETTER',
      entity: 'Employee Compensation & Letters',
      entityId: empId,
      changeSummary: `Modified salary/letter details and re-issued documentation for ${targetEmp?.name || empId} (${empId}).`
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Geofence Terminal Settings Audit Logger
  const handleSaveGeofence = (settings: {
    officeName: string;
    radiusMeters: number;
    shiftStart: string;
    shiftEnd: string;
  }) => {
    const newLog = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-GB'),
      actor: currentRole === 'SUPER_ADMIN' ? 'Ashok (Executive Superior)' : 'Bhargavi (Lead HRBP)',
      role: currentRole,
      action: 'UPDATE_GEOFENCE_TERMINAL',
      entity: 'Terminal & Geofence',
      entityId: 'TERMINAL-HYD-01',
      changeSummary: `Reconfigured geofence boundary: ${settings.officeName} (Radius: ${settings.radiusMeters}m, Shift: ${settings.shiftStart} - ${settings.shiftEnd})`
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Filtered Navigation Handler (e.g. from Stat Cards & Department Cards)
  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string | null>(null);

  const scrollToTopImmediate = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.scrollTop = 0;
    }
  };

  React.useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  React.useEffect(() => {
    scrollToTopImmediate();
    const timer = requestAnimationFrame(() => scrollToTopImmediate());
    return () => cancelAnimationFrame(timer);
  }, [activeTab, currentRole, selectedDetailEmployee?.id, selectedDepartmentFilter, isAuthenticated, attendanceFilter]);

  const handleNavigateWithFilter = (tab: ActiveTab, filter?: string, dept?: string) => {
    if (filter) {
      setAttendanceFilter(filter);
    } else if (tab === 'attendance') {
      setAttendanceFilter('All');
    }
    if (dept) {
      setSelectedDepartmentFilter(dept);
    }
    setSelectedDetailEmployee(null);
    setActiveTab(tab);
    scrollToTopImmediate();
  };

  const handleTabChange = (tab: ActiveTab) => {
    if (tab === 'employees') {
      setSelectedDepartmentFilter(null);
      setSelectedDetailEmployee(null);
    }
    // Strict RBAC Guard: If an employee tries to access admin-only tabs, redirect safely to dashboard
    if (currentRole === 'EMPLOYEE' && (tab === 'employees' || tab === 'designations' || tab === 'kyc' || tab === 'daily-muster' || tab === 'approvals' || tab === 'geofence' || tab === 'audit')) {
      setActiveTab('dashboard');
      scrollToTopImmediate();
      return;
    }
    setActiveTab(tab);
    scrollToTopImmediate();
  };

  // Dedicated Role Change Handler: Automatically switches interface to that role's primary dashboard!
  const handleRoleChange = (newRole: UserRole) => {
    setCurrentRole(newRole);
    setActiveTab('dashboard'); // Automatically changes interface to the first screen according to the role
    setSelectedDetailEmployee(null);
    setSelectedDepartmentFilter(null);
    scrollToTopImmediate();
  };

  // Counts for Badges
  const pendingKycCount = employees.filter(e => e.kycStatus === 'Under Review' || e.kycStatus === 'Pending').length;
  const pendingApprovalsCount = regularizationRequests.filter(r => r.status === 'Pending').length;

  // If not authenticated, display the full-screen Login Page
  if (!isAuthenticated) {
    return (
      <LoginPage
        onLogin={(role) => {
          setCurrentRole(role);
          setIsAuthenticated(true);
          setActiveTab('dashboard');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#071A3D] flex flex-col antialiased selection:bg-[#155EEF] selection:text-white font-sans">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        currentRole={currentRole}
        employeeCount={employees.length}
        pendingKycCount={pendingKycCount}
        pendingApprovalsCount={pendingApprovalsCount}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onLogout={() => setIsAuthenticated(false)}
      />

      {/* Main Layout Area */}
      <div className={`flex-1 flex flex-col bg-white transition-all duration-300 ${isSidebarCollapsed ? 'pl-20' : 'pl-64'}`}>
        
        {/* Top Header Bar */}
        <Header
          currentRole={currentRole}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onLogout={() => setIsAuthenticated(false)}
          onNavigate={(tab) => handleNavigateWithFilter(tab)}
          employees={employees}
          onSelectEmployee={(emp) => {
            setSelectedDetailEmployee(emp);
            setActiveTab('employees');
          }}
          currentUser={currentEmployeeUser}
          onRoleChange={handleRoleChange}
        />

        {/* Viewport Content with Role-Specific Interfaces */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl mx-auto w-full bg-white text-[#071A3D]">
          {/* Universal Back Navigation & Breadcrumbs Bar for all sub-pages */}
          {activeTab !== 'dashboard' && (
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-3 border-b border-slate-100 animate-fadeIn no-print">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setSelectedDetailEmployee(null);
                    setActiveTab('dashboard');
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold text-[#071A3D] bg-white hover:bg-[#155EEF] hover:text-white border border-slate-200 hover:border-[#155EEF] rounded-xl transition-all cursor-pointer group active:scale-98"
                  title="Return to Dashboard Overview"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#071A3D] group-hover:text-white group-hover:-translate-x-0.5 transition-transform" />
                  <span>
                    Back to {
                      currentRole === 'SUPER_ADMIN' ? 'Executive Command' :
                      (currentRole === 'HR_ADMIN' || currentRole === 'HR_EXECUTIVE') ? 'HR Operations Hub' :
                      currentRole === 'FINANCE' ? 'Accounts & Payroll Hub' :
                      currentRole === 'MANAGER' ? 'Team Manager Hub' :
                      'Employee Dashboard'
                    }
                  </span>
                </button>

                {/* Breadcrumb Path */}
                <div className="hidden sm:flex items-center gap-2 text-xs text-[#071A3D] font-medium">
                  <span>/</span>
                  <span className="text-[#071A3D] font-bold">
                    {getTabTitle(activeTab, currentRole)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <>
              {currentRole === 'SUPER_ADMIN' && (
                <SuperAdminDashboard 
                  employees={employees}
                  attendanceRecords={attendanceRecords}
                  onNavigate={handleNavigateWithFilter} 
                />
              )}
              {(currentRole === 'HR_ADMIN' || currentRole === 'HR_EXECUTIVE') && (
                <HrDashboard
                  employees={employees}
                  attendanceRecords={attendanceRecords}
                  onNavigate={handleNavigateWithFilter}
                  onOpenAddModal={() => setIsAddEmployeeOpen(true)}
                  onOpenLetterGenerator={handleOpenLetterFor}
                />
              )}
              {currentRole === 'FINANCE' && (
                <FinanceDashboard
                  employees={employees}
                  onNavigate={handleNavigateWithFilter}
                />
              )}
              {currentRole === 'MANAGER' && (
                <ManagerDashboard
                  onNavigate={handleNavigateWithFilter}
                  requests={regularizationRequests}
                  onAction={handleRegularizationAction}
                />
              )}
              {currentRole === 'EMPLOYEE' && (
                <EmployeeDashboard
                  onNavigate={handleNavigateWithFilter}
                  onOpenLetter={handleOpenLetterFor}
                />
              )}
            </>
          )}

          {/* Reference Image 1 & Drilldown: Employees Directory & Detail View */}
          {activeTab === 'employees' && (
            selectedDetailEmployee ? (
              <EmployeeDetailView
                employee={employees.find(e => e.id === selectedDetailEmployee.id) || selectedDetailEmployee}
                initialTab={employeeDetailInitialTab}
                backButtonLabel={
                  detailReturnTab === 'projects'
                    ? 'Back to Projects Hub'
                    : detailReturnTab === 'kyc'
                    ? 'Back to Statutory KYC Desk'
                    : 'Back to Employee Directory'
                }
                onBack={() => {
                  setSelectedDetailEmployee(null);
                  if (detailReturnTab === 'projects') {
                    setActiveTab('projects');
                  } else if (detailReturnTab === 'kyc') {
                    setActiveTab('kyc');
                  }
                  scrollToTopImmediate();
                }}
                onOpenLetterGenerator={handleOpenLetterFor}
                attendanceRecords={attendanceRecords}
                currentRole={currentRole}
                onDeleteEmployee={handleDeleteEmployee}
                onVerifyKyc={handleVerifyKyc}
                onUpdateEmployee={handleUpdateEmployee}
              />
            ) : (
              <EmployeeDirectory
                employees={employees}
                attendanceRecords={attendanceRecords}
                selectedDepartment={selectedDepartmentFilter}
                onSelectDepartment={setSelectedDepartmentFilter}
                onSelectEmployee={(emp) => {
                  setSelectedDetailEmployee(emp);
                  setEmployeeDetailInitialTab('overview');
                  setDetailReturnTab('employees');
                  scrollToTopImmediate();
                }}
                onOpenAddModal={() => setIsAddEmployeeOpen(true)}
                onOpenLetterGenerator={handleOpenLetterFor}
                currentRole={currentRole}
                onDeleteEmployee={handleDeleteEmployee}
              />
            )
          )}

          {/* Projects & Workforce Allocation Hub */}
          {activeTab === 'projects' && (
            <ProjectsHub
              employees={employees}
              onSelectEmployee={(emp) => {
                setSelectedDetailEmployee(emp);
                setEmployeeDetailInitialTab('projects');
                setDetailReturnTab('projects');
                setActiveTab('employees');
                scrollToTopImmediate();
              }}
            />
          )}

          {/* Reference Image 2: Designations & Titles Directory */}
          {activeTab === 'designations' && (
            <DesignationsView
              employees={employees}
              onSelectDepartment={(dept) => handleNavigateWithFilter('employees', undefined, dept)}
            />
          )}

          {/* Reference Image 3: KYC Verification Desk */}
          {activeTab === 'kyc' && (
            <KycVerificationDesk
              employees={employees}
              onVerifyDocument={handleVerifyKyc}
              onSelectEmployee={(emp) => {
                setSelectedDetailEmployee(emp);
                setEmployeeDetailInitialTab('kyc');
                setDetailReturnTab('kyc');
                setActiveTab('employees');
                scrollToTopImmediate();
              }}
            />
          )}

          {/* Letters & Templates: Interactive Corporate Document Engine & Letter Generator Studio */}
          {(activeTab === 'letters' || activeTab === 'my-documents') && (
            currentRole === 'EMPLOYEE' ? (
              <EmployeeLettersView 
                employee={currentEmployeeUser} 
                leaveApplications={leaveApplications}
              />
            ) : (
              <DocumentEngineView
                employees={employees}
                leaveApplications={leaveApplications}
                currentRole={currentRole}
                onUpdateLeaveStatus={handleUpdateLeaveStatus}
                onIssueLetter={handleIssueLetter}
                onUpdateEmployee={handleUpdateEmployee}
                issuedLetters={issuedLetters}
              />
            )
          )}

          {/* Roster: Unified Shift, Leave & Holiday Scheduling Hub (HR Master Matrix & Employee Self-Service) */}
          {activeTab === 'roster' && (
            currentRole === 'EMPLOYEE' ? (
              <EmployeeRosterView 
                employee={currentEmployeeUser} 
                rosterMap={rosterMap}
                holidays={companyHolidays}
              />
            ) : (
              <RosterView
                employees={employees}
                currentRole={currentRole}
                onLogAudit={handleLogRosterAudit}
                rosterMap={rosterMap}
                setRosterMap={setRosterMap}
                holidays={companyHolidays}
                setHolidays={setCompanyHolidays}
              />
            )
          )}

          {/* Attendance Log (Personal check-in/out history for Employee, live operations stream for Admins) */}
          {activeTab === 'attendance' && (
            currentRole === 'EMPLOYEE' ? (
              <EmployeeAttendanceView employee={currentEmployeeUser} />
            ) : (
              <TodayAttendance 
                attendanceRecords={attendanceRecords} 
                activeFilter={attendanceFilter}
                onFilterChange={setAttendanceFilter}
              />
            )
          )}

          {/* Reference Image 4: Daily & Muster Attendance Report */}
          {activeTab === 'daily-muster' && (
            <DailyMusterView
              employees={employees}
              attendanceRecords={attendanceRecords}
              onSelectDepartment={(dept) => handleNavigateWithFilter('attendance', undefined, dept)}
            />
          )}

          {/* Approvals */}
          {activeTab === 'approvals' && (
            <ApprovalsQueue
              requests={regularizationRequests}
              onAction={handleRegularizationAction}
            />
          )}

          {/* Payroll: Corporate Processing Engine for Management/HR/Finance & Self-Service Payslips for Employees */}
          {(activeTab === 'payroll' || activeTab === 'my-payslips') && (
            currentRole === 'EMPLOYEE' ? (
              <EmployeePayslipsView 
                employee={currentEmployeeUser} 
              />
            ) : (
              <PayrollWorkflow
                employees={employees}
                currentRole={currentRole}
                onUpdateEmployee={handleUpdateEmployee}
              />
            )
          )}

          {/* Geofencing */}
          {activeTab === 'geofence' && (
            <GeofenceSettings onSaveSettings={handleSaveGeofence} />
          )}

          {/* Audit Logs */}
          {activeTab === 'audit' && (
            <AuditLogsView logs={auditLogs} />
          )}

          {/* Universal Safety Fallback to prevent blank white screens */}
          {![
            'dashboard', 'employees', 'projects', 'designations', 'kyc', 'letters', 
            'my-documents', 'roster', 'attendance', 'daily-muster', 'approvals', 
            'payroll', 'my-payslips', 'geofence', 'audit'
          ].includes(activeTab) && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs max-w-lg mx-auto mt-12 animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Module View</h3>
              <p className="text-sm text-slate-500 mb-6">
                This section is being synchronized or is unavailable for your current permissions.
              </p>
              <button
                onClick={() => setActiveTab('dashboard')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Return to Dashboard
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      
      {/* 1. Employee Details Slide-over Drawer (Quick inspect fallback) */}
      <EmployeeDrawer
        employee={selectedDrawerEmployee}
        onClose={() => setSelectedDrawerEmployee(null)}
        onGenerateLetter={handleOpenLetterFor}
      />

      {/* 3. Add Employee 3-Step Wizard */}
      <AddEmployeeModal
        isOpen={isAddEmployeeOpen}
        onClose={() => setIsAddEmployeeOpen(false)}
        onAddEmployee={handleAddEmployee}
        existingCount={employees.length}
      />

      {/* 4. Letter Generator & PDF Viewer Modal */}
      <LetterGeneratorModal
        isOpen={isLetterGeneratorOpen}
        onClose={() => setIsLetterGeneratorOpen(false)}
        employees={employees}
        initialEmployee={letterEmployee}
        currentRole={currentRole}
        initialLetterType={letterInitialType}
        leaveApplications={leaveApplications}
        onUpdateLeaveStatus={handleUpdateLeaveStatus}
        onIssueLetter={handleIssueLetter}
        onUpdateEmployee={handleUpdateEmployee}
        issuedLetters={issuedLetters}
      />

    </div>
  );
}

export default App;
