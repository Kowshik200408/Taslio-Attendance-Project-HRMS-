import React from 'react';
import { createPortal } from 'react-dom';
import { X, Printer, CheckCircle2, Edit3, RotateCcw, Save, Plus, Minus, Download } from 'lucide-react';
import { Employee, UserRole } from '../../types/hrms';
import { calculatePayroll } from '../../utils/payrollUtils';
import { CorporatePage, preloadLetterhead } from '../common/CorporateLetterhead';
import { downloadPayslipPDF } from '../../utils/pdfGenerator';

interface PayslipModalProps {
  isOpen: boolean;
  onClose: () => void;
  employee: Employee;
  employees?: Employee[];
  initialBatchMode?: boolean;
  month?: string;
  year?: number;
  currentRole?: UserRole;
  onUpdateEmployee?: (empId: string, updates: Partial<Employee>) => void;
}

export const PayslipModal: React.FC<PayslipModalProps> = ({
  isOpen,
  onClose,
  employee,
  employees,
  initialBatchMode = false,
  month = 'August',
  year = 2026,
  currentRole = 'HR_ADMIN',
  onUpdateEmployee
}) => {
  const [selectedEmpId, setSelectedEmpId] = React.useState<string>(employee.id);
  const [isBatchMode, setIsBatchMode] = React.useState<boolean>(initialBatchMode);
  const [payslipFormat] = React.useState<'standard' | 'multi_row'>('standard');
  const [isEditingPayslip, setIsEditingPayslip] = React.useState<boolean>(false);
  const [reIssuedToast, setReIssuedToast] = React.useState<boolean>(false);

  const currentEmp = (employees && employees.find(e => e.id === selectedEmpId)) || employee;
  const canModifyPayslip = currentRole === 'SUPER_ADMIN' || currentRole === 'HR_ADMIN' || currentRole === 'HR_EXECUTIVE';

  const [editBasic, setEditBasic] = React.useState<number>(currentEmp.salary.basic);
  const [editHra, setEditHra] = React.useState<number>(currentEmp.salary.hra);
  const [editSpecial, setEditSpecial] = React.useState<number>(currentEmp.salary.specialAllowance);
  const [editConveyance, setEditConveyance] = React.useState<number>(currentEmp.salary.conveyance ?? 2000);
  const [editMedical, setEditMedical] = React.useState<number>(currentEmp.salary.medical ?? 1500);
  const [editIncrementBonus, setEditIncrementBonus] = React.useState<number>(currentEmp.salary.bonus || 0);
  const [editSalaryReduction, setEditSalaryReduction] = React.useState<number>(currentEmp.salary.customDeduction || 0);

  React.useEffect(() => {
    setSelectedEmpId(employee.id);
  }, [employee]);

  React.useEffect(() => {
    setIsBatchMode(initialBatchMode);
  }, [initialBatchMode]);

  React.useEffect(() => {
    if (currentEmp) {
      setEditBasic(currentEmp.salary.basic);
      setEditHra(currentEmp.salary.hra);
      setEditSpecial(currentEmp.salary.specialAllowance);
      setEditConveyance(currentEmp.salary.conveyance ?? 2000);
      setEditMedical(currentEmp.salary.medical ?? 1500);
      setEditIncrementBonus(currentEmp.salary.bonus || 0);
      setEditSalaryReduction(currentEmp.salary.customDeduction || 0);
    }
  }, [selectedEmpId, currentEmp.id, currentEmp.salary.gross]);

  if (!isOpen) return null;

  const formatINR = (val: number) => {
    return (val || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const handleSaveAndReIssuePayslip = () => {
    if (!canModifyPayslip) return;
    const newGross = Math.max(
      0,
      Number(editBasic) +
        Number(editHra) +
        Number(editSpecial) +
        Number(editConveyance) +
        Number(editMedical) +
        Number(editIncrementBonus)
    );
    const pf = currentEmp.salary.pf || 1800;
    const pt = currentEmp.salary.professionalTax || 200;
    const tds = currentEmp.salary.tds || Math.round(newGross * 0.08);
    const netSalary = Math.max(0, newGross - (pf + pt + tds + Number(editSalaryReduction)));

    if (onUpdateEmployee) {
      onUpdateEmployee(currentEmp.id, {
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
    setIsEditingPayslip(false);
    setReIssuedToast(true);
    setTimeout(() => setReIssuedToast(false), 3500);
  };

  const handlePrint = async () => {
    await preloadLetterhead();
    document.body.classList.add('printing-modal-active');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing-modal-active');
    }, 1000);
  };

  /**
   * Renders the payslip for a given employee.
   */
  const renderSingleEmployeePayslip = (targetEmp: Employee) => {
    const useLiveDraft = isEditingPayslip && targetEmp.id === currentEmp.id;
    const basic = useLiveDraft ? Number(editBasic) : targetEmp.salary.basic;
    const hra = useLiveDraft ? Number(editHra) : targetEmp.salary.hra;
    const specialAllowance = useLiveDraft ? Number(editSpecial) : targetEmp.salary.specialAllowance;
    const conveyance = useLiveDraft ? Number(editConveyance) : (targetEmp.salary.conveyance ?? 2000);
    const medical = useLiveDraft ? Number(editMedical) : (targetEmp.salary.medical ?? 1500);
    const incrementBonus = useLiveDraft ? Number(editIncrementBonus) : (targetEmp.salary.bonus || 0);
    const salaryReduction = useLiveDraft ? Number(editSalaryReduction) : (targetEmp.salary.customDeduction || 0);

    const pf = targetEmp.salary.pf;
    const pt = targetEmp.salary.professionalTax;
    const tds = targetEmp.salary.tds;

    const effectiveEmp: Employee = useLiveDraft
      ? {
          ...targetEmp,
          salary: {
            ...targetEmp.salary,
            basic,
            hra,
            specialAllowance,
            conveyance,
            medical,
            bonus: incrementBonus,
            customDeduction: salaryReduction,
            gross: Math.max(0, basic + hra + specialAllowance + conveyance + medical + incrementBonus)
          }
        }
      : targetEmp;

    const payroll = calculatePayroll(effectiveEmp);

    if (payslipFormat === 'standard') {
      return (
        <CorporatePage 
          hideRefDate={true} 
          pageNumber={1} 
          totalPages={1}
          recipientName={targetEmp.name}
        >
          {/* 1. Document Title Banner */}
          <div className="bg-[#0A2540] text-white px-3.5 py-1.5 rounded-lg flex items-center justify-between font-semibold shadow-xs">
            <span className="tracking-wide uppercase text-xs">
              PAYSLIP FOR THE MONTH OF {month.toUpperCase()} {year}
            </span>
            <div className="flex items-center gap-3 text-[10px] font-mono">
              <span className="text-slate-300">PF EST: AP/HYD/0049281/000</span>
              <span className="text-amber-300 font-medium">Pay Date: 31-{month.slice(0, 3)}-{year}</span>
            </div>
          </div>

          {/* 2. Employee Metadata Grid (Bordered Table) */}
          <div className="w-full border border-slate-300 rounded-lg overflow-hidden bg-white shadow-2xs">
            <table className="w-full border-collapse text-[10.5px] table-fixed">
              <tbody>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 w-1/4 border-r border-slate-200">Employee Code</td>
                  <td className="py-1 px-2.5 font-mono font-bold text-slate-900 w-1/4 border-r border-slate-200 truncate">{targetEmp.id}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 w-1/4 border-r border-slate-200">Employee Name</td>
                  <td className="py-1 px-2.5 font-bold text-slate-900 w-1/4 truncate">{targetEmp.name}</td>
                </tr>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Designation</td>
                  <td className="py-1 px-2.5 text-slate-900 border-r border-slate-200 truncate">{targetEmp.designation}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Department</td>
                  <td className="py-1 px-2.5 text-slate-900 truncate">{targetEmp.department}</td>
                </tr>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Date of Joining</td>
                  <td className="py-1 px-2.5 font-mono text-slate-900 border-r border-slate-200">{targetEmp.joiningDate || '01-Jul-2021'}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Work Location</td>
                  <td className="py-1 px-2.5 text-slate-900 truncate">{targetEmp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</td>
                </tr>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Bank Name</td>
                  <td className="py-1 px-2.5 text-slate-900 border-r border-slate-200 truncate">{targetEmp.bankDetails.bankName}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Bank Account No</td>
                  <td className="py-1 px-2.5 font-mono font-bold text-slate-900">{targetEmp.bankDetails.accountNumber}</td>
                </tr>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Bank IFSC</td>
                  <td className="py-1 px-2.5 font-mono text-slate-900 border-r border-slate-200">{targetEmp.bankDetails.ifsc}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">PAN Number</td>
                  <td className="py-1 px-2.5 font-mono font-bold text-slate-900">{targetEmp.bankDetails.pan}</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">PF UAN</td>
                  <td className="py-1 px-2.5 font-mono text-slate-900 border-r border-slate-200">101293847291</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Tax Regime</td>
                  <td className="py-1 px-2.5 text-slate-900">New Tax Regime (u/s 115BAC)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3. Days & Attendance Summary Table (5 Columns) */}
          <div className="w-full border border-slate-300 rounded-lg overflow-hidden bg-white shadow-2xs">
            <table className="w-full border-collapse text-[10.5px] text-center table-fixed">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold">
                  <th className="py-1.5 px-2 w-1/5 border-r border-slate-300">Total Calendar Days</th>
                  <th className="py-1.5 px-2 w-1/5 border-r border-slate-300">Effective Working Days</th>
                  <th className="py-1.5 px-2 w-1/5 border-r border-slate-300 text-emerald-800 bg-emerald-50/40">Paid Days</th>
                  <th className="py-1.5 px-2 w-1/5 border-r border-slate-300 text-rose-700">Loss of Pay (LOP)</th>
                  <th className="py-1.5 px-2 w-1/5 text-amber-700">Leave Availed</th>
                </tr>
              </thead>
              <tbody>
                <tr className="font-mono font-semibold text-slate-900 bg-white">
                  <td className="py-1 px-2 border-r border-slate-300">{payroll.totalCalendarDays}</td>
                  <td className="py-1 px-2 border-r border-slate-300 text-indigo-700">{payroll.effectiveWorkingDays}</td>
                  <td className="py-1 px-2 border-r border-slate-300 text-emerald-700 font-bold bg-emerald-50/40">
                    {payroll.paidDays}
                  </td>
                  <td className={`py-1 px-2 border-r border-slate-300 font-bold ${payroll.lopDays > 0 ? 'text-rose-600 bg-rose-50/40' : 'text-slate-500'}`}>
                    {payroll.lopDays}
                  </td>
                  <td className={`py-1 px-2 font-semibold ${payroll.leaveAvailed > 0 ? 'text-amber-700' : 'text-slate-500'}`}>
                    {payroll.leaveAvailed}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4. Earnings & Deductions Dual-Column Ledger */}
          <div className="w-full border border-slate-300 rounded-lg overflow-hidden bg-white shadow-2xs">
            <table className="w-full border-collapse text-[10.5px] table-fixed">
              <thead>
                <tr className="bg-slate-800 text-white font-bold divide-x divide-slate-700">
                  <th className="py-1.5 px-3 text-left w-4/12">EARNINGS</th>
                  <th className="py-1.5 px-3 text-right w-2/12">AMOUNT (₹)</th>
                  <th className="py-1.5 px-3 text-left w-4/12">DEDUCTIONS</th>
                  <th className="py-1.5 px-3 text-right w-2/12">AMOUNT (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">Basic Salary</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹{formatINR(basic)}</td>
                  <td className="py-1 px-3 text-slate-800">Provident Fund (EPF)</td>
                  <td className="py-1 px-3 text-right font-mono font-medium text-rose-700">₹{formatINR(pf)}</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">House Rent Allowance (HRA)</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹{formatINR(hra)}</td>
                  <td className="py-1 px-3 text-slate-800">Professional Tax (PT)</td>
                  <td className="py-1 px-3 text-right font-mono font-medium text-rose-700">₹{formatINR(pt)}</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">Special Allowance</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹{formatINR(specialAllowance)}</td>
                  <td className="py-1 px-3 text-slate-800">Tax Deducted at Source (TDS)</td>
                  <td className="py-1 px-3 text-right font-mono font-medium text-rose-700">₹{formatINR(tds)}</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">Conveyance Allowance</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹{formatINR(conveyance)}</td>
                  <td className="py-1 px-3 text-slate-800">Voluntary PF (VPF)</td>
                  <td className="py-1 px-3 text-right font-mono font-medium text-slate-500">₹0.00</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">Medical Allowance</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹{formatINR(medical)}</td>
                  <td className="py-1 px-3 text-slate-800">
                    <div>
                      <span className={`font-semibold ${payroll.lopDays > 0 ? 'text-rose-900' : 'text-slate-800'}`}>
                        Loss of Pay (LOP)
                      </span>
                      {payroll.lopDays > 0 && (
                        <span className="text-[9.5px] text-rose-600 block">
                          ({payroll.lopDays} Day{payroll.lopDays > 1 ? 's' : ''} @ ₹{formatINR(payroll.dailySalary)}/day)
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-1 px-3 text-right font-mono font-medium">
                    {payroll.lopDeduction > 0 ? (
                      <span className="text-rose-700 font-bold">
                        ₹{formatINR(payroll.lopDeduction)}
                      </span>
                    ) : (
                      <span className="text-slate-400 font-medium">₹0.00</span>
                    )}
                  </td>
                </tr>
                {(incrementBonus > 0 || salaryReduction > 0) && (
                  <tr className="divide-x divide-slate-200 bg-indigo-50/30">
                    <td className="py-1 px-3 text-emerald-800 font-semibold">
                      {incrementBonus > 0 ? 'Increment / Performance Bonus' : 'Additional Allowance'}
                    </td>
                    <td className="py-1 px-3 text-right font-mono font-semibold text-emerald-700">
                      {incrementBonus > 0 ? `+₹${formatINR(incrementBonus)}` : '₹0.00'}
                    </td>
                    <td className="py-1 px-3 text-rose-800 font-semibold">
                      {salaryReduction > 0 ? 'Salary Adjustment / Reduction' : 'Other Adjustment'}
                    </td>
                    <td className="py-1 px-3 text-right font-mono font-semibold text-rose-700">
                      {salaryReduction > 0 ? `₹${formatINR(salaryReduction)}` : '₹0.00'}
                    </td>
                  </tr>
                )}
                <tr className="divide-x divide-slate-300 bg-slate-100 font-bold border-t border-slate-300">
                  <td className="py-1.5 px-3 text-slate-900">Total Gross Earnings (A)</td>
                  <td className="py-1.5 px-3 text-right font-mono text-indigo-900">₹{formatINR(payroll.gross)}</td>
                  <td className="py-1.5 px-3 text-slate-900">Total Deductions (B)</td>
                  <td className="py-1.5 px-3 text-right font-mono text-rose-700">
                    ₹{formatINR(payroll.totalDeductions)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 5. Net Pay Highlight Box */}
          <div className="border border-slate-800 rounded-lg p-2.5 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <span className="text-[9.5px] uppercase font-bold text-slate-600 tracking-wider block">
                Net Salary Payable / Paid (A - B)
              </span>
              <span className="text-xl font-black font-mono text-slate-950 block mt-0.5">
                ₹{formatINR(payroll.netSalary)}
              </span>
              <p className="text-[10px] text-slate-700 font-medium italic mt-0.5">
                Amount in Words: <strong className="text-slate-900">{payroll.netSalaryInWords}</strong>
              </p>
            </div>

            <div className="text-right text-[10px] text-slate-600 shrink-0 border-t sm:border-t-0 sm:border-l sm:pl-3 border-slate-300 pt-1.5 sm:pt-0 space-y-0.5">
              <p>Mode of Payment: <strong className="text-slate-900">Direct Bank Transfer</strong></p>
              <p>Status: <strong className="text-emerald-700 font-bold">Disbursed & Reconciled</strong></p>
              <p className="font-mono text-[9.5px] text-slate-500">Ref: HDFCN26083189201</p>
            </div>
          </div>
        </CorporatePage>
      );
    }

    // EXTENDED ITEMIZED 2-PAGE PAYSLIP (Requirements 2, 3, 4, 6)
    return (
      <div className="space-y-8 print:space-y-0 w-full flex flex-col items-center">
        {/* PAGE 1 OF 2: Header, Metadata Grid, Attendance & Primary Allowances */}
        <CorporatePage
          hideRefDate={true}
          pageNumber={1}
          totalPages={2}
          recipientName={targetEmp.name}
          footerNote="[Continued on Page 2 — Extended Allowances, Deductions & Net Disbursal →]"
        >
          {/* 1. Document Title Banner */}
          <div className="bg-[#0A2540] text-white px-3.5 py-1.5 rounded-lg flex items-center justify-between font-semibold shadow-xs">
            <span className="tracking-wide uppercase text-xs">
              PAYSLIP STATEMENT FOR THE MONTH OF {month.toUpperCase()} {year}
            </span>
            <div className="flex items-center gap-3 text-[10px] font-mono">
              <span className="text-slate-300">PF EST: AP/HYD/0049281/000</span>
              <span className="text-amber-300 font-medium">Pay Date: 31-{month.slice(0, 3)}-{year}</span>
            </div>
          </div>

          {/* 2. Employee Metadata Grid */}
          <div className="w-full border border-slate-300 rounded-lg overflow-hidden bg-white shadow-2xs">
            <table className="w-full border-collapse text-[10.5px] table-fixed">
              <tbody>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 w-1/4 border-r border-slate-200">Employee Code</td>
                  <td className="py-1 px-2.5 font-mono font-bold text-slate-900 w-1/4 border-r border-slate-200 truncate">{targetEmp.id}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 w-1/4 border-r border-slate-200">Employee Name</td>
                  <td className="py-1 px-2.5 font-bold text-slate-900 w-1/4 truncate">{targetEmp.name}</td>
                </tr>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Designation</td>
                  <td className="py-1 px-2.5 text-slate-900 border-r border-slate-200 truncate">{targetEmp.designation}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Department</td>
                  <td className="py-1 px-2.5 text-slate-900 truncate">{targetEmp.department}</td>
                </tr>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Date of Joining</td>
                  <td className="py-1 px-2.5 font-mono text-slate-900 border-r border-slate-200">{targetEmp.joiningDate || '01-Jul-2021'}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Work Location</td>
                  <td className="py-1 px-2.5 text-slate-900 truncate">{targetEmp.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}</td>
                </tr>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Bank Name</td>
                  <td className="py-1 px-2.5 text-slate-900 border-r border-slate-200 truncate">{targetEmp.bankDetails.bankName}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Bank Account No</td>
                  <td className="py-1 px-2.5 font-mono font-bold text-slate-900">{targetEmp.bankDetails.accountNumber}</td>
                </tr>
                <tr className="bg-white border-b border-slate-200">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Bank IFSC</td>
                  <td className="py-1 px-2.5 font-mono text-slate-900 border-r border-slate-200">{targetEmp.bankDetails.ifsc}</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">PAN Number</td>
                  <td className="py-1 px-2.5 font-mono font-bold text-slate-900">{targetEmp.bankDetails.pan}</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">PF UAN</td>
                  <td className="py-1 px-2.5 font-mono text-slate-900 border-r border-slate-200">101293847291</td>
                  <td className="py-1 px-2.5 font-semibold text-slate-600 border-r border-slate-200">Tax Regime</td>
                  <td className="py-1 px-2.5 text-slate-900">New Tax Regime (u/s 115BAC)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3. Days & Attendance Summary */}
          <div className="w-full border border-slate-300 rounded-lg overflow-hidden bg-white shadow-2xs">
            <table className="w-full border-collapse text-[10.5px] text-center table-fixed">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold">
                  <th className="py-1.5 px-2 w-1/5 border-r border-slate-300">Total Calendar Days</th>
                  <th className="py-1.5 px-2 w-1/5 border-r border-slate-300">Effective Working Days</th>
                  <th className="py-1.5 px-2 w-1/5 border-r border-slate-300 text-emerald-800 bg-emerald-50/40">Paid Days</th>
                  <th className="py-1.5 px-2 w-1/5 border-r border-slate-300 text-rose-700">Loss of Pay (LOP)</th>
                  <th className="py-1.5 px-2 w-1/5 text-amber-700">Leave Availed</th>
                </tr>
              </thead>
              <tbody>
                <tr className="font-mono font-semibold text-slate-900 bg-white">
                  <td className="py-1 px-2 border-r border-slate-300">{payroll.totalCalendarDays}</td>
                  <td className="py-1 px-2 border-r border-slate-300 text-indigo-700">{payroll.effectiveWorkingDays}</td>
                  <td className="py-1 px-2 border-r border-slate-300 text-emerald-700 font-bold bg-emerald-50/40">
                    {payroll.paidDays}
                  </td>
                  <td className={`py-1 px-2 border-r border-slate-300 font-bold ${payroll.lopDays > 0 ? 'text-rose-600 bg-rose-50/40' : 'text-slate-500'}`}>
                    {payroll.lopDays}
                  </td>
                  <td className={`py-1 px-2 font-semibold ${payroll.leaveAvailed > 0 ? 'text-amber-700' : 'text-slate-500'}`}>
                    {payroll.leaveAvailed}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4. Primary Earnings & Deductions Ledger (Part 1) */}
          <div className="w-full border border-slate-300 rounded-lg overflow-hidden bg-white shadow-2xs">
            <div className="bg-slate-800 text-white px-3 py-1 text-[10.5px] font-bold flex justify-between">
              <span>PART 1: CORE SALARY ALLOWANCES & STATUTORY DEDUCTIONS</span>
              <span className="font-mono text-slate-300">RECORDS 1 - 3</span>
            </div>
            <table className="w-full border-collapse text-[10.5px] table-fixed">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-800 font-bold divide-x divide-slate-300">
                  <th className="py-1.5 px-3 text-left w-4/12">EARNINGS</th>
                  <th className="py-1.5 px-3 text-right w-2/12">AMOUNT (₹)</th>
                  <th className="py-1.5 px-3 text-left w-4/12">DEDUCTIONS</th>
                  <th className="py-1.5 px-3 text-right w-2/12">AMOUNT (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1.5 px-3 text-slate-800">Basic Salary</td>
                  <td className="py-1.5 px-3 text-right font-mono font-medium">₹{formatINR(basic)}</td>
                  <td className="py-1.5 px-3 text-slate-800">Provident Fund (EPF)</td>
                  <td className="py-1.5 px-3 text-right font-mono font-medium text-rose-700">₹{formatINR(pf)}</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1.5 px-3 text-slate-800">House Rent Allowance (HRA)</td>
                  <td className="py-1.5 px-3 text-right font-mono font-medium">₹{formatINR(hra)}</td>
                  <td className="py-1.5 px-3 text-slate-800">Professional Tax (PT)</td>
                  <td className="py-1.5 px-3 text-right font-mono font-medium text-rose-700">₹{formatINR(pt)}</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1.5 px-3 text-slate-800">Special Allowance</td>
                  <td className="py-1.5 px-3 text-right font-mono font-medium">₹{formatINR(specialAllowance)}</td>
                  <td className="py-1.5 px-3 text-slate-800">Tax Deducted at Source (TDS)</td>
                  <td className="py-1.5 px-3 text-right font-mono font-medium text-rose-700">₹{formatINR(tds)}</td>
                </tr>
                <tr className="divide-x divide-slate-300 bg-slate-50 font-bold border-t border-slate-300">
                  <td className="py-1.5 px-3 text-slate-900">Subtotal Part 1 (A1)</td>
                  <td className="py-1.5 px-3 text-right font-mono text-indigo-900">₹{formatINR(basic + hra + specialAllowance)}</td>
                  <td className="py-1.5 px-3 text-slate-900">Subtotal Part 1 (B1)</td>
                  <td className="py-1.5 px-3 text-right font-mono text-rose-700">₹{formatINR(pf + pt + tds)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CorporatePage>

        {/* PAGE 2 OF 2: Repeated Column Headers, Extended Allowances, Grand Total & Net Pay (Requirements 2, 3, 6) */}
        <CorporatePage
          hideRefDate={true}
          pageNumber={2}
          totalPages={2}
          recipientName={targetEmp.name}
          isContinuation={true}
        >
          {/* 1. Continuation Banner */}
          <div className="bg-[#0A2540] text-white px-3.5 py-1.5 rounded-lg flex items-center justify-between font-semibold shadow-xs">
            <span className="tracking-wide uppercase text-xs">
              PART 2: ITEMIZED REIMBURSEMENTS, INCENTIVES & FINAL DISBURSAL
            </span>
            <div className="flex items-center gap-2 text-[10px] font-mono text-amber-300">
              <span>{targetEmp.name} ({targetEmp.id})</span>
            </div>
          </div>

          {/* 2. Extended Ledger Table WITH REPEATED HEADINGS (Requirement 6) */}
          <div className="w-full border border-slate-300 rounded-lg overflow-hidden bg-white shadow-2xs">
            <table className="w-full border-collapse text-[10.5px] table-fixed">
              <thead>
                <tr className="bg-slate-800 text-white font-bold divide-x divide-slate-700">
                  <th className="py-1.5 px-3 text-left w-4/12">EARNINGS</th>
                  <th className="py-1.5 px-3 text-right w-2/12">AMOUNT (₹)</th>
                  <th className="py-1.5 px-3 text-left w-4/12">DEDUCTIONS</th>
                  <th className="py-1.5 px-3 text-right w-2/12">AMOUNT (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">Conveyance Allowance</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹{formatINR(conveyance)}</td>
                  <td className="py-1 px-3 text-slate-800">Voluntary PF (VPF)</td>
                  <td className="py-1 px-3 text-right font-mono font-medium text-slate-500">₹0.00</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">Medical Allowance</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹{formatINR(medical)}</td>
                  <td className="py-1 px-3 text-slate-800">Group Medical Insurance</td>
                  <td className="py-1 px-3 text-right font-mono font-medium text-slate-500">₹0.00</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">Remote & Internet Allowance</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹1,500.00</td>
                  <td className="py-1 px-3 text-slate-800">Corporate Welfare Fund</td>
                  <td className="py-1 px-3 text-right font-mono font-medium text-slate-500">₹50.00</td>
                </tr>
                <tr className="divide-x divide-slate-200 bg-white">
                  <td className="py-1 px-3 text-slate-800">Performance Incentive / Bonus</td>
                  <td className="py-1 px-3 text-right font-mono font-medium">₹0.00</td>
                  <td className="py-1 px-3 text-slate-800">
                    <div>
                      <span className={`font-semibold ${payroll.lopDays > 0 ? 'text-rose-900' : 'text-slate-800'}`}>
                        Loss of Pay (LOP)
                      </span>
                      {payroll.lopDays > 0 && (
                        <span className="text-[9.5px] text-rose-600 block">
                          ({payroll.lopDays} Day{payroll.lopDays > 1 ? 's' : ''} @ ₹{formatINR(payroll.dailySalary)}/day)
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-1 px-3 text-right font-mono font-medium">
                    {payroll.lopDeduction > 0 ? (
                      <span className="text-rose-700 font-bold">
                        ₹{formatINR(payroll.lopDeduction)}
                      </span>
                    ) : (
                      <span className="text-slate-400 font-medium">₹0.00</span>
                    )}
                  </td>
                </tr>
                {/* Subtotal Part 2 */}
                <tr className="divide-x divide-slate-200 bg-slate-50/70 font-semibold border-t border-slate-200 text-slate-700">
                  <td className="py-1 px-3">Subtotal Part 2 (A2)</td>
                  <td className="py-1 px-3 text-right font-mono">₹{formatINR(conveyance + medical + 1500)}</td>
                  <td className="py-1 px-3">Subtotal Part 2 (B2)</td>
                  <td className="py-1 px-3 text-right font-mono text-rose-600">₹{formatINR(payroll.lopDeduction + 50)}</td>
                </tr>
                {/* Grand Totals */}
                <tr className="divide-x divide-slate-300 bg-slate-100 font-bold border-t-2 border-slate-300">
                  <td className="py-1.5 px-3 text-slate-900">Total Gross Earnings (A1 + A2)</td>
                  <td className="py-1.5 px-3 text-right font-mono text-indigo-900">₹{formatINR(payroll.gross + 1500)}</td>
                  <td className="py-1.5 px-3 text-slate-900">Total Deductions (B1 + B2)</td>
                  <td className="py-1.5 px-3 text-right font-mono text-rose-700">
                    ₹{formatINR(payroll.totalDeductions + 50)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3. Final Net Pay Highlight Box (Requirement 6: placed after final content, without duplicate) */}
          <div className="border border-slate-800 rounded-lg p-2.5 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <span className="text-[9.5px] uppercase font-bold text-slate-600 tracking-wider block">
                Net Salary Payable / Paid (A - B)
              </span>
              <span className="text-xl font-black font-mono text-slate-950 block mt-0.5">
                ₹{formatINR(payroll.netSalary + 1450)}
              </span>
              <p className="text-[10px] text-slate-700 font-medium italic mt-0.5">
                Amount in Words: <strong className="text-slate-900">{payroll.netSalaryInWords}</strong>
              </p>
            </div>

            <div className="text-right text-[10px] text-slate-600 shrink-0 border-t sm:border-t-0 sm:border-l sm:pl-3 border-slate-300 pt-1.5 sm:pt-0 space-y-0.5">
              <p>Mode of Payment: <strong className="text-slate-900">Direct Bank Transfer</strong></p>
              <p>Status: <strong className="text-emerald-700 font-bold">Disbursed & Reconciled</strong></p>
              <p className="font-mono text-[9.5px] text-slate-500">Ref: HDFCN26083189201</p>
            </div>
          </div>

          {/* 4. Endorsement Sign-off */}
          <div className="pt-6 border-t border-slate-200 mt-4 flex items-end justify-between text-xs">
            <div>
              <p className="font-bold text-slate-900">TASLA SOFT Payroll Management</p>
              <p className="text-[10.5px] text-slate-500">Finance & Human Resources Directorate</p>
            </div>
            <div className="text-right text-[10px] text-slate-500 font-mono">
              Official Statement • Generated via HRMS Portal
            </div>
          </div>
        </CorporatePage>
      </div>
    );
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn print-modal-container">
      <div className="relative w-full max-w-4xl max-h-[94vh] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col text-slate-900 print-modal-dialog">
        
        {/* Modal Top Bar (Hidden on Print) */}
        <div className="p-4 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-xs">
              TS
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-slate-900">Official Payslip Statement</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono font-semibold">
                {month} {year}
              </span>
              {reIssuedToast && (
                <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Payslip Updated & Re-Issued
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Optional Employee Switcher & Batch Mode Toggle if multiple employees exist */}
            {employees && employees.length > 1 && (
              <div className="flex items-center gap-1.5">
                {!isBatchMode && (
                  <select
                    value={selectedEmpId}
                    onChange={(e) => setSelectedEmpId(e.target.value)}
                    className="bg-white border border-slate-300 text-slate-800 text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 max-w-[200px] shadow-2xs font-medium"
                  >
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.id} • {emp.name}
                      </option>
                    ))}
                  </select>
                )}
                <button
                  onClick={() => setIsBatchMode(!isBatchMode)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition border cursor-pointer ${
                    isBatchMode
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-300'
                  }`}
                  title="Batch Mode: Generate and print every employee's payslip sequentially on a fresh sheet"
                >
                  {isBatchMode ? `Batch Mode (${employees.length} Emps)` : `Batch Print All (${employees.length})`}
                </button>
              </div>
            )}

            {/* HR & Admin Exclusive Edit / Modify & Re-Issue Controls */}
            {canModifyPayslip && !isBatchMode && (
              <>
                <button
                  onClick={() => setIsEditingPayslip(!isEditingPayslip)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 border cursor-pointer ${
                    isEditingPayslip
                      ? 'bg-[#071A3D] text-white border-[#071A3D]'
                      : 'bg-white text-indigo-700 border-indigo-300 hover:bg-indigo-50'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditingPayslip ? 'Close Modify Panel' : 'Edit / Modify Salary'}</span>
                </button>
                <button
                  onClick={handleSaveAndReIssuePayslip}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-[#071A3D] border border-indigo-300 font-bold text-xs transition flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Re-Issue Payslip</span>
                </button>
              </>
            )}

            <button
              onClick={() => downloadPayslipPDF(currentEmp, month, year)}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-98"
              title="Download official PDF binary directly"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
              title="Print / Save as PDF"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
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

        {/* HR & Admin Exclusive Payslip Salary / Increment / Deletion Editor Panel */}
        {canModifyPayslip && isEditingPayslip && !isBatchMode && (
          <div className="p-4 border-b border-indigo-200 bg-indigo-50/40 space-y-3 no-print">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900">
                Modify Payslip Salary, Add Increment or Delete Component — {currentEmp.id} • {currentEmp.name}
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
                    setEditBasic(prev => Math.round(Number(prev) * 1.1));
                    setEditHra(prev => Math.round(Number(prev) * 1.1));
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-300 font-bold transition cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> +10% Basic & HRA Hike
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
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
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">Conveyance (₹)</label>
                <input
                  type="number"
                  value={editConveyance}
                  onChange={(e) => setEditConveyance(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-0.5">Medical (₹)</label>
                <input
                  type="number"
                  value={editMedical}
                  onChange={(e) => setEditMedical(Number(e.target.value))}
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
                  onClick={handleSaveAndReIssuePayslip}
                  className="w-full px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save & Re-Issue Payslip</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Preview Body */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6 bg-slate-100 print:bg-white print:p-0 flex justify-center print-modal-body">
          {isBatchMode && employees && employees.length > 0 ? (
            <div className="space-y-12 print:space-y-0 w-full flex flex-col items-center">
              {employees.map((emp) => (
                <div key={emp.id} className="employee-page-group mb-12 print:mb-0 w-full flex justify-center">
                  {renderSingleEmployeePayslip(emp)}
                </div>
              ))}
            </div>
          ) : (
            renderSingleEmployeePayslip(currentEmp)
          )}
        </div>

      </div>
    </div>,
    document.body
  );
};
