import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Building, 
  MapPin, 
  Briefcase, 
  Calendar, 
  Mail, 
  Phone, 
  ShieldCheck, 
  FileText, 
  Download, 
  CheckCircle2, 
  XCircle,
  Clock, 
  Home, 
  AlertCircle,
  GraduationCap,
  Award,
  CreditCard,
  User,
  Building2,
  FileCode2,
  ExternalLink,
  Trash2,
  AlertTriangle,
  FolderKanban,
  Layers,
  UserCheck,
  Sparkles,
  Code2,
  Printer,
  Eye
} from 'lucide-react';
import { Employee, AttendanceRecord, UserRole } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';
import { PayslipModal } from '../payroll/PayslipModal';
import { calculatePayroll } from '../../utils/payrollUtils';
import { getEmployeeProjectProfile } from '../../data/projectData';
import { 
  downloadAppointmentLetterPDF, 
  downloadOfferLetterPDF, 
  downloadConfirmationLetterPDF 
} from '../../utils/pdfGenerator';

interface EmployeeDetailViewProps {
  employee: Employee;
  onBack: () => void;
  onOpenLetterGenerator?: (emp: Employee, type?: 'confirmation' | 'appointment' | 'offer' | 'leave_acceptance') => void;
  attendanceRecords?: AttendanceRecord[];
  currentRole?: UserRole;
  onDeleteEmployee?: (empId: string) => void;
  onVerifyKyc?: (empId: string, docId: string, status: 'Verified' | 'Rejected') => void;
  onUpdateEmployee?: (empId: string, updates: Partial<Employee>) => void;
  initialTab?: DetailTab;
  backButtonLabel?: string;
}

type DetailTab = 'overview' | 'personal' | 'employment' | 'projects' | 'attendance' | 'payroll' | 'documents' | 'kyc';

export const EmployeeDetailView: React.FC<EmployeeDetailViewProps> = ({
  employee,
  onBack,
  onOpenLetterGenerator,
  attendanceRecords = [],
  currentRole,
  onDeleteEmployee,
  onVerifyKyc,
  onUpdateEmployee,
  initialTab,
  backButtonLabel
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>(initialTab || 'overview');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPayslipModal, setShowPayslipModal] = useState(false);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, employee.id]);

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeTab, employee.id]);

  // Dynamic attendance and payroll calculations
  const payroll = calculatePayroll(employee);
  const projectProfile = employee.projectsProfile || getEmployeeProjectProfile(employee);

  // Compute initials for avatar badge
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  // Monthly stats & Today Attendance status
  const empAttendance = attendanceRecords.filter(a => a.employeeId === employee.id);
  const todayAttendance = attendanceRecords.find(a => a.employeeId === employee.id);
  const isAbsentToday = todayAttendance?.status === 'Absent';
  const isLongLeave = todayAttendance?.status === 'Long Leave' || todayAttendance?.status === 'Leave';

  const presentCount = empAttendance.filter(a => a.status === 'Present').length || (isAbsentToday || isLongLeave ? 14 : 21);
  const lateCount = empAttendance.filter(a => a.status === 'Late').length || (employee.id === 'TS-FIN-001' ? 1 : 0);
  const wfhCount = empAttendance.filter(a => a.status === 'WFH').length || (employee.id === 'TS-ENG-002' ? 1 : 0);
  const absentCount = isAbsentToday ? 1 : 0;
  const leaveCount = isLongLeave ? (todayAttendance?.leaveDurationDays || 9) : 0;

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Breadcrumb Navigation matching Reference Image 1 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <button 
            onClick={onBack}
            className="hover:text-indigo-600 transition flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Departments</span>
          </button>
          <span>/</span>
          <span className="text-slate-500">{employee.department}</span>
          <span>/</span>
          <span className="text-indigo-600 font-semibold">{employee.id} • {employee.name}</span>
        </div>

        <button
          onClick={onBack}
          className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backButtonLabel || 'Back to List'}</span>
        </button>
      </div>

      {/* Profile Header Card matching Reference Image 1 */}
      <div className="rounded-3xl p-6 bg-white border border-slate-200/90 shadow-sm relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            {/* Initials Avatar Box */}
            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 text-[#155EEF] font-black text-2xl flex items-center justify-center shrink-0">
              {getInitials(employee.name)}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm font-bold text-[#155EEF] bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200">
                  {employee.id}
                </span>
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {employee.name}
                </h1>
                <span className="text-sm font-semibold text-slate-600">
                  • {employee.designation}
                </span>
              </div>

              {/* Metadata row */}
              <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  {employee.department}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {employee.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                  {employee.workMode}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Joined {employee.joiningDate}
                </span>
              </div>
            </div>
          </div>

          <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-3">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              <span>{employee.status}</span>
            </div>

            <div className="flex items-center gap-2">
              {onOpenLetterGenerator && (
                <button
                  onClick={() => onOpenLetterGenerator(employee)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Issue Letter</span>
                </button>
              )}

              {(currentRole === 'SUPER_ADMIN' || currentRole === 'HR_ADMIN') && onDeleteEmployee && (
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
                  title="Remove employee from system"
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                  <span>Delete Employee</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sub-Tabs Bar matching Reference Image 1 */}
        <div className="flex items-center gap-6 mt-6 pt-4 border-t border-slate-100 overflow-x-auto text-xs font-semibold">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'personal', label: 'Personal' },
            { id: 'employment', label: 'Employment' },
            { id: 'projects', label: 'Projects & Allocation' },
            { id: 'attendance', label: 'Attendance' },
            { id: 'payroll', label: 'Payroll' },
            { id: 'documents', label: 'Documents' },
            { id: 'kyc', label: 'KYC' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as DetailTab)}
              className={`pb-2 transition relative whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-indigo-600 border-b-2 border-indigo-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: OVERVIEW (Matching Reference Image 1) */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Active Status Alert Banner for Absent or Long Leave */}
          {isAbsentToday && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 flex items-start gap-3 shadow-sm">
              <div className="p-2 rounded-xl bg-rose-100 text-rose-600 shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-rose-950 uppercase tracking-wider">
                    Absent on 22 Sep 2026 (Single Day)
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 font-semibold">
                    Unplanned Casual Absence
                  </span>
                </div>
                <p className="text-xs text-rose-800 mt-1">
                  <strong>Absence Reason:</strong> {todayAttendance?.leaveReason || 'Personal family emergency - single day unplanned absence'}. No biometric punch or GPS geofence was recorded for today's shift.
                </p>
              </div>
            </div>
          )}

          {isLongLeave && (
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-purple-950 flex items-start gap-3 shadow-sm">
              <div className="p-2 rounded-xl bg-purple-100 text-purple-700 shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-purple-950 uppercase tracking-wider">
                    On Approved Long Leave: From {todayAttendance?.leaveFrom || '18 Sep 2026'} to {todayAttendance?.leaveTo || '26 Sep 2026'}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200 font-semibold">
                    {todayAttendance?.leaveDurationDays || 9} Days Duration
                  </span>
                </div>
                <p className="text-xs text-purple-800 mt-1">
                  <strong>Medical Reason:</strong> {todayAttendance?.leaveReason || 'Post-operative orthopedic knee surgery recovery and doctor-mandated rest'}. Authorized by HR Business Partner.
                </p>
              </div>
            </div>
          )}

          {/* Employment Summary Section */}
          <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 tracking-tight mb-4">
              Employment Summary
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Department</span>
                <span className="text-xs font-bold text-slate-900">{employee.department}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Designation</span>
                <span className="text-xs font-bold text-slate-900">{employee.designation}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Reporting Manager</span>
                <span className="text-xs font-bold text-slate-900">{employee.reportingManager}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Employment Type</span>
                <span className="text-xs font-bold text-slate-900">Full Time Permanent</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Work Mode</span>
                <span className="text-xs font-bold text-slate-900">{employee.workMode}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Joining Date</span>
                <span className="text-xs font-bold text-slate-900">{employee.joiningDate}</span>
              </div>
            </div>
          </div>

          {/* This Month at a Glance (5 Stat Cards matching Reference Image 1) */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 tracking-tight mb-3">
              This Month at a Glance
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 text-left shadow-sm">
                <span className="text-2xl font-black text-slate-900 block font-mono">{presentCount}</span>
                <span className="text-xs text-slate-500 mt-1 block">Present</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 text-left shadow-sm">
                <span className="text-2xl font-black text-rose-600 block font-mono">{absentCount}</span>
                <span className="text-xs text-slate-500 mt-1 block">Absent</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 text-left shadow-sm">
                <span className="text-2xl font-black text-amber-600 block font-mono">{lateCount}</span>
                <span className="text-xs text-slate-500 mt-1 block">Late</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 text-left shadow-sm">
                <span className="text-2xl font-black text-cyan-600 block font-mono">{wfhCount}</span>
                <span className="text-xs text-slate-500 mt-1 block">WFH</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 text-left shadow-sm">
                <span className="text-2xl font-black text-purple-600 block font-mono">{leaveCount}</span>
                <span className="text-xs text-slate-500 mt-1 block">Leave</span>
              </div>
            </div>
          </div>

          {/* KYC Status Cards (4 Cards matching Reference Image 1) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                  KYC Status
                </h2>
                <StatusBadge status={employee.kycStatus} />
              </div>
              <div className="flex items-center gap-2">
                {onVerifyKyc && employee.kycStatus !== 'Verified' && (
                  <button
                    onClick={() => onVerifyKyc(employee.id, employee.kycDocuments?.[0]?.id || 'ALL', 'Verified')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#155EEF] hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approve & Verify KYC
                  </button>
                )}
                <button
                  onClick={() => setActiveTab('kyc')}
                  className="text-xs font-bold text-[#155EEF] hover:underline cursor-pointer"
                >
                  Open KYC Proofs →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Aadhaar */}
              <div onClick={() => setActiveTab('kyc')} className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 flex items-center justify-between shadow-sm cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-cyan-600">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Aadhaar</span>
                    <span className="text-[10px] text-slate-500 font-mono">XXXX-XXXX-4589</span>
                  </div>
                </div>
                <StatusBadge status={employee.kycStatus} />
              </div>

              {/* PAN */}
              <div onClick={() => setActiveTab('kyc')} className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 flex items-center justify-between shadow-sm cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-indigo-600">
                    <FileCode2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">PAN</span>
                    <span className="text-[10px] text-slate-500 font-mono">{employee.bankDetails?.pan || 'ABCPS1234F'}</span>
                  </div>
                </div>
                <StatusBadge status={employee.kycStatus} />
              </div>

              {/* Education Certificate */}
              <div onClick={() => setActiveTab('kyc')} className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 flex items-center justify-between shadow-sm cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-purple-600">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Education</span>
                    <span className="text-[10px] text-slate-500">B.Tech / Degree</span>
                  </div>
                </div>
                <StatusBadge status={employee.kycStatus} />
              </div>

              {/* Experience Certificate */}
              <div onClick={() => setActiveTab('kyc')} className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 flex items-center justify-between shadow-sm cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-amber-600">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Experience</span>
                    <span className="text-[10px] text-slate-500">Previous Relieving</span>
                  </div>
                </div>
                <StatusBadge status={employee.kycStatus} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PERSONAL */}
      {activeTab === 'personal' && (
        <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-6">
          <h2 className="text-sm font-bold text-slate-900 tracking-tight">Personal & Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
            <div>
              <span className="text-slate-500 block mb-1">Full Legal Name</span>
              <span className="text-slate-900 font-semibold">{employee.name}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Gender</span>
              <span className="text-slate-900 font-semibold">{employee.gender || 'Not specified'}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Date of Birth</span>
              <span className="text-slate-900 font-semibold">{employee.dob || '1995-06-15'}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Corporate Email</span>
              <span className="text-indigo-600 font-semibold">{employee.email}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Primary Phone</span>
              <span className="text-slate-900 font-semibold">{employee.phone || '+91 98765 43210'}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Office Location</span>
              <span className="text-slate-900 font-semibold">{employee.location}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <h3 className="text-xs font-bold text-slate-900 mb-3">Bank Account & Disbursal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px]">Bank Name</span>
                <span className="text-slate-900 font-semibold">{employee.bankDetails?.bankName || 'HDFC Bank'}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px]">Account Number</span>
                <span className="text-slate-900 font-mono font-semibold">{employee.bankDetails?.accountNumber || '•••• •••• 8912'}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px]">IFSC Code</span>
                <span className="text-slate-900 font-mono font-semibold">{employee.bankDetails?.ifsc || 'HDFC0001245'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EMPLOYMENT */}
      {activeTab === 'employment' && (
        <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-6">
          <h2 className="text-sm font-bold text-slate-900 tracking-tight">Organization & Job Role</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div>
              <span className="text-slate-500 block mb-1">Employee ID</span>
              <span className="text-indigo-600 font-mono font-bold">{employee.id}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Department</span>
              <span className="text-slate-900 font-semibold">{employee.department}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Official Designation</span>
              <span className="text-slate-900 font-semibold">{employee.designation}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Reporting Authority</span>
              <span className="text-slate-900 font-semibold">{employee.reportingManager}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Lifecycle State</span>
              <span className="text-slate-900 font-semibold">{employee.status}</span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Work Arrangement</span>
              <span className="text-slate-900 font-semibold">{employee.workMode}</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB: PROJECTS & ALLOCATION */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          {/* 1. Capacity & Workload Availability Status Banner */}
          <div className={`p-5 rounded-2xl border shadow-sm ${
            projectProfile.capacityStatus === '100% Fully Allocated'
              ? 'bg-rose-50/70 border-rose-200 text-rose-950'
              : projectProfile.capacityStatus === '50% Partially Allocated'
              ? 'bg-amber-50/70 border-amber-200 text-amber-950'
              : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/60">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${
                  projectProfile.capacityStatus === '100% Fully Allocated'
                    ? 'bg-rose-100 text-rose-700'
                    : projectProfile.capacityStatus === '50% Partially Allocated'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}>
                  <FolderKanban className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold tracking-tight">Workload & Project Capacity Status</h2>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${
                      projectProfile.capacityStatus === '100% Fully Allocated'
                        ? 'bg-rose-100 text-rose-800 border-rose-300'
                        : projectProfile.capacityStatus === '50% Partially Allocated'
                        ? 'bg-amber-100 text-amber-800 border-amber-300'
                        : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    }`}>
                      {projectProfile.capacityStatus}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5 opacity-80">
                    {projectProfile.capacityStatus === '100% Fully Allocated'
                      ? 'Employee is committed full-time to their current project. Cannot be placed in another project without overloading.'
                      : projectProfile.capacityStatus === '50% Partially Allocated'
                      ? 'Employee is deployed part-time on current project. Has 50% capacity available for 1 additional project assignment.'
                      : 'Employee has zero active client commitments. Available on the Bench Pool for immediate assignment to upcoming projects.'}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <span className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border ${
                  projectProfile.canTakeAnotherProject
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-rose-100 text-rose-800 border-rose-300'
                }`}>
                  {projectProfile.canTakeAnotherProject ? '✓ Ready for New Assignment' : '✕ At Full Capacity'}
                </span>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs">
              <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">Allocation Bandwidth</span>
                <span className="text-lg font-black font-mono text-slate-900 block mt-0.5">
                  {projectProfile.allocationPercentage}%
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">Can Take Another Project?</span>
                <span className={`text-xs font-bold block mt-1.5 ${
                  projectProfile.canTakeAnotherProject ? 'text-emerald-700' : 'text-rose-700'
                }`}>
                  {projectProfile.canTakeAnotherProject ? 'Yes (Has Free Bandwidth)' : 'No (Already 100% Committed)'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">Expected Roll-Off Date</span>
                <span className="text-xs font-bold font-mono text-slate-900 block mt-1.5">
                  {projectProfile.rollOffDate || 'Immediate (On Bench)'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">Assignment State</span>
                <span className="text-xs font-bold text-slate-900 block mt-1.5">
                  {projectProfile.currentProject ? 'Client Active' : 'Talent Pool / Bench'}
                </span>
              </div>
            </div>
          </div>

          {/* 2. Current Active Project Assignment */}
          <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">Current Project Engagement</h3>
              </div>
              {projectProfile.currentProject && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {projectProfile.currentProject.projectId}
                </span>
              )}
            </div>

            {projectProfile.currentProject ? (
              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-slate-950">
                      {projectProfile.currentProject.projectName}
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Client: <strong className="text-slate-900">{projectProfile.currentProject.client}</strong>
                    </p>
                  </div>
                  <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 w-max">
                    In-Progress • {projectProfile.currentProject.allocationPercentage}% Capacity
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs border-t border-slate-200">
                  <div>
                    <span className="text-slate-500 text-[10px] block">Assigned Project Role</span>
                    <strong className="text-slate-900 block mt-0.5">{projectProfile.currentProject.role}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">Reporting Project Lead</span>
                    <strong className="text-slate-900 block mt-0.5">{projectProfile.currentProject.projectManager}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">Duration / Roll-Off</span>
                    <strong className="text-slate-900 block mt-0.5 font-mono">
                      {projectProfile.currentProject.startDate} → {projectProfile.currentProject.rollOffDate || 'Ongoing'}
                    </strong>
                  </div>
                </div>

                {projectProfile.currentProject.currentActivity && (
                  <div className="pt-2 text-xs border-t border-slate-200">
                    <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider block">
                      Current Activity & Daily Responsibilities
                    </span>
                    <p className="text-slate-800 text-xs mt-1 bg-white p-2.5 rounded-lg border border-slate-200/80 font-medium">
                      {projectProfile.currentProject.currentActivity}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-slate-50/60 border border-dashed border-slate-300 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Currently in Available Bench Pool (100% Free)</h4>
                  <p className="text-[11px] text-slate-500 max-w-md mx-auto mt-0.5">
                    This employee has 0% client allocation and is ready for immediate deployment to projects.
                  </p>
                </div>

                {projectProfile.benchActivity && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-left max-w-lg mx-auto">
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                      Current Bench Focus / Upskilling Activity:
                    </span>
                    <p className="text-xs text-emerald-950 font-medium mt-0.5">
                      {projectProfile.benchActivity}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 3. Primary Technical Skills Matrix */}
          <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <Code2 className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">Technical Skills & Competencies</h3>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {projectProfile.primarySkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-50/70 text-indigo-700 border border-indigo-200 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3 h-3 text-indigo-500" />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* 4. Past Projects & Track Record */}
          <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                  Past Project History & Track Record ({projectProfile.pastProjects.length} Completed)
                </h3>
              </div>
              <span className="text-[10px] text-slate-500">Verified Client Deliveries</span>
            </div>

            <div className="space-y-3">
              {projectProfile.pastProjects.map((past) => (
                <div key={past.id} className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 space-y-2 hover:border-slate-300 transition">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-xs text-slate-900">{past.name}</h4>
                        <span className="font-mono text-[10px] text-slate-400">({past.id})</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Client: <strong className="text-slate-800">{past.client}</strong> • Role: <strong className="text-indigo-700">{past.role}</strong>
                      </p>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-[10px] font-mono text-slate-500 block">{past.duration}</span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Completed ({past.completedDate})
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    {past.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] text-slate-400 font-semibold">Tech Stack:</span>
                      {past.techStack.map((tech, tIdx) => (
                        <span key={tIdx} className="text-[10px] px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200 font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="text-[10px] font-medium text-slate-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      ★ {past.outcome}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 tracking-tight">Attendance & Biometric Punches</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 text-[10px] uppercase font-semibold bg-slate-50/50">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Check-In</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Geofence</th>
                  <th className="py-2.5 px-3">Device / Method</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {empAttendance.length === 0 ? (
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3 px-3">22 Sep 2026</td>
                    <td className="py-3 px-3">09:15 AM</td>
                    <td className="py-3 px-3"><span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">Present</span></td>
                    <td className="py-3 px-3 text-emerald-700 font-medium">✓ In 100m (28m)</td>
                    <td className="py-3 px-3 font-mono text-[11px] text-slate-600">iOS / ESSL</td>
                  </tr>
                ) : (
                  empAttendance.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3 font-medium text-slate-800">{rec.date}</td>
                      <td className="py-3 px-3">{rec.checkIn}</td>
                      <td className="py-3 px-3"><StatusBadge status={rec.status} /></td>
                      <td className="py-3 px-3 text-emerald-700 font-medium">{rec.geofenceVerified ? '✓ Verified (28m)' : 'Remote / WFH'}</td>
                      <td className="py-3 px-3 font-mono text-[11px] text-slate-600">{rec.device || 'ESSL Device'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: PAYROLL */}
      {activeTab === 'payroll' && (
        <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-slate-900 tracking-tight">Salary Structure & Payslip</h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200">
                  August 2026 Cycle
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base font-black text-emerald-700 font-mono bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                Net: ₹{payroll.netSalary.toLocaleString('en-IN')}/mo
              </span>
              <button
                type="button"
                onClick={() => setShowPayslipModal(true)}
                className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-2xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{(currentRole === 'SUPER_ADMIN' || currentRole === 'HR_ADMIN' || currentRole === 'HR_EXECUTIVE') ? 'View / Modify Payslip' : 'View Payslip'}</span>
              </button>
            </div>
          </div>

          {/* Attendance & LOP Computation Card */}
          <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Monthly Attendance & LOP Computation
              </span>
              <span className="text-[11px] font-mono text-slate-600">
                Rate / Day: <strong className="text-slate-900">₹{payroll.dailySalary.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> (Gross / {payroll.effectiveWorkingDays}d)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center text-xs">
              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Calendar Days</span>
                <span className="font-bold font-mono text-slate-900">{payroll.monthDays}</span>
              </div>
              <div className="p-2 rounded-lg bg-indigo-50/60 border border-indigo-200">
                <span className="text-[10px] text-indigo-700 block">Working Days</span>
                <span className="font-bold font-mono text-indigo-900">{payroll.workingDays}</span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <span className="text-[10px] text-slate-600 block">Present / Worked</span>
                <span className="font-bold font-mono text-slate-900">{payroll.presentDays}</span>
              </div>
              <div className="p-2 rounded-lg bg-amber-50/60 border border-amber-200">
                <span className="text-[10px] text-amber-700 block">Paid Leave</span>
                <span className="font-bold font-mono text-amber-900">{payroll.paidLeaves}</span>
              </div>
              <div className="p-2 rounded-lg bg-rose-50 border border-rose-200">
                <span className="text-[10px] text-rose-700 block">Absent (LOP)</span>
                <span className="font-bold font-mono text-rose-700">{payroll.lopDays} {payroll.lopDays === 1 ? 'Day' : 'Days'}</span>
              </div>
              <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200">
                <span className="text-[10px] text-emerald-800 block">Payable Days</span>
                <span className="font-bold font-mono text-emerald-800">{payroll.payableDays} Days</span>
              </div>
            </div>

            {payroll.lopDeduction > 0 ? (
              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-[11px] text-rose-800 flex items-center justify-between">
                <span>⚠️ LOP Salary Deduction: {payroll.lopDays} Absent Day{payroll.lopDays > 1 ? 's' : ''} @ ₹{payroll.perDaySalary.toLocaleString('en-IN')}/day</span>
                <strong className="font-mono text-rose-900">-₹{payroll.lopDeduction.toLocaleString('en-IN')}.00</strong>
              </div>
            ) : (
              <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 flex items-center justify-between">
                <span>★ 100% Full Attendance: Worked all {payroll.workingDays} working days • Zero leaves taken</span>
                <strong className="font-mono text-emerald-900">100% Full Payout (₹0 Deductions)</strong>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <span className="font-bold text-slate-800 block mb-2">Earnings Breakdown</span>
              <div className="flex justify-between text-slate-600"><span>Basic Salary</span><span className="text-slate-900 font-mono font-medium">₹{employee.salary.basic.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-slate-600"><span>House Rent Allowance (HRA)</span><span className="text-slate-900 font-mono font-medium">₹{employee.salary.hra.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-slate-600"><span>Special Allowance</span><span className="text-slate-900 font-mono font-medium">₹{employee.salary.specialAllowance.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-slate-600"><span>Performance Bonus</span><span className="text-slate-900 font-mono font-medium">₹{employee.salary.bonus.toLocaleString('en-IN')}</span></div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900"><span>Gross Earnings (A)</span><span className="font-mono text-indigo-700">₹{employee.salary.gross.toLocaleString('en-IN')}</span></div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <span className="font-bold text-slate-800 block mb-2">Deductions Breakdown</span>
              <div className="flex justify-between text-slate-600"><span>Provident Fund (PF)</span><span className="text-rose-600 font-mono font-medium">₹{employee.salary.pf.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-slate-600"><span>Professional Tax (PT)</span><span className="text-rose-600 font-mono font-medium">₹{employee.salary.professionalTax.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-slate-600"><span>TDS / Income Tax</span><span className="text-rose-600 font-mono font-medium">₹{employee.salary.tds.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-slate-600">
                <span>Loss of Pay (LOP Deduction)</span>
                <span className="text-rose-600 font-mono font-medium">
                  {payroll.lopDeduction > 0 ? `-₹${payroll.lopDeduction.toLocaleString('en-IN')}` : '₹0'}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-rose-700"><span>Total Deductions (B)</span><span className="font-mono">₹{payroll.totalDeductions.toLocaleString('en-IN')}</span></div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: DOCUMENTS */}
      {activeTab === 'documents' && (
        <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">Official HR Letters & Agreements</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Employment Confirmation Letter */}
            <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 flex flex-col justify-between gap-3 hover:border-blue-300 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-100 shrink-0">
                  <FileText className="w-5 h-5 text-[#155EEF]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Employment Confirmation Letter</span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-0.5">Ref: SAMPLE/HR/001</span>
                  <span className="text-[10px] text-emerald-600 font-medium block mt-1">Watermarked Letterhead</span>
                </div>
              </div>
              <div className="space-y-1.5 mt-2">
                <button 
                  onClick={() => downloadConfirmationLetterPDF(employee)}
                  className="w-full py-1.5 px-3 rounded-lg bg-[#155EEF] hover:bg-[#071A3D] text-white text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                  title="Directly download Employment Confirmation Letter as PDF binary"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button 
                  onClick={() => onOpenLetterGenerator?.(employee, 'confirmation')}
                  className="w-full py-1 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-medium shadow-2xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Customize & Preview in Letter Studio"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  <span>Preview & Print</span>
                </button>
              </div>
            </div>

            {/* 2. Appointment Letter */}
            <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 flex flex-col justify-between gap-3 hover:border-indigo-300 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-indigo-50 border border-indigo-100 shrink-0">
                  <FileText className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Appointment Letter</span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-0.5">Signed on {employee.joiningDate}</span>
                  <span className="text-[10px] text-slate-500 block mt-1">Annexure A Included</span>
                </div>
              </div>
              <div className="space-y-1.5 mt-2">
                <button 
                  onClick={() => downloadAppointmentLetterPDF(employee)}
                  className="w-full py-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                  title="Directly download Appointment Letter with Annexure A as PDF binary"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button 
                  onClick={() => onOpenLetterGenerator?.(employee, 'appointment')}
                  className="w-full py-1 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-medium shadow-2xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Customize & Preview in Letter Studio"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  <span>Preview & Print</span>
                </button>
              </div>
            </div>

            {/* 3. Offer Letter */}
            <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 flex flex-col justify-between gap-3 hover:border-purple-300 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-purple-50 border border-purple-100 shrink-0">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Offer Letter</span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-0.5">Issued via Taslio HRMS</span>
                  <span className="text-[10px] text-slate-500 block mt-1">Official Offer Terms</span>
                </div>
              </div>
              <div className="space-y-1.5 mt-2">
                <button 
                  onClick={() => downloadOfferLetterPDF(employee)}
                  className="w-full py-1.5 px-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                  title="Directly download Offer Letter as PDF binary"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button 
                  onClick={() => onOpenLetterGenerator?.(employee, 'offer')}
                  className="w-full py-1 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-medium shadow-2xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Customize & Preview in Letter Studio"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  <span>Preview & Print</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: KYC */}
      {activeTab === 'kyc' && (
        <div className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">KYC Identity Proofs & Verification History</h2>
              <StatusBadge status={employee.kycStatus} />
            </div>
            {onVerifyKyc && (
              <div className="flex items-center gap-2">
                {employee.kycStatus !== 'Verified' && (
                  <button
                    onClick={() => onVerifyKyc(employee.id, employee.kycDocuments?.[0]?.id || 'ALL', 'Verified')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#155EEF] hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Approve & Verify All KYC Proofs
                  </button>
                )}
                {employee.kycStatus !== 'Rejected' && (
                  <button
                    onClick={() => onVerifyKyc(employee.id, employee.kycDocuments?.[0]?.id || 'ALL', 'Rejected')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-[#071A3D] border border-slate-200 text-xs font-bold transition-all cursor-pointer"
                  >
                    <XCircle className="w-4 h-4 text-slate-500" />
                    Reject
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {employee.kycDocuments?.map((doc) => (
              <div key={doc.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <img src={doc.previewUrl} alt={doc.type} className="w-16 h-16 rounded-lg object-cover border border-slate-200 shadow-sm shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">{doc.type}</span>
                    <span className="text-[10px] text-slate-500 font-mono block mt-0.5">{doc.documentNumber}</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Uploaded {doc.uploadDate}</span>
                    <div className="mt-2">
                      <StatusBadge status={doc.status} />
                    </div>
                  </div>
                </div>
                {onVerifyKyc && (
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {doc.status !== 'Verified' && (
                      <button
                        onClick={() => onVerifyKyc(employee.id, doc.id, 'Verified')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#155EEF] hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verify
                      </button>
                    )}
                    {doc.status !== 'Rejected' && (
                      <button
                        onClick={() => onVerifyKyc(employee.id, doc.id, 'Rejected')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-[#071A3D] border border-slate-200 text-xs font-bold transition-all cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5 text-slate-500" />
                        Reject
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal (Restricted strictly to HR & Admin) */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 text-slate-900 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">Confirm Employee Deletion</h3>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-200/80 text-xs text-rose-900 space-y-2">
              <p className="font-semibold text-rose-950">
                Are you sure you want to permanently delete this employee?
              </p>
              <div className="p-2.5 rounded-lg bg-white border border-rose-200 font-mono text-xs space-y-1">
                <div>• ID: <strong className="text-indigo-700">{employee.id}</strong></div>
                <div>• Name: <strong className="text-slate-900">{employee.name}</strong></div>
                <div>• Department: <strong className="text-slate-700">{employee.department}</strong></div>
                <div>• Designation: <strong className="text-slate-700">{employee.designation}</strong></div>
              </div>
              <p className="text-[11px] text-rose-700 leading-relaxed">
                ⚠️ This will permanently remove the employee from all rosters, attendance telemetry, and salary registers. This operation is recorded in the corporate audit ledger.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onDeleteEmployee) {
                    onDeleteEmployee(employee.id);
                  }
                  setShowDeleteModal(false);
                  onBack();
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-2xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Confirm & Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Official Payslip Modal for HR / Admin inspection */}
      {showPayslipModal && (
        <PayslipModal
          isOpen={showPayslipModal}
          onClose={() => setShowPayslipModal(false)}
          employee={employee}
          month="August"
          year={2026}
          currentRole={currentRole}
          onUpdateEmployee={onUpdateEmployee}
        />
      )}

    </div>
  );
};
