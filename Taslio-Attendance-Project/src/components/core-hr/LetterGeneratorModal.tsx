import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  FileText, 
  Printer, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  Edit3,
  RotateCcw,
  Save,
  Plus,
  Minus,
  Download
} from 'lucide-react';
import { Employee, UserRole, LeaveApplication } from '../../types/hrms';
import { MOCK_LEAVE_APPLICATIONS } from '../../data/mockData';
import { CorporatePage, preloadLetterhead } from '../common/CorporateLetterhead';
import { 
  downloadAppointmentLetterPDF, 
  downloadOfferLetterPDF, 
  downloadConfirmationLetterPDF,
  downloadLeaveAcceptancePDF
} from '../../utils/pdfGenerator';

interface LetterGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: Employee[];
  initialEmployee?: Employee | null;
  currentRole?: UserRole;
  initialLetterType?: 'confirmation' | 'appointment' | 'offer' | 'leave_acceptance';
  leaveApplications?: LeaveApplication[];
  onUpdateLeaveStatus?: (leaveId: string, status: 'Accepted' | 'Rejected') => void;
  onIssueLetter?: (empId: string, letterType: 'confirmation' | 'appointment' | 'offer' | 'leave_acceptance', issuedBy: string) => void;
  onUpdateEmployee?: (empId: string, updates: Partial<Employee>) => void;
  issuedLetters?: Record<string, {
    confirmation?: { issuedAt: string; issuedBy: string };
    appointment?: { issuedAt: string; issuedBy: string };
    offer?: { issuedAt: string; issuedBy: string };
    leave_acceptance?: { issuedAt: string; issuedBy: string };
  }>;
}

export const LetterGeneratorModal: React.FC<LetterGeneratorModalProps> = ({
  isOpen,
  onClose,
  employees,
  initialEmployee,
  currentRole = 'HR_ADMIN',
  initialLetterType = 'confirmation',
  leaveApplications = MOCK_LEAVE_APPLICATIONS,
  onUpdateLeaveStatus,
  onIssueLetter,
  onUpdateEmployee,
  issuedLetters
}) => {
  const [selectedEmpId, setSelectedEmpId] = useState<string>(
    initialEmployee?.id || employees[0]?.id || ''
  );
  const [letterType, setLetterType] = useState<'confirmation' | 'appointment' | 'offer' | 'leave_acceptance'>(
    initialLetterType
  );
  const [editPurpose, setEditPurpose] = useState<string>('official records and verification purposes');
  const [pageFormat] = useState<'2page' | '1page'>('2page');
  const [isBatchMode, setIsBatchMode] = useState<boolean>(false);
  const [issuedNotification, setIssuedNotification] = useState(false);
  const [statusOverrides] = useState<Record<string, 'Accepted' | 'Rejected'>>({});
  const [isEditingLetter, setIsEditingLetter] = useState<boolean>(false);

  const currentEmp = employees.find(e => e.id === selectedEmpId) || employees[0];

  const [editDesignation, setEditDesignation] = useState<string>(currentEmp?.designation || '');
  const [editDepartment, setEditDepartment] = useState<string>(currentEmp?.department || '');
  const [editJoiningDate, setEditJoiningDate] = useState<string>(currentEmp?.joiningDate || '');
  const [editReportingManager, setEditReportingManager] = useState<string>(currentEmp?.reportingManager || '');
  const [editBasic, setEditBasic] = useState<number>(currentEmp?.salary.basic || 0);
  const [editHra, setEditHra] = useState<number>(currentEmp?.salary.hra || 0);
  const [editSpecial, setEditSpecial] = useState<number>(currentEmp?.salary.specialAllowance || 0);
  const [editConveyance, setEditConveyance] = useState<number>(currentEmp?.salary.conveyance ?? 2000);
  const [editMedical, setEditMedical] = useState<number>(currentEmp?.salary.medical ?? 1500);
  const [editIncrementBonus, setEditIncrementBonus] = useState<number>(currentEmp?.salary.bonus || 0);
  const [editSalaryReduction, setEditSalaryReduction] = useState<number>(currentEmp?.salary.customDeduction || 0);

  useEffect(() => {
    if (initialEmployee) {
      setSelectedEmpId(initialEmployee.id);
    }
  }, [initialEmployee]);

  useEffect(() => {
    if (initialLetterType) {
      setLetterType(initialLetterType);
    }
  }, [initialLetterType]);

  useEffect(() => {
    if (currentEmp) {
      setEditDesignation(currentEmp.designation);
      setEditDepartment(currentEmp.department);
      setEditJoiningDate(currentEmp.joiningDate);
      setEditReportingManager(currentEmp.reportingManager);
      setEditBasic(currentEmp.salary.basic);
      setEditHra(currentEmp.salary.hra);
      setEditSpecial(currentEmp.salary.specialAllowance);
      setEditConveyance(currentEmp.salary.conveyance ?? 2000);
      setEditMedical(currentEmp.salary.medical ?? 1500);
      setEditIncrementBonus(currentEmp.salary.bonus || 0);
      setEditSalaryReduction(currentEmp.salary.customDeduction || 0);
    }
  }, [selectedEmpId, currentEmp?.id, currentEmp?.designation, currentEmp?.salary.gross]);

  if (!isOpen || !employees || employees.length === 0 || !currentEmp) return null;

  const isEmployee = currentRole === 'EMPLOYEE';
  const canModifyLetters = currentRole === 'SUPER_ADMIN' || currentRole === 'HR_ADMIN' || currentRole === 'HR_EXECUTIVE';
  const canManageLeaveLetters = canModifyLetters;

  const currentLetterRecord = issuedLetters?.[currentEmp.id]?.[letterType];
  const isCurrentlyIssued = !!currentLetterRecord;

  const handleSaveAndReIssue = () => {
    if (!canModifyLetters) return;
    const newGross = Math.max(
      0,
      Number(editBasic) +
        Number(editHra) +
        Number(editSpecial) +
        Number(editConveyance) +
        Number(editMedical) +
        Number(editIncrementBonus) -
        Number(editSalaryReduction)
    );
    const pf = currentEmp.salary.pf || 1800;
    const pt = currentEmp.salary.professionalTax || 200;
    const tds = currentEmp.salary.tds || Math.round(newGross * 0.08);
    const netSalary = Math.max(0, newGross - (pf + pt + tds));

    if (onUpdateEmployee) {
      onUpdateEmployee(currentEmp.id, {
        designation: editDesignation,
        department: editDepartment,
        joiningDate: editJoiningDate,
        reportingManager: editReportingManager,
        customLetterNotes: {
          ...currentEmp.customLetterNotes,
          confirmationPurpose: editPurpose
        },
        salary: {
          ...currentEmp.salary,
          basic: Number(editBasic),
          hra: Number(editHra),
          specialAllowance: Number(editSpecial),
          conveyance: Number(editConveyance),
          medical: Number(editMedical),
          bonus: Number(editIncrementBonus),
          customDeduction: Number(editSalaryReduction),
          gross: newGross,
          tds,
          netSalary
        }
      });
    }
    const signatory = currentRole === 'SUPER_ADMIN' ? 'Ashok (Superior / MD)' : 'Bhargavi (Lead HRBP)';
    if (onIssueLetter) {
      onIssueLetter(currentEmp.id, letterType, signatory);
    }
    setIsEditingLetter(false);
    setIssuedNotification(true);
    setTimeout(() => setIssuedNotification(false), 4500);
  };

  const handleIssueLetter = () => {
    setIssuedNotification(true);
    const signatory = currentRole === 'SUPER_ADMIN' ? 'Ashok (Superior / MD)' : 'Bhargavi (Lead HRBP)';
    if (onIssueLetter) {
      onIssueLetter(currentEmp.id, letterType, signatory);
    }
    setTimeout(() => {
      setIssuedNotification(false);
    }, 4500);
  };

  const handlePrint = async () => {
    await preloadLetterhead();
    document.body.classList.add('printing-modal-active');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing-modal-active');
    }, 1000);
  };

  const handleDownloadPDF = () => {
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

  /**
   * Renders the complete letter for a specific employee.
   * Every page independently displays the full corporate template.
   */
  const renderSingleEmployeeLetter = (emp: Employee) => {
    const useLiveDraft = isEditingLetter && emp.id === currentEmp.id;
    const activeDesignation = useLiveDraft ? editDesignation : emp.designation;
    const activeDepartment = useLiveDraft ? editDepartment : emp.department;
    const activeReporting = useLiveDraft ? editReportingManager : emp.reportingManager;
    const basic = useLiveDraft ? Number(editBasic) : emp.salary.basic;
    const hra = useLiveDraft ? Number(editHra) : emp.salary.hra;
    const specialAllowance = useLiveDraft ? Number(editSpecial) : emp.salary.specialAllowance;
    const conveyance = useLiveDraft ? Number(editConveyance) : (emp.salary.conveyance ?? 2000);
    const medical = useLiveDraft ? Number(editMedical) : (emp.salary.medical ?? 1500);
    const incrementBonus = useLiveDraft ? Number(editIncrementBonus) : (emp.salary.bonus || 0);
    const salaryReduction = useLiveDraft ? Number(editSalaryReduction) : (emp.salary.customDeduction || 0);
    const monthlyGross = useLiveDraft
      ? Math.max(0, basic + hra + specialAllowance + conveyance + medical + incrementBonus - salaryReduction)
      : emp.salary.gross;
    const annualCtc = monthlyGross * 12;

    const refNumber = letterType === 'confirmation'
      ? `SAMPLE/HR/${emp.id.replace(/[^0-9]/g, '') || '001'}`
      : letterType === 'appointment'
      ? `TASLA/HR/APPT/2026/${emp.id.replace(/[^0-9]/g, '') || '017'}`
      : letterType === 'offer'
      ? `TASLA/HR/OFFER/2026/${emp.id.replace(/[^0-9]/g, '') || '084'}`
      : `TASLA/HR/LEAVE/2026/${activeDepartment.substring(0, 3).toUpperCase()}/${emp.id.replace(/[^0-9]/g, '') || '017'}`;

    const issueDate = letterType === 'confirmation'
      ? '15 October 2026'
      : letterType === 'appointment'
      ? '01 July 2021'
      : letterType === 'offer'
      ? '02 June 2021'
      : '22 September 2026';

    const formattedJoiningDate = emp.joiningDate
      ? (!isNaN(Date.parse(emp.joiningDate))
          ? new Date(emp.joiningDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
          : emp.joiningDate)
      : '01 July 2021';

    const empFoundLeave = leaveApplications.find(l => l.employeeId === emp.id);
    const empEffectiveStatus = statusOverrides[emp.id] || empFoundLeave?.status || 'Accepted';
    const activeLeave: LeaveApplication = empFoundLeave ? {
      ...empFoundLeave,
      status: empEffectiveStatus
    } : {
      id: `leave-${emp.id}`,
      employeeId: emp.id,
      employeeName: emp.name,
      avatar: emp.avatar,
      department: emp.department,
      designation: emp.designation,
      leaveType: 'Annual Privilege Leave',
      fromDate: '2026-09-24',
      toDate: '2026-09-28',
      durationDays: 4,
      reason: 'Family and personal engagement.',
      appliedDate: '2026-09-21',
      status: empEffectiveStatus,
      approvedBy: currentRole === 'SUPER_ADMIN' ? 'Ashok (Superior / MD)' : 'Bhargavi (Lead HRBP)',
      approvedDate: '2026-09-22'
    };

    // TEMPLATE 0: EMPLOYMENT CONFIRMATION LETTER (Exact Match to User Reference Sample)
    if (letterType === 'confirmation') {
      const purposeText = editPurpose || currentEmp.customLetterNotes?.confirmationPurpose || 'official records and verification purposes';
      return (
        <CorporatePage
          pageNumber={1}
          totalPages={1}
          refNumber={refNumber}
          issueDate={issueDate}
          recipientName={emp.name}
          hideRefDate={true}
        >
          <div className="text-[13px] sm:text-[14px] text-slate-900 space-y-6 leading-relaxed font-sans select-text pt-4">
            {/* Reference & Date Block */}
            <div className="space-y-1">
              <p className="font-normal text-slate-900">
                <span className="font-semibold text-slate-950">Reference:</span> {refNumber}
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
              This is to confirm that you are employed with <strong>Tasla Soft</strong> as <strong>{activeDesignation}</strong> in the <strong>{activeDepartment}</strong> department, effective from <strong>{formattedJoiningDate}</strong>.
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

    // TEMPLATE A: APPOINTMENT LETTER (2 PAGES OR 1 PAGE)
    if (letterType === 'appointment') {
      if (pageFormat === '2page') {
        return (
          <div className="space-y-8 print:space-y-0 w-full flex flex-col items-center">
            {/* PAGE 1 OF 2: Appointment Details & Itemized Salary Schedule Table */}
            <CorporatePage
              pageNumber={1}
              totalPages={2}
              refNumber={refNumber}
              issueDate={issueDate}
              recipientName={emp.name}
              footerNote="[Continued on Page 2 (Clauses 4 – 6 & Acceptance) →]"
            >
              {/* 1. Recipient Address Block */}
              <div className="text-xs text-slate-800 space-y-0.5 border-l-2 border-[#1D4ED8] pl-3 py-0.5">
                <p className="font-bold text-slate-900">To,</p>
                <p className="font-bold text-sm text-slate-950">{emp.name}</p>
                <p className="font-mono text-slate-600">Employee ID: {emp.id}</p>
                <p className="text-slate-600">Department: {activeDepartment} ({activeDesignation})</p>
                <p className="text-slate-600">Location: {emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</p>
              </div>

              {/* 2. Formal Subject Line */}
              <div className="border-b border-slate-200 pb-2">
                <h2 className="font-extrabold text-xs text-slate-950 tracking-wide uppercase">
                  SUBJECT: FORMAL LETTER OF APPOINTMENT AS {activeDesignation.toUpperCase()}
                </h2>
              </div>

              {/* 3. Letter Body (Page 1 Content) */}
              <div className="text-xs text-slate-800 text-justify space-y-3 leading-relaxed">
                <p>Dear <strong>{emp.name}</strong>,</p>

                <p>
                  Following the formal interview and selection process, the Management of <strong>TASLA SOFT</strong> is pleased 
                  to appoint you to the position of <strong>{activeDesignation}</strong> in our <strong>{activeDepartment}</strong> department, 
                  effective from <strong>{formattedJoiningDate}</strong>, subject to the terms and conditions outlined hereunder:
                </p>

                <div className="space-y-2.5 pl-1">
                  <div>
                    <h3 className="font-bold text-slate-950">1. Designation, Role & Reporting</h3>
                    <p className="text-slate-700 mt-0.5">
                      You shall serve as <strong>{activeDesignation}</strong> based out of our corporate office located at <strong>{emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</strong>. 
                      You will report directly to <strong>{activeReporting}</strong> or such other executive as designated by the Company.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-950">2. Probation Period & Confirmation</h3>
                    <p className="text-slate-700 mt-0.5">
                      You shall be on probation for a period of six (6) months from your date of joining. Upon successful evaluation of your performance and conduct, 
                      your employment will be confirmed in writing.
                    </p>
                  </div>

                  {/* Section 3: Detailed Salary Schedule Table */}
                  <div>
                    <h3 className="font-bold text-slate-950">3. Remuneration & Compensation Schedule</h3>
                    <p className="text-slate-700 mt-0.5">
                      Your total Cost-to-Company (CTC) is fixed at <strong>₹{annualCtc.toLocaleString('en-IN')}/-</strong> per annum, 
                      yielding a monthly gross compensation of <strong>₹{monthlyGross.toLocaleString('en-IN')}/-</strong>, payable on the last working day of each calendar month via direct bank credit.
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
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{basic.toLocaleString('en-IN')}/-</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(basic * 12).toLocaleString('en-IN')}/-</td>
                          </tr>
                          <tr className="divide-x divide-slate-200">
                            <td className="py-1 px-3 text-slate-700 font-medium">House Rent Allowance (HRA)</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{hra.toLocaleString('en-IN')}/-</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(hra * 12).toLocaleString('en-IN')}/-</td>
                          </tr>
                          <tr className="divide-x divide-slate-200">
                            <td className="py-1 px-3 text-slate-700 font-medium">Special Allowance</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{specialAllowance.toLocaleString('en-IN')}/-</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(specialAllowance * 12).toLocaleString('en-IN')}/-</td>
                          </tr>
                          <tr className="divide-x divide-slate-200">
                            <td className="py-1 px-3 text-slate-700 font-medium">Conveyance Allowance</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{conveyance.toLocaleString('en-IN')}/-</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(conveyance * 12).toLocaleString('en-IN')}/-</td>
                          </tr>
                          <tr className="divide-x divide-slate-200">
                            <td className="py-1 px-3 text-slate-700 font-medium">Medical & Executive Allowance</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{medical.toLocaleString('en-IN')}/-</td>
                            <td className="py-1 px-3 text-right font-mono text-slate-900">₹{(medical * 12).toLocaleString('en-IN')}/-</td>
                          </tr>
                          {incrementBonus > 0 && (
                            <tr className="divide-x divide-slate-200 bg-emerald-50/40">
                              <td className="py-1 px-3 text-emerald-800 font-semibold">Increment / Performance Bonus Added</td>
                              <td className="py-1 px-3 text-right font-mono text-emerald-700 font-semibold">+₹{incrementBonus.toLocaleString('en-IN')}/-</td>
                              <td className="py-1 px-3 text-right font-mono text-emerald-700 font-semibold">+₹{(incrementBonus * 12).toLocaleString('en-IN')}/-</td>
                            </tr>
                          )}
                          {salaryReduction > 0 && (
                            <tr className="divide-x divide-slate-200 bg-rose-50/40">
                              <td className="py-1 px-3 text-rose-800 font-semibold">Salary Adjustment / Reduction</td>
                              <td className="py-1 px-3 text-right font-mono text-rose-700 font-semibold">-₹{salaryReduction.toLocaleString('en-IN')}/-</td>
                              <td className="py-1 px-3 text-right font-mono text-rose-700 font-semibold">-₹{(salaryReduction * 12).toLocaleString('en-IN')}/-</td>
                            </tr>
                          )}
                          <tr className="divide-x divide-slate-200 bg-slate-50 font-bold border-t border-slate-300">
                            <td className="py-1.5 px-3 text-slate-900">Total Gross CTC (Cost to Company)</td>
                            <td className="py-1.5 px-3 text-right font-mono text-[#0B2A59]">₹{monthlyGross.toLocaleString('en-IN')}/-</td>
                            <td className="py-1.5 px-3 text-right font-mono text-[#0B2A59]">₹{annualCtc.toLocaleString('en-IN')}/-</td>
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

            {/* PAGE 2 OF 2: Working Hours, IP, Notice Period & Acceptance */}
            <CorporatePage
              pageNumber={2}
              totalPages={2}
              refNumber={refNumber}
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

                {/* Formal Candidate Acceptance & Corporate Endorsement Block */}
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

      // 1 PAGE COMPACT APPOINTMENT LETTER
      return (
        <CorporatePage
          pageNumber={1}
          totalPages={1}
          refNumber={refNumber}
          issueDate={issueDate}
          recipientName={emp.name}
        >
          {/* Recipient Address Block */}
          <div className="text-xs text-slate-800 space-y-0.5 border-l-2 border-[#1D4ED8] pl-3 py-0.5">
            <p className="font-bold text-slate-900">To,</p>
            <p className="font-bold text-sm text-slate-950">{emp.name}</p>
            <p className="font-mono text-slate-600">Employee ID: {emp.id} • {emp.department} ({emp.designation})</p>
            <p className="text-slate-600">Location: {emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</p>
          </div>

          {/* Subject */}
          <div className="border-b border-slate-200 pb-1.5">
            <h2 className="font-extrabold text-xs text-slate-950 tracking-wide uppercase">
              SUBJECT: APPOINTMENT LETTER — {emp.designation.toUpperCase()}
            </h2>
          </div>

          {/* Body */}
          <div className="text-[11px] text-slate-800 text-justify space-y-2 leading-relaxed">
            <p>Dear <strong>{emp.name}</strong>,</p>
            <p>
              Management of <strong>TASLA SOFT</strong> is pleased to appoint you as <strong>{emp.designation}</strong> in our <strong>{emp.department}</strong> department, effective <strong>{formattedJoiningDate}</strong>, subject to company policies:
            </p>

            <div className="space-y-1.5 pl-1">
              <p><strong>1. Role & Reporting:</strong> Reporting to {emp.reportingManager} at {emp.location || 'Cyber Towers, Hyderabad'}.</p>
              <p><strong>2. Probation:</strong> Six (6) months probation from date of joining, confirmed in writing upon review.</p>
              
              {/* Compact Compensation Summary Table */}
              <div className="border border-slate-300 rounded-lg overflow-hidden bg-white my-1">
                <table className="w-full text-left text-[10.5px]">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300 font-bold divide-x divide-slate-300">
                      <th className="py-1 px-2.5">Salary Component</th>
                      <th className="py-1 px-2.5 text-right">Monthly (₹)</th>
                      <th className="py-1 px-2.5 text-right">Annual (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="divide-x divide-slate-200">
                      <td className="py-1 px-2.5">Basic Salary + HRA + Special Allowance</td>
                      <td className="py-1 px-2.5 text-right font-mono">₹{(basic + hra + specialAllowance).toLocaleString('en-IN')}/-</td>
                      <td className="py-1 px-2.5 text-right font-mono">₹{((basic + hra + specialAllowance) * 12).toLocaleString('en-IN')}/-</td>
                    </tr>
                    <tr className="divide-x divide-slate-200 bg-slate-50 font-bold">
                      <td className="py-1 px-2.5">Total Cost-to-Company (CTC)</td>
                      <td className="py-1 px-2.5 text-right font-mono text-[#0B2A59]">₹{monthlyGross.toLocaleString('en-IN')}/-</td>
                      <td className="py-1 px-2.5 text-right font-mono text-[#0B2A59]">₹{annualCtc.toLocaleString('en-IN')}/-</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p><strong>3. Working Hours & Leave:</strong> 09:30 AM to 06:30 PM (Mon-Fri) with statutory paid leave entitlement.</p>
              <p><strong>4. Confidentiality & IP:</strong> Strict confidentiality regarding proprietary intellectual property.</p>
              <p><strong>5. Notice Period:</strong> Sixty (60) days written notice upon confirmation.</p>
            </div>

            <p className="pt-1">
              Please sign and return the duplicate copy of this letter as confirmation of your formal acceptance.
            </p>

            <div className="pt-4 border-t border-slate-200 mt-3 flex items-end justify-between text-[11px]">
              <div>
                <p className="font-bold text-slate-900">For TASLA SOFT</p>
                <p className="text-[10px] text-slate-500">Corporate Human Resources</p>
              </div>
              <div className="text-right">
                <div className="w-40 border-b border-slate-400 mb-1 ml-auto" />
                <p className="font-bold text-slate-900">{emp.name}</p>
                <p className="text-[9.5px] text-slate-500">Acceptance Signature & Date</p>
              </div>
            </div>
          </div>
        </CorporatePage>
      );
    }

    // TEMPLATE B: OFFER OF EMPLOYMENT (NO SALARY BREAKDOWN TABLE)
    if (letterType === 'offer') {
      return (
        <CorporatePage
          pageNumber={1}
          totalPages={1}
          refNumber={refNumber}
          issueDate={issueDate}
          recipientName={emp.name}
        >
          {/* 1. Recipient Address Block */}
          <div className="text-xs text-slate-800 space-y-0.5 border-l-2 border-[#1D4ED8] pl-3 py-0.5">
            <p className="font-bold text-slate-900">To,</p>
            <p className="font-bold text-sm text-slate-950">{emp.name}</p>
            <p className="font-mono text-slate-600">Candidate Ref: {emp.id}</p>
            <p className="text-slate-600">Position Offered: {emp.designation} ({emp.department})</p>
            <p className="text-slate-600">Location: {emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</p>
          </div>

          {/* 2. Formal Subject Line */}
          <div className="border-b border-slate-200 pb-2">
            <h2 className="font-extrabold text-xs text-slate-950 tracking-wide uppercase">
              SUBJECT: FORMAL OFFER OF EMPLOYMENT — {emp.designation.toUpperCase()}
            </h2>
          </div>

          {/* 3. Letter Body Paragraphs */}
          <div className="text-xs text-slate-800 text-justify space-y-3 leading-relaxed">
            <p>Dear <strong>{emp.name}</strong>,</p>

            <p>
              Following the formal interview and selection process, the Management of <strong>TASLA SOFT</strong> is pleased 
              to extend this formal offer of employment for the position of <strong>{emp.designation}</strong> in our <strong>{emp.department}</strong> division.
            </p>

            <p>
              We were deeply impressed by your technical competence, analytical abilities, and professional aptitude demonstrated during our recruitment evaluations. We are confident you will make vital contributions to our organizational objectives.
            </p>

            {/* 1. Position & Workplace Summary */}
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
                    <strong className="text-[#0B2A59] font-semibold">{formattedJoiningDate} (09:30 AM IST)</strong>
                  </div>
                  <div className="p-2">
                    <span className="text-slate-500 block text-[9.5px]">Employment Classification:</span>
                    <strong className="text-emerald-700 font-semibold">Full-Time / Regular Payroll</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Structured Remuneration Terms (NO Salary Table, per corporate offer letter standards) */}
            <div className="space-y-1 pt-0.5">
              <h3 className="font-bold text-slate-950 text-xs uppercase tracking-wide">2. Remuneration & Compensation Terms</h3>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <p className="text-slate-800 text-xs leading-relaxed">
                  Your total Cost-to-Company (CTC) is offered at <strong>₹{annualCtc.toLocaleString('en-IN')}/- (Rupees Seven Lakh Eighty Thousand Only)</strong> per annum, yielding an estimated monthly gross compensation of <strong>₹{monthlyGross.toLocaleString('en-IN')}/-</strong>.
                </p>
                <p className="text-[10.5px] text-slate-600 leading-relaxed">
                  * The detailed component-wise salary annexure, statutory allocations (EPF, ESI, Professional Tax), and tax structure will be formalized in your official Letter of Appointment upon reporting and completion of joining formalities.
                </p>
              </div>
            </div>

            {/* 3. Terms of Employment & Conditions */}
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
        refNumber={refNumber}
        issueDate={issueDate}
        recipientName={emp.name}
      >
        {/* Recipient Address Block */}
        <div className="text-xs text-slate-800 space-y-0.5 border-l-2 border-[#1D4ED8] pl-3 py-0.5">
          <p className="font-bold text-slate-900">To,</p>
          <p className="font-bold text-sm text-slate-950">{emp.name}</p>
          <p className="font-mono text-slate-600">Employee ID: {emp.id}</p>
          <p className="text-slate-600">Department: {emp.department} ({emp.designation})</p>
          <p className="text-slate-600">Location: {emp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</p>
        </div>

        {/* Subject */}
        <div className="border-b border-slate-200 pb-2">
          <h2 className="font-extrabold text-xs text-slate-950 tracking-wide uppercase">
            SUBJECT: FORMAL LEAVE SANCTION & AUTHORIZATION ORDER
          </h2>
        </div>

        {/* Body */}
        <div className="text-xs text-slate-800 text-justify space-y-3.5 leading-relaxed">
          <p>
            With reference to your formal leave application submitted on <strong>21 September 2026</strong> requesting 
            <strong> 4 (Four) Working Days</strong> of <strong>{activeLeave.leaveType}</strong>, the Management of <strong>TASLA SOFT</strong> has formally reviewed and processed your request.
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
                  <td className="py-1.5 px-3 font-bold text-slate-900">{activeLeave.leaveType} (Paid Absence)</td>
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
              <p className="font-mono text-[10px] text-slate-600">Sanction ID: {activeLeave.id}</p>
              <p className="text-emerald-700 font-bold text-[10.5px]">Status: Authorized & Dispatched</p>
            </div>
          </div>
        </div>
      </CorporatePage>
    );
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn print-modal-container">
      <div className="relative w-full max-w-4xl max-h-[94vh] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col text-slate-900 print-modal-dialog">
        
        {/* Header Bar (Hidden on Print) */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between no-print">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {isEmployee ? 'Official Corporate Document Preview' : 'Corporate Document Engine & Letter Generator'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {canModifyLetters && !isBatchMode && (
              <button
                onClick={() => setIsEditingLetter(!isEditingLetter)}
                className={`px-3.5 py-1.5 rounded-xl font-semibold text-xs transition flex items-center gap-1.5 border cursor-pointer ${
                  isEditingLetter
                    ? 'bg-[#071A3D] text-white border-[#071A3D]'
                    : 'bg-white text-indigo-700 border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditingLetter ? 'Close Modify Panel' : 'Edit / Modify Letter & Salary'}</span>
              </button>
            )}
            <button
              onClick={handleDownloadPDF}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-98"
              title="Download official PDF binary directly"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
              title="Print Document"
            >
              <Printer className="w-4 h-4" />
              <span>Print Document</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Controls Bar (Admin only / Hidden on Print) */}
        {!isEmployee && (
          <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex flex-wrap items-center justify-between gap-4 no-print">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {!isBatchMode && (
                <div className="flex items-center gap-2">
                  <span className="text-slate-600 font-medium">Select Employee:</span>
                  <select
                    value={selectedEmpId}
                    onChange={(e) => setSelectedEmpId(e.target.value)}
                    className="bg-white border border-slate-300 text-slate-900 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 max-w-[240px] shadow-sm font-medium"
                  >
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.id} • {emp.name} ({emp.department})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Batch Mode Toggle */}
              <button
                onClick={() => setIsBatchMode(!isBatchMode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition border cursor-pointer ${
                  isBatchMode
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-300'
                }`}
                title="Batch Mode: Generate and print every employee's letter sequentially on a fresh sheet"
              >
                {isBatchMode ? `Batch Mode (${employees.length} Emps)` : `Batch Print All (${employees.length})`}
              </button>

              {/* Template Selector with 4 Types */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setLetterType('confirmation')}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                    letterType === 'confirmation'
                      ? 'bg-white text-indigo-700 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Employment Confirmation
                </button>
                <button
                  onClick={() => setLetterType('appointment')}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                    letterType === 'appointment'
                      ? 'bg-white text-indigo-700 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Appointment Letter
                </button>
                <button
                  onClick={() => setLetterType('offer')}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                    letterType === 'offer'
                      ? 'bg-white text-indigo-700 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Offer of Employment
                </button>
                {canManageLeaveLetters && (
                  <button
                    onClick={() => setLetterType('leave_acceptance')}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition flex items-center gap-1.5 cursor-pointer ${
                      letterType === 'leave_acceptance'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-emerald-700 hover:text-emerald-800'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Leave Acceptance Letter</span>
                  </button>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            {canModifyLetters && (
              <div>
                {isCurrentlyIssued ? (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Officially Issued</span>
                    </span>
                    <button
                      onClick={handleIssueLetter}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Re-Issue Letter</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleIssueLetter}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-2xs transition flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Issue & Sign Document</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* HR & Admin Exclusive Edit / Modify & Re-Issue Panel */}
        {canModifyLetters && isEditingLetter && !isBatchMode && (
          <div className="p-4 border-b border-indigo-200 bg-indigo-50/40 space-y-3 no-print">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900">
                Modify Letter & Salary Structure — {currentEmp.id} • {currentEmp.name}
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setEditIncrementBonus(prev => Number(prev) + 5000)}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-300 font-bold transition cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> +₹5,000 Increment
                </button>
                <button
                  type="button"
                  onClick={() => setEditIncrementBonus(prev => Number(prev) + 10000)}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-300 font-bold transition cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> +₹10,000 Increment
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditIncrementBonus(0);
                    setEditSalaryReduction(0);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-800 hover:text-white text-slate-700 border border-slate-300 font-bold transition cursor-pointer flex items-center gap-1"
                >
                  <Minus className="w-3 h-3" /> Reset Increment / Delete
                </button>
              </div>
            </div>

            {letterType === 'confirmation' ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">Designation</label>
                  <input
                    type="text"
                    value={editDesignation}
                    onChange={(e) => setEditDesignation(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">Department</label>
                  <input
                    type="text"
                    value={editDepartment}
                    onChange={(e) => setEditDepartment(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-indigo-700 uppercase mb-0.5">Confirmation Purpose / Reason</label>
                  <input
                    type="text"
                    value={editPurpose}
                    onChange={(e) => setEditPurpose(e.target.value)}
                    placeholder="e.g. official records and verification purposes"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-indigo-300 bg-white font-semibold text-indigo-900"
                  />
                </div>
                <div className="sm:col-span-3 flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleSaveAndReIssue}
                    className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save & Re-Issue Confirmation</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">Designation</label>
                  <input
                    type="text"
                    value={editDesignation}
                    onChange={(e) => setEditDesignation(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">Department</label>
                  <input
                    type="text"
                    value={editDepartment}
                    onChange={(e) => setEditDepartment(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">Basic Salary (₹)</label>
                  <input
                    type="number"
                    value={editBasic}
                    onChange={(e) => setEditBasic(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">HRA (₹)</label>
                  <input
                    type="number"
                    value={editHra}
                    onChange={(e) => setEditHra(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">Special Allowance (₹)</label>
                  <input
                    type="number"
                    value={editSpecial}
                    onChange={(e) => setEditSpecial(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-emerald-700 uppercase mb-0.5">Add Increment / Bonus (+₹)</label>
                  <input
                    type="number"
                    value={editIncrementBonus}
                    onChange={(e) => setEditIncrementBonus(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white font-mono font-bold text-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-rose-700 uppercase mb-0.5">Delete / Reduce Salary (-₹)</label>
                  <input
                    type="number"
                    value={editSalaryReduction}
                    onChange={(e) => setEditSalaryReduction(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-rose-300 bg-white font-mono font-bold text-rose-700"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleSaveAndReIssue}
                    className="w-full px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save & Re-Issue</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Scrollable Viewport */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-100 print:bg-white print:p-0 print-modal-body">
          {isBatchMode && !isEmployee ? (
            <div className="space-y-12 print:space-y-0 w-full flex flex-col items-center">
              {employees.map((emp) => (
                <div key={emp.id} className="employee-page-group mb-12 print:mb-0 w-full flex justify-center">
                  {renderSingleEmployeeLetter(emp)}
                </div>
              ))}
            </div>
          ) : (
            renderSingleEmployeeLetter(currentEmp)
          )}
        </div>

        {/* Modal Footer (Hidden on Print) */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500 no-print">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Digital verification authentic • Ready for print and regulatory archival.</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-98"
              title="Download official PDF binary directly"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
              title="Open browser print dialog"
            >
              <Printer className="w-4 h-4" />
              <span>Print Document</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>

      </div>
    </div>,
    document.body
  );
};
