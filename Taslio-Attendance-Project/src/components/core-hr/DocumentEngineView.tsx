import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Printer, 
  Sparkles, 
  CheckCircle2, 
  Award, 
  FileCheck2,
  Edit3,
  RotateCcw,
  Plus,
  Trash2,
  Save,
  X,
  Download
} from 'lucide-react';
import { Employee, UserRole, LeaveApplication } from '../../types/hrms';
import { CorporatePage, preloadLetterhead } from '../common/CorporateLetterhead';
import { numberToWordsINR } from '../../utils/payrollUtils';
import { 
  downloadAppointmentLetterPDF, 
  downloadOfferLetterPDF, 
  downloadConfirmationLetterPDF,
  downloadLeaveAcceptancePDF
} from '../../utils/pdfGenerator';

interface DocumentEngineViewProps {
  employees: Employee[];
  leaveApplications: LeaveApplication[];
  currentRole: UserRole;
  onUpdateLeaveStatus: (leaveId: string, status: 'Accepted' | 'Rejected') => void;
  onIssueLetter: (empId: string, letterType: 'confirmation' | 'appointment' | 'offer' | 'leave_acceptance', issuedBy: string) => void;
  onUpdateEmployee?: (empId: string, updates: Partial<Employee>) => void;
  issuedLetters: Record<string, {
    confirmation?: { issuedAt: string; issuedBy: string };
    appointment?: { issuedAt: string; issuedBy: string };
    offer?: { issuedAt: string; issuedBy: string };
    leave_acceptance?: { issuedAt: string; issuedBy: string };
  }>;
}

export const DocumentEngineView: React.FC<DocumentEngineViewProps> = ({
  employees,
  leaveApplications,
  currentRole,
  onIssueLetter,
  onUpdateEmployee,
  issuedLetters
}) => {
  // Default to Rohan Gupta (TS-ENG-017) or first employee
  const rohanEmp = employees.find(e => e.id === 'TS-ENG-017') || employees[0];
  const [selectedEmpId, setSelectedEmpId] = useState<string>(rohanEmp?.id || '');
  const [letterType, setLetterType] = useState<'confirmation' | 'appointment' | 'offer' | 'leave_acceptance'>('confirmation');
  const [editPurpose, setEditPurpose] = useState<string>('official records and verification purposes');
  const [isBatchMode, setIsBatchMode] = useState<boolean>(false);
  const [issuedNotification, setIssuedNotification] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const currentEmp = employees.find(e => e.id === selectedEmpId) || rohanEmp || employees[0];

  // Strictly restrict modification & re-issue access to HR and Admin only
  const canModifyAndReissue =
    currentRole === 'SUPER_ADMIN' || currentRole === 'HR_ADMIN' || currentRole === 'HR_EXECUTIVE';

  // Editable form state synced with currentEmp
  const [editDesignation, setEditDesignation] = useState(currentEmp?.designation || '');
  const [editDepartment, setEditDepartment] = useState(currentEmp?.department || '');
  const [editJoiningDate, setEditJoiningDate] = useState(currentEmp?.joiningDate || '');
  const [editReportingManager, setEditReportingManager] = useState(currentEmp?.reportingManager || '');
  const [editBasic, setEditBasic] = useState<number>(currentEmp?.salary?.basic || 30000);
  const [editHra, setEditHra] = useState<number>(currentEmp?.salary?.hra || 15000);
  const [editSpecial, setEditSpecial] = useState<number>(currentEmp?.salary?.specialAllowance || 11250);
  const [editConveyance, setEditConveyance] = useState<number>(currentEmp?.salary?.conveyance ?? 3000);
  const [editMedical, setEditMedical] = useState<number>(currentEmp?.salary?.medical ?? 2000);
  const [editBonusIncrement, setEditBonusIncrement] = useState<number>(currentEmp?.salary?.bonus || 0);
  const [editCustomDeduction, setEditCustomDeduction] = useState<number>(currentEmp?.salary?.customDeduction || 0);
  const [editCustomSubject, setEditCustomSubject] = useState<string>('');
  const [editCustomIntro, setEditCustomIntro] = useState<string>('');

  useEffect(() => {
    if (!currentEmp) return;
    setEditDesignation(currentEmp.designation);
    setEditDepartment(currentEmp.department);
    setEditJoiningDate(currentEmp.joiningDate);
    setEditReportingManager(currentEmp.reportingManager);
    setEditBasic(currentEmp.salary?.basic || 30000);
    setEditHra(currentEmp.salary?.hra || 15000);
    setEditSpecial(currentEmp.salary?.specialAllowance || 11250);
    setEditConveyance(currentEmp.salary?.conveyance ?? (currentEmp.id === 'TS-ENG-017' ? 3000 : 2000));
    setEditMedical(currentEmp.salary?.medical ?? (currentEmp.id === 'TS-ENG-017' ? 2000 : 1500));
    setEditBonusIncrement(currentEmp.salary?.bonus || 0);
    setEditCustomDeduction(currentEmp.salary?.customDeduction || 0);
    setEditPurpose(currentEmp.customLetterNotes?.confirmationPurpose || 'official records and verification purposes');
    setEditCustomSubject(
      letterType === 'appointment'
        ? currentEmp.customLetterNotes?.appointmentSubject || ''
        : letterType === 'offer'
        ? currentEmp.customLetterNotes?.offerSubject || ''
        : currentEmp.customLetterNotes?.leaveSubject || ''
    );
    setEditCustomIntro(
      letterType === 'appointment'
        ? currentEmp.customLetterNotes?.appointmentIntro || ''
        : letterType === 'offer'
        ? currentEmp.customLetterNotes?.offerIntro || ''
        : currentEmp.customLetterNotes?.leaveIntro || ''
    );
  }, [currentEmp?.id, letterType]);

  // Leave data for current employee if viewing leave sanction
  const foundLeave = leaveApplications.find(l => l.employeeId === currentEmp?.id);
  const activeLeave: LeaveApplication = foundLeave || {
    id: `leave-${currentEmp?.id || '017'}`,
    employeeId: currentEmp?.id || 'TS-ENG-017',
    employeeName: currentEmp?.name || 'Rohan Gupta',
    avatar: currentEmp?.avatar || '',
    department: currentEmp?.department || 'Engineering',
    designation: currentEmp?.designation || 'Senior Frontend Engineer',
    leaveType: 'Annual Privilege Leave',
    fromDate: '2026-09-24',
    toDate: '2026-09-28',
    durationDays: 4,
    reason: 'Family and personal engagement.',
    appliedDate: '2026-09-21',
    status: 'Accepted',
    approvedBy: 'Bhargavi (HRBP Lead)',
    approvedDate: '2026-09-23'
  };

  const isCurrentlyIssued = !!issuedLetters[currentEmp?.id || '']?.[letterType];

  const handleIssueOrReissue = (customMsg?: string) => {
    const actor = currentRole === 'SUPER_ADMIN' ? 'Ashok (Superior Admin)' : 'Bhargavi (HRBP Lead)';
    onIssueLetter(currentEmp.id, letterType, actor);
    setIssuedNotification(
      customMsg ||
        `Official ${letterType.replace('_', ' ')} has been ${isCurrentlyIssued ? 're-issued' : 'issued'} and published to ${currentEmp.name}'s profile.`
    );
    setTimeout(() => {
      setIssuedNotification(null);
    }, 4500);
  };

  const handleSaveModificationsAndReissue = () => {
    if (!canModifyAndReissue || !currentEmp) return;
    const newGross = Math.max(
      0,
      Number(editBasic || 0) +
        Number(editHra || 0) +
        Number(editSpecial || 0) +
        Number(editConveyance || 0) +
        Number(editMedical || 0) +
        Number(editBonusIncrement || 0) -
        Number(editCustomDeduction || 0)
    );
    const pf = currentEmp.salary.pf || 1800;
    const pt = currentEmp.salary.professionalTax || 200;
    const tds = currentEmp.salary.tds || 5200;
    const totalDeductions = pf + pt + tds + Number(editCustomDeduction || 0);
    const netSalary = Math.max(0, newGross - totalDeductions);

    const actor = currentRole === 'SUPER_ADMIN' ? 'Ashok (Admin)' : 'Bhargavi (HR Admin)';
    const updatedNotes = {
      ...currentEmp.customLetterNotes,
      ...(letterType === 'confirmation'
        ? { confirmationPurpose: editPurpose }
        : letterType === 'appointment'
        ? { appointmentSubject: editCustomSubject, appointmentIntro: editCustomIntro }
        : letterType === 'offer'
        ? { offerSubject: editCustomSubject, offerIntro: editCustomIntro }
        : { leaveSubject: editCustomSubject, leaveIntro: editCustomIntro }),
      reissuedCount: (currentEmp.customLetterNotes?.reissuedCount || 0) + 1,
      lastModifiedAt: new Date().toISOString().split('T')[0],
      lastModifiedBy: actor
    };

    if (onUpdateEmployee) {
      onUpdateEmployee(currentEmp.id, {
        designation: editDesignation,
        department: editDepartment,
        joiningDate: editJoiningDate,
        reportingManager: editReportingManager,
        salary: {
          ...currentEmp.salary,
          basic: Number(editBasic || 0),
          hra: Number(editHra || 0),
          specialAllowance: Number(editSpecial || 0),
          conveyance: Number(editConveyance || 0),
          medical: Number(editMedical || 0),
          bonus: Number(editBonusIncrement || 0),
          customDeduction: Number(editCustomDeduction || 0),
          gross: newGross,
          totalDeductions,
          netSalary
        },
        customLetterNotes: updatedNotes
      });
    }

    setIsEditing(false);
    handleIssueOrReissue(
      `Modified & Re-Issued ${letterType.replace('_', ' ')} for ${currentEmp.name} (${currentEmp.id}) with updated Monthly Gross ₹${newGross.toLocaleString('en-IN')}/-.`
    );
  };

  const handlePrintDocument = async () => {
    await preloadLetterhead();
    document.body.classList.add('printing-modal-active');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing-modal-active');
    }, 1000);
  };

  const handleDownloadDocument = () => {
    if (letterType === 'confirmation') {
      downloadConfirmationLetterPDF(currentEmp, editPurpose);
    } else if (letterType === 'offer') {
      downloadOfferLetterPDF(currentEmp);
    } else if (letterType === 'leave_acceptance') {
      const empFoundLeave = leaveApplications.find(l => l.employeeId === currentEmp.id);
      downloadLeaveAcceptancePDF(currentEmp, empFoundLeave);
    } else {
      downloadAppointmentLetterPDF(currentEmp);
    }
  };

  const refNumber = letterType === 'confirmation'
    ? `SAMPLE/HR/${currentEmp?.id.replace(/[^0-9]/g, '') || '001'}`
    : letterType === 'appointment'
    ? `TASLA/HR/APPT/2026/${currentEmp?.id.replace(/[^0-9]/g, '') || '017'}`
    : letterType === 'offer'
    ? `TASLA/HR/OFFER/2026/${currentEmp?.id.replace(/[^0-9]/g, '') || '084'}`
    : `TASLA/HR/LEAVE/2026/${currentEmp?.department.substring(0, 3).toUpperCase()}/${currentEmp?.id.replace(/[^0-9]/g, '') || '017'}`;

  const issueDate = letterType === 'confirmation'
    ? '15 October 2026'
    : currentEmp?.customLetterNotes?.lastModifiedAt
    ? new Date(currentEmp.customLetterNotes.lastModifiedAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    : letterType === 'appointment'
    ? '01 July 2021'
    : letterType === 'offer'
    ? '02 June 2021'
    : '22 September 2026';

  const previewGross = Math.max(
    0,
    Number(editBasic || 0) +
      Number(editHra || 0) +
      Number(editSpecial || 0) +
      Number(editConveyance || 0) +
      Number(editMedical || 0) +
      Number(editBonusIncrement || 0) -
      Number(editCustomDeduction || 0)
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      
      {/* 1. STUDIO HEADER & CONTROLS TOOLBAR (Hidden on Print) */}
      <div className="no-print space-y-4">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
              <FileText className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Corporate Document Engine & Letter Generator
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canModifyAndReissue && (
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 border cursor-pointer ${
                  isEditing
                    ? 'bg-[#071A3D] text-white border-[#071A3D]'
                    : 'bg-white hover:bg-slate-50 text-[#071A3D] border-slate-200'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5 text-[#155EEF]" />
                <span>{isEditing ? 'Close Editor' : 'Edit / Modify Letter & Salary'}</span>
              </button>
            )}

            <button
              onClick={handleDownloadDocument}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition flex items-center gap-2 shadow-sm cursor-pointer active:scale-98"
              title="Download official PDF binary directly"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrintDocument}
              className="px-4 py-2 rounded-xl bg-[#155EEF] hover:bg-blue-700 text-white font-semibold text-xs transition flex items-center gap-2 shadow-sm cursor-pointer"
              title="Print or Save PDF of the document shown below"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {/* Interactive Studio Control Bar */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex flex-wrap items-center gap-4 text-xs">
            {/* Employee Selector */}
            <div className="flex items-center gap-2">
              <span className="text-slate-600 font-semibold">Select Employee:</span>
              <select
                value={selectedEmpId}
                onChange={(e) => setSelectedEmpId(e.target.value)}
                className="bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl px-3 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs min-w-[260px]"
              >
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.id} • {emp.name} • {emp.designation}
                  </option>
                ))}
              </select>
            </div>

            {/* Template Selector with 4 Official Types */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setLetterType('confirmation')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                  letterType === 'confirmation'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>Employment Confirmation</span>
              </button>

              <button
                onClick={() => setLetterType('appointment')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                  letterType === 'appointment'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Award className="w-3.5 h-3.5 text-indigo-600" />
                <span>Appointment Letter</span>
              </button>

              <button
                onClick={() => setLetterType('offer')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                  letterType === 'offer'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileCheck2 className="w-3.5 h-3.5 text-purple-600" />
                <span>Offer of Employment</span>
              </button>

              <button
                onClick={() => setLetterType('leave_acceptance')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                  letterType === 'leave_acceptance'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-emerald-700 hover:text-emerald-800'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Leave Sanction Order</span>
              </button>
            </div>

            {/* Single vs Batch Print Toggle */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
              <button
                onClick={() => setIsBatchMode(false)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  !isBatchMode ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Single View
              </button>
              <button
                onClick={() => setIsBatchMode(true)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  isBatchMode ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Generate and print every employee's document starting on a fresh sheet with full template"
              >
                Batch Print All ({employees.length})
              </button>
            </div>
          </div>

          {/* Action & Status Indicator (HR & Admin Only) */}
          {canModifyAndReissue && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-[#071A3D] text-xs font-semibold border border-slate-300 transition flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#155EEF]" />
                <span>Modify</span>
              </button>

              {isCurrentlyIssued ? (
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Issued</span>
                  </span>
                  <button
                    onClick={() => handleIssueOrReissue()}
                    className="px-3.5 py-1.5 rounded-xl bg-[#155EEF] hover:bg-blue-700 text-white text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Re-Issue Letter</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleIssueOrReissue()}
                  className="px-4 py-2 rounded-xl bg-[#155EEF] hover:bg-blue-700 text-white text-xs font-semibold shadow-2xs transition flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Issue & Sign Document</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* HR & ADMIN EXCLUSIVE LETTER & SALARY MODIFICATION PANEL */}
        {canModifyAndReissue && isEditing && (
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-md space-y-4 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-[#155EEF]" />
                <h3 className="text-sm font-bold text-[#071A3D]">
                  Modify Letter & Salary Structure — {currentEmp.id} • {currentEmp.name}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#155EEF] border border-slate-200">
                  HR & Admin Authorized Access Only
                </span>
              </div>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {letterType === 'confirmation' ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Designation / Role</label>
                  <input
                    type="text"
                    value={editDesignation}
                    onChange={(e) => setEditDesignation(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-medium"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={editDepartment}
                    onChange={(e) => setEditDepartment(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-medium"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-indigo-700 mb-1">Confirmation Purpose / Reason</label>
                  <input
                    type="text"
                    value={editPurpose}
                    onChange={(e) => setEditPurpose(e.target.value)}
                    placeholder="e.g. official records and verification purposes"
                    className="w-full px-3 py-1.5 rounded-lg border border-indigo-300 text-slate-900 font-semibold"
                  />
                </div>
              </div>
            ) : (
              <>
                {/* Quick Salary Increment / Adjustment Presets */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#071A3D]">Quick Salary / Increment Actions:</span>
                    <button
                      type="button"
                      onClick={() => setEditBonusIncrement(prev => Number(prev || 0) + 5000)}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-blue-50 text-[#155EEF] border border-slate-200 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Add ₹5,000 Increment
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditBonusIncrement(prev => Number(prev || 0) + 10000)}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-blue-50 text-[#155EEF] border border-slate-200 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Add ₹10,000 Increment
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditBasic(prev => Math.round(Number(prev || 0) * 1.1));
                        setEditHra(prev => Math.round(Number(prev || 0) * 1.1));
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-blue-50 text-[#155EEF] border border-slate-200 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> +10% Basic & HRA Hike
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditBonusIncrement(0);
                        setEditCustomDeduction(0);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Remove Increment / Reset
                    </button>
                  </div>
                  <div className="font-mono font-bold text-[#071A3D]">
                    Updated Monthly Gross: <span className="text-[#155EEF]">₹{previewGross.toLocaleString('en-IN')}/-</span> (Annual CTC: ₹{(previewGross * 12).toLocaleString('en-IN')}/-)
                  </div>
                </div>

                {/* Role & Salary Fields Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Designation / Role</label>
                    <input
                      type="text"
                      value={editDesignation}
                      onChange={(e) => setEditDesignation(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Department</label>
                    <input
                      type="text"
                      value={editDepartment}
                      onChange={(e) => setEditDepartment(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Effective / Joining Date</label>
                    <input
                      type="text"
                      value={editJoiningDate}
                      onChange={(e) => setEditJoiningDate(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Reporting Manager</label>
                    <input
                      type="text"
                      value={editReportingManager}
                      onChange={(e) => setEditReportingManager(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Basic Salary (₹ / Month)</label>
                    <input
                      type="number"
                      value={editBasic}
                      onChange={(e) => setEditBasic(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">HRA (₹ / Month)</label>
                    <input
                      type="number"
                      value={editHra}
                      onChange={(e) => setEditHra(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Special Allowance (₹ / Month)</label>
                    <input
                      type="number"
                      value={editSpecial}
                      onChange={(e) => setEditSpecial(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-emerald-700 mb-1">Increment / Bonus Added (₹)</label>
                    <input
                      type="number"
                      value={editBonusIncrement}
                      onChange={(e) => setEditBonusIncrement(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50/40 text-emerald-900 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Conveyance Allowance (₹)</label>
                    <input
                      type="number"
                      value={editConveyance}
                      onChange={(e) => setEditConveyance(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Medical Allowance (₹)</label>
                    <input
                      type="number"
                      value={editMedical}
                      onChange={(e) => setEditMedical(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-rose-700 mb-1">Salary Delete / Reduction (₹)</label>
                    <input
                      type="number"
                      value={editCustomDeduction}
                      onChange={(e) => setEditCustomDeduction(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg border border-rose-300 bg-rose-50/40 text-rose-900 font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Custom Subject Line (Optional)</label>
                    <input
                      type="text"
                      value={editCustomSubject}
                      onChange={(e) => setEditCustomSubject(e.target.value)}
                      placeholder="Leave blank for standard subject"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveModificationsAndReissue}
                className="px-4 py-2 rounded-xl bg-[#155EEF] hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Changes & Re-Issue Letter</span>
              </button>
            </div>
          </div>
        )}

        {/* Issued Alert Notification */}
        {issuedNotification && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{issuedNotification}</span>
            </div>
            <span className="text-[11px] font-mono text-emerald-600 font-semibold">REF: {refNumber}</span>
          </div>
        )}

      </div>

      {/* 2. THE OFFICIAL LIVE CORPORATE LETTER CANVAS (Prints as clean A4 document) */}
      <div className="flex justify-center bg-slate-200/50 p-2 sm:p-6 rounded-3xl border border-slate-200">
        <div className="w-full flex flex-col items-center">
          {(() => {
            const renderSingleEmployeeLetter = (emp: Employee) => {
              const empIsRohan = emp.id === 'TS-ENG-017' || emp.name === 'Rohan Gupta';
              const empBasic = emp.salary?.basic ?? (empIsRohan ? 32500 : 30000);
              const empHra = emp.salary?.hra ?? (empIsRohan ? 16250 : 15000);
              const empSpecial = emp.salary?.specialAllowance ?? (empIsRohan ? 11250 : 10000);
              const empConveyance = emp.salary?.conveyance ?? (empIsRohan ? 3000 : 2000);
              const empMedical = emp.salary?.medical ?? (empIsRohan ? 2000 : 1500);
              const empBonus = emp.salary?.bonus || 0;
              const empReduction = emp.salary?.customDeduction || 0;
              const empMonthlyGross =
                emp.salary?.gross ??
                Math.max(0, empBasic + empHra + empSpecial + empConveyance + empMedical + empBonus - empReduction);
              const empAnnualCtc = empMonthlyGross * 12;

              const empRefNumber = letterType === 'confirmation'
                ? `SAMPLE/HR/${emp.id.replace(/[^0-9]/g, '') || '001'}`
                : letterType === 'appointment'
                ? `TASLA/HR/APPT/2026/${emp.id.replace(/[^0-9]/g, '') || '017'}`
                : letterType === 'offer'
                ? `TASLA/HR/OFFER/2026/${emp.id.replace(/[^0-9]/g, '') || '084'}`
                : `TASLA/HR/LEAVE/2026/${emp.department.substring(0, 3).toUpperCase()}/${emp.id.replace(/[^0-9]/g, '') || '017'}`;

              const empJoiningDate = emp.joiningDate
                ? (!isNaN(Date.parse(emp.joiningDate))
                    ? new Date(emp.joiningDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
                    : emp.joiningDate)
                : '01 July 2021';

              const empLeave = leaveApplications.find(l => l.employeeId === emp.id) || activeLeave;

              // TEMPLATE 0: EMPLOYMENT CONFIRMATION LETTER (Exact Match to User Reference Sample)
              if (letterType === 'confirmation') {
                const purposeText = editPurpose || emp.customLetterNotes?.confirmationPurpose || 'official records and verification purposes';
                return (
                  <CorporatePage
                    pageNumber={1}
                    totalPages={1}
                    refNumber={empRefNumber}
                    issueDate={issueDate}
                    recipientName={emp.name}
                    hideRefDate={true}
                  >
                    <div className="text-[13px] sm:text-[14px] text-slate-900 space-y-6 leading-relaxed font-sans select-text pt-4">
                      {/* Reference & Date Block */}
                      <div className="space-y-1">
                        <p className="font-normal text-slate-900">
                          <span className="font-semibold text-slate-950">Reference:</span> {empRefNumber}
                        </p>
                        <p className="font-normal text-slate-900">
                          <span className="font-semibold text-slate-950">Date:</span> {issueDate}
                        </p>
                      </div>

                      {/* To Addressee Block */}
                      <div className="space-y-0.5 pt-2">
                        <p className="font-semibold text-slate-900">To</p>
                        <p className="font-bold text-slate-950 text-[15px]">{emp.name}</p>
                        <p className="text-slate-700 font-mono text-xs">Employee ID: {emp.id}</p>
                      </div>

                      {/* Subject Line */}
                      <div className="pt-2 pb-1">
                        <h2 className="font-bold text-[15px] sm:text-[16px] text-slate-950">
                          Subject: Employment Confirmation
                        </h2>
                      </div>

                      {/* Salutation */}
                      <p className="pt-1">
                        Dear {emp.name},
                      </p>

                      {/* Body Paragraph 1 */}
                      <p className="text-justify leading-relaxed">
                        This is to confirm that you are employed with <strong>Tasla Soft</strong> as <strong>{emp.designation}</strong> in the <strong>{emp.department}</strong> department, effective from <strong>{empJoiningDate}</strong>.
                      </p>

                      {/* Body Paragraph 2 */}
                      <p className="text-justify leading-relaxed">
                        Your duties and reporting responsibilities will follow your approved employment terms and company policy.
                      </p>

                      {/* Body Paragraph 3 */}
                      <p className="text-justify leading-relaxed">
                        This letter is issued at your request for <strong>{purposeText}</strong>.
                      </p>

                      {/* Closing Sign-off */}
                      <div className="pt-8 space-y-14">
                        <p className="font-semibold text-slate-950">For Tasla Soft,</p>

                        <div className="space-y-1">
                          <p className="font-bold text-slate-950 text-[14px]">
                            {currentRole === 'SUPER_ADMIN' ? 'Ashok' : 'Bhargavi'}
                          </p>
                          <p className="text-xs text-slate-600 font-medium">
                            {currentRole === 'SUPER_ADMIN' ? 'Managing Director' : 'Head of Human Resources & Operations'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CorporatePage>
                );
              }

              // TEMPLATE A: APPOINTMENT LETTER (2 PAGES)
              if (letterType === 'appointment') {
                const subjectText =
                  emp.customLetterNotes?.appointmentSubject ||
                  `SUBJECT: FORMAL LETTER OF APPOINTMENT AS ${emp.designation.toUpperCase()}`;
                return (
                  <div className="space-y-8 print:space-y-0 w-full flex flex-col items-center">
                    {/* PAGE 1 OF 2: Appointment Details & Itemized Salary Schedule Table */}
                    <CorporatePage
                      pageNumber={1}
                      totalPages={2}
                      refNumber={empRefNumber}
                      issueDate={issueDate}
                      recipientName={emp.name}
                      footerNote="[Continued on Page 2 (Clauses 4 – 6 & Acceptance) →]"
                    >
                      <div className="text-xs text-slate-800 space-y-0.5 border-l-2 border-[#1D4ED8] pl-3 py-0.5">
                        <p className="font-bold text-slate-900">To,</p>
                        <p className="font-bold text-sm text-slate-950">{emp.name}</p>
                        <p className="font-mono text-slate-600">Employee ID: {emp.id}</p>
                        <p className="text-slate-600">Department: {emp.department} ({emp.designation})</p>
                        <p className="text-slate-600">Location: {emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</p>
                      </div>

                      <div className="border-b border-slate-200 pb-2">
                        <h2 className="font-extrabold text-xs text-slate-950 tracking-wide uppercase">
                          {subjectText}
                        </h2>
                      </div>

                      <div className="text-xs text-slate-800 text-justify space-y-3 leading-relaxed">
                        <p>Dear <strong>{emp.name}</strong>,</p>
                        <p>
                          {emp.customLetterNotes?.appointmentIntro || (
                            <>
                              Following the formal interview and selection process, the Management of <strong>TASLA SOFT</strong> is pleased 
                              to appoint you to the position of <strong>{emp.designation}</strong> in our <strong>{emp.department}</strong> department, 
                              effective from <strong>{empJoiningDate}</strong>, subject to the terms and conditions outlined hereunder:
                            </>
                          )}
                        </p>

                        <div className="space-y-2.5 pl-1">
                          <div>
                            <h3 className="font-bold text-slate-950">1. Designation, Role & Reporting</h3>
                            <p className="text-slate-700 mt-0.5">
                              You shall serve as <strong>{emp.designation}</strong> based out of our corporate office located at <strong>{emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</strong>. 
                              You will report directly to <strong>{emp.reportingManager}</strong> or such other executive as designated by the Company.
                            </p>
                          </div>

                          <div>
                            <h3 className="font-bold text-slate-950">2. Probation Period & Confirmation</h3>
                            <p className="text-slate-700 mt-0.5">
                              You shall be on probation for a period of six (6) months from your date of joining. Upon successful evaluation of your performance and conduct, 
                              your employment will be confirmed in writing.
                            </p>
                          </div>

                          <div>
                            <h3 className="font-bold text-slate-950">3. Remuneration & Compensation Schedule</h3>
                            <p className="text-slate-700 mt-0.5">
                              Your total Cost-to-Company (CTC) is fixed at <strong>₹{empAnnualCtc.toLocaleString('en-IN')}/- ({numberToWordsINR(empAnnualCtc)})</strong> per annum, 
                              yielding a monthly gross compensation of <strong>₹{empMonthlyGross.toLocaleString('en-IN')}/-</strong>, payable on the last working day of each calendar month via direct bank credit.
                            </p>

                            <div className="border border-slate-300 rounded-xl overflow-hidden bg-white mt-2 shadow-2xs">
                              <table className="w-full text-left text-[11px] border-collapse">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-300 text-slate-800 font-bold divide-x divide-slate-300">
                                    <th className="py-1.5 px-3">Salary Component</th>
                                    <th className="py-1.5 px-3 text-right">Monthly (₹)</th>
                                    <th className="py-1.5 px-3 text-right">Annual (₹)</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                  <tr className="divide-x divide-slate-200">
                                    <td className="py-1 px-3 text-slate-700 font-medium">Basic Salary</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{empBasic.toLocaleString('en-IN')}/-</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(empBasic * 12).toLocaleString('en-IN')}/-</td>
                                  </tr>
                                  <tr className="divide-x divide-slate-200">
                                    <td className="py-1 px-3 text-slate-700 font-medium">House Rent Allowance (HRA)</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{empHra.toLocaleString('en-IN')}/-</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(empHra * 12).toLocaleString('en-IN')}/-</td>
                                  </tr>
                                  <tr className="divide-x divide-slate-200">
                                    <td className="py-1 px-3 text-slate-700 font-medium">Special Allowance</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{empSpecial.toLocaleString('en-IN')}/-</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(empSpecial * 12).toLocaleString('en-IN')}/-</td>
                                  </tr>
                                  <tr className="divide-x divide-slate-200">
                                    <td className="py-1 px-3 text-slate-700 font-medium">Conveyance Allowance</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{empConveyance.toLocaleString('en-IN')}/-</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(empConveyance * 12).toLocaleString('en-IN')}/-</td>
                                  </tr>
                                  <tr className="divide-x divide-slate-200">
                                    <td className="py-1 px-3 text-slate-700 font-medium">Medical & Executive Allowance</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{empMedical.toLocaleString('en-IN')}/-</td>
                                    <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(empMedical * 12).toLocaleString('en-IN')}/-</td>
                                  </tr>
                                  {empBonus > 0 && (
                                    <tr className="divide-x divide-slate-200 bg-emerald-50/40">
                                      <td className="py-1 px-3 text-emerald-800 font-semibold">Performance Increment / Bonus</td>
                                      <td className="py-1 px-3 text-right font-mono text-emerald-800 font-bold">₹{empBonus.toLocaleString('en-IN')}/-</td>
                                      <td className="py-1 px-3 text-right font-mono text-emerald-800 font-bold">₹{(empBonus * 12).toLocaleString('en-IN')}/-</td>
                                    </tr>
                                  )}
                                  <tr className="divide-x divide-slate-200 bg-slate-50 font-bold border-t border-slate-300">
                                    <td className="py-1.5 px-3 text-slate-900">Total Gross CTC (Cost to Company)</td>
                                    <td className="py-1.5 px-3 text-right font-mono text-[#0B2A59]">₹{empMonthlyGross.toLocaleString('en-IN')}/-</td>
                                    <td className="py-1.5 px-3 text-right font-mono text-[#0B2A59]">₹{empAnnualCtc.toLocaleString('en-IN')}/-</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <p className="text-[9.5px] text-slate-500 mt-1 italic">
                              * Subject to statutory deductions including Provident Fund (PF), Professional Tax (PT), and Income Tax (TDS).
                            </p>
                          </div>
                        </div>
                      </div>
                    </CorporatePage>

                    {/* PAGE 2 OF 2: Working Hours, Confidentiality & Acceptance Sign-off */}
                    <CorporatePage
                      pageNumber={2}
                      totalPages={2}
                      refNumber={empRefNumber}
                      issueDate={issueDate}
                      recipientName={emp.name}
                      isContinuation={true}
                    >
                      <div className="text-xs text-slate-800 text-justify space-y-4 leading-relaxed">
                        <div className="space-y-4 pl-1">
                          <div>
                            <h3 className="font-bold text-slate-950">4. Working Hours & Leave Entitlement</h3>
                            <p className="text-slate-700 mt-0.5">
                              The regular working hours are 09:30 AM to 06:30 PM, Monday through Friday. You are entitled to paid annual leaves (Casual, Sick, and Privilege Leave) 
                              in accordance with statutory guidelines and the Company Leave Policy.
                            </p>
                          </div>

                          <div>
                            <h3 className="font-bold text-slate-950">5. Confidentiality & Intellectual Property</h3>
                            <p className="text-slate-700 mt-0.5">
                              You agree to maintain strict confidentiality regarding all proprietary technologies, client data, patents, software algorithms, and business plans 
                              developed or accessed during your employment. All inventions and works produced shall remain the exclusive intellectual property of TASLA SOFT.
                            </p>
                          </div>

                          <div>
                            <h3 className="font-bold text-slate-950">6. Notice Period & Separation</h3>
                            <p className="text-slate-700 mt-0.5">
                              Following confirmation, either party may terminate the employment relationship by providing sixty (60) days written notice or payment of basic salary in lieu thereof.
                            </p>
                          </div>
                        </div>

                        <p className="pt-2 text-slate-700">
                          Please sign and return the duplicate copy of this letter as confirmation of your formal acceptance of the appointment terms and corporate code of conduct.
                        </p>

                        <div className="pt-10 border-t border-slate-200 mt-8 flex items-end justify-between text-xs">
                          <div>
                            <p className="font-bold text-slate-900">For TASLA SOFT</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">Corporate Human Resources & Directorate</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">Cyber Towers, Hyderabad</p>
                          </div>
                          <div className="text-right">
                            <div className="w-48 border-b border-slate-400 mb-1 ml-auto" />
                            <p className="font-bold text-slate-900">{emp.name}</p>
                            <p className="text-[10px] text-slate-500">Employee Acceptance Signature & Date</p>
                          </div>
                        </div>
                      </div>
                    </CorporatePage>
                  </div>
                );
              }

              // TEMPLATE B: OFFER OF EMPLOYMENT
              if (letterType === 'offer') {
                const offerSubject =
                  emp.customLetterNotes?.offerSubject ||
                  `SUBJECT: FORMAL OFFER OF EMPLOYMENT — ${emp.designation.toUpperCase()}`;
                return (
                  <CorporatePage
                    pageNumber={1}
                    totalPages={1}
                    refNumber={empRefNumber}
                    issueDate={issueDate}
                    recipientName={emp.name}
                  >
                    <div className="text-xs text-slate-800 space-y-0.5 border-l-2 border-[#1D4ED8] pl-3 py-0.5">
                      <p className="font-bold text-slate-900">To,</p>
                      <p className="font-bold text-sm text-slate-950">{emp.name}</p>
                      <p className="font-mono text-slate-600">Candidate Ref: {emp.id}</p>
                      <p className="text-slate-600">Position Offered: {emp.designation} ({emp.department})</p>
                      <p className="text-slate-600">Location: {emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</p>
                    </div>

                    <div className="border-b border-slate-200 pb-2">
                      <h2 className="font-extrabold text-xs text-slate-950 tracking-wide uppercase">
                        {offerSubject}
                      </h2>
                    </div>

                    <div className="text-xs text-slate-800 text-justify space-y-3 leading-relaxed">
                      <p>Dear <strong>{emp.name}</strong>,</p>
                      <p>
                        {emp.customLetterNotes?.offerIntro || (
                          <>
                            Following the formal interview and selection process, the Management of <strong>TASLA SOFT</strong> is pleased 
                            to extend this formal offer of employment for the position of <strong>{emp.designation}</strong> in our <strong>{emp.department}</strong> division.
                          </>
                        )}
                      </p>
                      <p>
                        We were deeply impressed by your technical competence, analytical abilities, and professional aptitude demonstrated during our recruitment evaluations. We are confident you will make vital contributions to our organizational objectives.
                      </p>

                      <div className="space-y-1 pt-0.5">
                        <h3 className="font-bold text-slate-950 text-xs uppercase tracking-wide">1. Position, Reporting & Workplace</h3>
                        <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                          <div className="grid grid-cols-2 text-[11px] divide-x divide-y divide-slate-200">
                            <div className="p-2">
                              <span className="text-slate-500 block text-[9.5px]">Position Title:</span>
                              <strong className="text-slate-900 font-semibold">{emp.designation}</strong>
                            </div>
                            <div className="p-2">
                              <span className="text-slate-500 block text-[9.5px]">Department:</span>
                              <strong className="text-slate-900 font-semibold">{emp.department}</strong>
                            </div>
                            <div className="p-2">
                              <span className="text-slate-500 block text-[9.5px]">Reporting Authority:</span>
                              <strong className="text-slate-900 font-semibold">{emp.reportingManager}</strong>
                            </div>
                            <div className="p-2">
                              <span className="text-slate-500 block text-[9.5px]">Corporate Workplace:</span>
                              <strong className="text-slate-900 font-semibold">{emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</strong>
                            </div>
                            <div className="p-2">
                              <span className="text-slate-500 block text-[9.5px]">Proposed Date of Joining:</span>
                              <strong className="text-[#0B2A59] font-semibold">{empJoiningDate} (09:30 AM IST)</strong>
                            </div>
                            <div className="p-2">
                              <span className="text-slate-500 block text-[9.5px]">Employment Classification:</span>
                              <strong className="text-emerald-700 font-semibold">Full-Time / Regular Payroll</strong>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1 pt-0.5">
                        <h3 className="font-bold text-slate-950 text-xs uppercase tracking-wide">2. Remuneration & Compensation Terms</h3>
                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                          <p className="text-slate-800 text-xs leading-relaxed">
                            Your total Cost-to-Company (CTC) is offered at <strong>₹{empAnnualCtc.toLocaleString('en-IN')}/- ({numberToWordsINR(empAnnualCtc)})</strong> per annum, yielding an estimated monthly gross compensation of <strong>₹{empMonthlyGross.toLocaleString('en-IN')}/-</strong>.
                          </p>
                          <p className="text-[10.5px] text-slate-600 leading-relaxed">
                            * The detailed component-wise salary annexure, statutory allocations (EPF, ESI, Professional Tax), and tax structure will be formalized in your official Letter of Appointment upon reporting and completion of joining formalities.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-0.5">
                        <h3 className="font-bold text-slate-950 text-xs uppercase tracking-wide">3. Terms of Offer & Contingencies</h3>
                        <p className="text-slate-700">
                          <strong>A. Verification & Documentation:</strong> This offer is contingent upon successful verification of your submitted educational records, identity proofs (PAN and Aadhaar), relieving documentation from prior employers, and background clearances.
                        </p>
                        <p className="text-slate-700">
                          <strong>B. Probation Period:</strong> You will be on probation for six (6) months starting from your effective date of joining, post which your employment will be formalized in writing based on review.
                        </p>
                        <p className="text-slate-700">
                          <strong>C. Acceptance of Offer:</strong> Please signify your formal acceptance of this offer by signing and returning the duplicate copy of this letter within five (5) working days from the date of issuance.
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-200 mt-2 flex items-end justify-between text-xs">
                        <div>
                          <p className="font-bold text-slate-900">For TASLA SOFT</p>
                          <p className="text-[10px] text-slate-500">Corporate Human Resources</p>
                        </div>
                        <div className="text-right">
                          <div className="w-44 border-b border-slate-400 mb-1 ml-auto" />
                          <p className="font-bold text-slate-900">{emp.name}</p>
                          <p className="text-[9.5px] text-slate-500">Candidate Acceptance & Date</p>
                        </div>
                      </div>
                    </div>
                  </CorporatePage>
                );
              }

              // TEMPLATE C: LEAVE SANCTION ORDER
              return (
                <CorporatePage
                  pageNumber={1}
                  totalPages={1}
                  refNumber={empRefNumber}
                  issueDate={issueDate}
                  recipientName={emp.name}
                >
                  <div className="text-xs text-slate-800 space-y-0.5 border-l-2 border-[#1D4ED8] pl-3 py-0.5">
                    <p className="font-bold text-slate-900">To,</p>
                    <p className="font-bold text-sm text-slate-950">{emp.name}</p>
                    <p className="font-mono text-slate-600">Employee ID: {emp.id}</p>
                    <p className="text-slate-600">Department: {emp.department} ({emp.designation})</p>
                    <p className="text-slate-600">Location: {emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</p>
                  </div>

                  <div className="border-b border-slate-200 pb-2">
                    <h2 className="font-extrabold text-xs text-slate-950 tracking-wide uppercase">
                      {emp.customLetterNotes?.leaveSubject || 'SUBJECT: FORMAL LEAVE SANCTION & AUTHORIZATION ORDER'}
                    </h2>
                  </div>

                  <div className="text-xs text-slate-800 text-justify space-y-3.5 leading-relaxed">
                    <p>
                      With reference to your formal leave application submitted on <strong>21 September 2026</strong> requesting 
                      <strong> 4 (Four) Working Days</strong> of <strong>{empLeave.leaveType}</strong>, the Management of <strong>TASLA SOFT</strong> has formally reviewed and processed your request.
                    </p>

                    <div className="border border-emerald-300 bg-emerald-50/70 p-3.5 rounded-xl text-slate-900 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        <h3 className="font-bold text-xs uppercase tracking-wide text-emerald-950">
                          Formal Sanction & Leave Approval Order
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-700 leading-relaxed">
                        Your absence has been sanctioned with full pay entitlement and debited against your verified Privilege Leave balance in accordance with corporate statutory muster regulations.
                      </p>
                    </div>

                    <div className="border border-slate-300 rounded-xl overflow-hidden bg-white shadow-2xs">
                      <table className="w-full text-left text-[11px] border-collapse">
                        <thead>
                          <tr className="bg-slate-100 border-b border-slate-300 text-slate-800 font-bold divide-x divide-slate-300">
                            <th className="py-2 px-3">Sanction Parameter</th>
                            <th className="py-2 px-3">Official Record</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          <tr className="divide-x divide-slate-200">
                            <td className="py-1.5 px-3 font-semibold text-slate-600">Leave Classification</td>
                            <td className="py-1.5 px-3 font-bold text-slate-900">{empLeave.leaveType} (Paid Absence)</td>
                          </tr>
                          <tr className="divide-x divide-slate-200 bg-slate-50/50">
                            <td className="py-1.5 px-3 font-semibold text-slate-600">Total Sanctioned Days</td>
                            <td className="py-1.5 px-3 font-mono font-bold text-slate-900">4 Working Days</td>
                          </tr>
                          <tr className="divide-x divide-slate-200">
                            <td className="py-1.5 px-3 font-semibold text-slate-600">Sanctioned Date Range</td>
                            <td className="py-1.5 px-3 font-mono text-slate-900">24 September 2026 (Thursday) to 28 September 2026 (Monday)</td>
                          </tr>
                          <tr className="divide-x divide-slate-200 bg-slate-50/50">
                            <td className="py-1.5 px-3 font-semibold text-slate-600">Date of Resumption of Duties</td>
                            <td className="py-1.5 px-3 font-mono font-bold text-emerald-800">29 September 2026 (Tuesday, 09:30 AM IST)</td>
                          </tr>
                          <tr className="divide-x divide-slate-200">
                            <td className="py-1.5 px-3 font-semibold text-slate-600">Operational Handover</td>
                            <td className="py-1.5 px-3 text-slate-900">Verified and assigned to Engineering Peer</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-bold text-slate-950 text-xs">Sanction Terms & Operational Handover:</h3>
                      <p className="text-slate-700">
                        1. The employee has ensured orderly handover of sprint deliverables and on-call operational responsibilities.
                      </p>
                      <p className="text-slate-700">
                        2. In case of unexpected delay in resumption, the employee must intimate their reporting manager at least 24 hours prior to scheduled resumption.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200 mt-3 flex items-end justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900">For TASLA SOFT</p>
                        <p className="text-[10px] text-slate-500">Corporate Human Resources & Directorate</p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[10px] text-slate-600">Sanction ID: {empLeave.id}</p>
                        <p className="text-emerald-700 font-bold text-[10.5px]">Status: Authorized & Dispatched</p>
                      </div>
                    </div>
                  </div>
                </CorporatePage>
              );
            };

            if (isBatchMode) {
              return (
                <div className="space-y-12 print:space-y-0 w-full flex flex-col items-center">
                  {employees.map((emp) => (
                    <div key={emp.id} className="employee-page-group mb-12 print:mb-0 w-full flex justify-center">
                      {renderSingleEmployeeLetter(emp)}
                    </div>
                  ))}
                </div>
              );
            }

            return renderSingleEmployeeLetter(currentEmp);
          })()}
        </div>
      </div>

    </div>
  );
};
