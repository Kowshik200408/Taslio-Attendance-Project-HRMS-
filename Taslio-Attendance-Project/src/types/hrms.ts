export type UserRole = 
  | 'SUPER_ADMIN' 
  | 'HR_ADMIN' 
  | 'HR_EXECUTIVE' 
  | 'FINANCE' 
  | 'MANAGER' 
  | 'EMPLOYEE';

export type EmployeeLifecycleStatus = 
  | 'Candidate' 
  | 'Selected' 
  | 'Offer Released' 
  | 'Offer Accepted' 
  | 'Onboarding' 
  | 'Active' 
  | 'Probation' 
  | 'Confirmed' 
  | 'Notice Period' 
  | 'Relieved';

export type KycStatus = 'Pending' | 'Submitted' | 'Under Review' | 'Verified' | 'Rejected';

export interface KycDocument {
  id: string;
  type: 'Aadhaar Card' | 'PAN Card' | 'Passport' | 'Degree Certificate' | 'Experience Letter' | 'Bank Proof';
  documentNumber: string;
  uploadDate: string;
  status: KycStatus;
  rejectionReason?: string;
  previewUrl: string;
}

export interface PayrollAttendance {
  totalCalendarDays: number;
  effectiveWorkingDays: number;
  paidDays: number;
  lopDays: number;
  leaveAvailed: number;
}

export interface SalaryBreakdown {
  basic: number;
  hra: number;
  specialAllowance: number;
  conveyance?: number;
  medical?: number;
  bonus: number;
  customDeduction?: number;
  customDeductionLabel?: string;
  gross: number;
  pf: number;
  esi: number;
  professionalTax: number;
  tds: number;
  lopDeduction?: number;
  totalDeductions: number;
  netSalary: number;
  // Attendance & Pay Period Telemetry
  payrollAttendance?: PayrollAttendance;
  monthDays?: number;
  workingDays?: number;
  presentDays?: number;
  paidLeaves?: number;
  absentDays?: number;
  lopDays?: number;
  payableDays?: number;
}

export interface Employee {
  id: string; // TS-DEV-001
  companyId: string;
  name: string;
  preferredName?: string;
  email: string;
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  department: string;
  designation: string;
  reportingManager: string;
  joiningDate: string;
  workMode: 'On-Site' | 'Hybrid' | 'Remote';
  location: string;
  status: EmployeeLifecycleStatus;
  avatar: string;
  bankDetails: {
    accountNumber: string;
    ifsc: string;
    bankName: string;
    pan: string;
  };
  salary: SalaryBreakdown;
  payrollAttendance?: PayrollAttendance;
  projectsProfile?: EmployeeProjectProfile;
  kycStatus: KycStatus;
  kycDocuments: KycDocument[];
  customLetterNotes?: {
    appointmentSubject?: string;
    appointmentIntro?: string;
    offerSubject?: string;
    offerIntro?: string;
    leaveSubject?: string;
    leaveIntro?: string;
    confirmationSubject?: string;
    confirmationPurpose?: string;
    reissuedCount?: number;
    lastModifiedAt?: string;
    lastModifiedBy?: string;
  };
}

export type AttendanceStatus = 
  | 'Present' 
  | 'Late' 
  | 'Half Day' 
  | 'Absent' 
  | 'WFH' 
  | 'Leave' 
  | 'Long Leave'
  | 'Holiday' 
  | 'Week Off' 
  | 'On Duty';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  avatar: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  duration?: string;
  status: AttendanceStatus;
  workStatus?: 'Still Working' | 'Exited' | 'Absent' | 'On Leave';
  punchLocation?: string;
  officeName: string;
  geofenceVerified: boolean;
  distanceFromOfficeMeters: number;
  device: string;
  // Enhanced Absence & Leave tracking fields
  leaveType?: 'Casual Leave' | 'Sick Leave' | 'Earned Leave' | 'Medical Leave' | 'Maternity Leave' | 'Single Day Unplanned' | 'Annual Privilege Leave';
  leaveFrom?: string; // e.g., '2026-09-22' or '2026-09-18'
  leaveTo?: string;   // e.g., '2026-09-22' or '2026-09-26'
  leaveDurationDays?: number; // e.g. 1 or 9
  leaveReason?: string; // e.g. 'Post-surgery recovery' or 'Personal emergency'
  isLongLeave?: boolean;
}

export interface RegularizationRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  avatar: string;
  department: string;
  type: 'WFH Request' | 'Attendance Correction' | 'Leave Application';
  date: string;
  details: string;
  reason: string;
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export type PayrollStage = 
  | 'Draft' 
  | 'Calculated' 
  | 'HR Review' 
  | 'Finance Review' 
  | 'Approved' 
  | 'Locked';

export interface PayrollRunSummary {
  id: string;
  month: string;
  year: number;
  totalHeadcount: number;
  totalWorkingDays: number;
  totalGrossPay: number;
  totalDeductions: number;
  totalNetPayout: number;
  stage: PayrollStage;
  updatedAt: string;
  approvedBy?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: UserRole;
  action: string;
  entity: string;
  entityId: string;
  changeSummary: string;
}

export interface LeaveApplication {
  id: string;
  employeeId: string;
  employeeName: string;
  avatar: string;
  department: string;
  designation: string;
  leaveType: 'Annual Privilege Leave' | 'Sick Leave' | 'Casual Leave' | 'Maternity Leave' | 'Emergency Leave';
  fromDate: string;
  toDate: string;
  durationDays: number;
  reason: string;
  appliedDate: string;
  status: 'Accepted' | 'Pending' | 'Rejected';
  approvedBy?: string;
  approvedDate?: string;
}

// ==========================================
// Project & Resource Management Types
// ==========================================

export type ProjectCategory = 'in_progress' | 'pipeline' | 'completed';
export type ProjectPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type AllocationCapacity = '100% Fully Allocated' | '50% Partially Allocated' | 'Available on Bench';

export interface ProjectTeamMember {
  employeeId: string;
  employeeName: string;
  role: string;
  currentActivity?: string; // What they are actively doing on this project
  allocationPercentage: number;
  avatar: string;
  department: string;
  designation?: string;
  joinedDate?: string;
}

export interface Project {
  id: string; // e.g., 'PRJ-2026-001'
  name: string;
  client: string;
  description: string;
  category: ProjectCategory;
  priority: ProjectPriority;
  projectLead: {
    id: string;
    name: string;
    avatar: string;
    role: string;
  };
  startDate: string;
  targetDate?: string;
  completionDate?: string;
  progressPercentage: number;
  requiredHeadcount?: number;
  requiredSkills: string[];
  techStack: string[];
  teamMembers: ProjectTeamMember[];
  budget?: string;
  deliverables?: string[];
}

export interface PastProject {
  id: string;
  name: string;
  client: string;
  role: string;
  duration: string;
  completedDate: string;
  techStack: string[];
  description: string;
  outcome: string;
}

export interface CurrentProjectAssignment {
  projectId: string;
  projectName: string;
  client: string;
  role: string;
  currentActivity?: string;
  allocationPercentage: number;
  startDate: string;
  rollOffDate?: string;
  projectManager: string;
  canTakeAnotherProject: boolean;
}

export interface EmployeeProjectProfile {
  capacityStatus: AllocationCapacity;
  allocationPercentage: number; // 100, 50, or 0
  canTakeAnotherProject: boolean;
  currentProject?: CurrentProjectAssignment;
  benchActivity?: string; // What they are doing while available on bench
  rollOffDate?: string;
  primarySkills: string[];
  pastProjects: PastProject[];
}

// ==========================================
// Roster Management Types
// ==========================================

export type ShiftCode = 'DAY' | 'AFTERNOON' | 'NIGHT' | 'GENERAL' | 'FLEXI';

export type RosterStatusCode = 'WORKING' | 'WEEK_OFF' | 'LEAVE' | 'HOLIDAY';

export interface ShiftDefinition {
  id: ShiftCode;
  name: string;
  code: string;
  startTime: string; // e.g. "09:30"
  endTime: string;   // e.g. "18:30"
  durationHours: number;
  description: string;
  badgeClass: string;
  cellClass: string;
}

export interface CompanyHoliday {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  type: 'National' | 'Festival' | 'Company' | 'Restricted';
  description?: string;
}

export interface RosterEntry {
  id: string; // ROST-2026-10-07-TS-ENG-001
  employeeId: string;
  employeeName: string;
  department: string;
  designation: string;
  date: string; // YYYY-MM-DD
  shiftCode: ShiftCode;
  status: RosterStatusCode;
  shiftName: string;
  startTime: string;
  endTime: string;
  leaveType?: 'CL' | 'SL' | 'PL' | 'LWP';
  holidayName?: string;
  notes?: string;
  updatedBy: string; // HR / Admin name
  updatedAt: string; // ISO string
}

