import React, { useState } from 'react';
import { 
  CreditCard, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Eye
} from 'lucide-react';
import { Employee } from '../../types/hrms';
import { PayslipModal } from '../payroll/PayslipModal';
import { calculatePayroll } from '../../utils/payrollUtils';

interface EmployeePayslipsViewProps {
  employee?: Employee;
}

export const EmployeePayslipsView: React.FC<EmployeePayslipsViewProps> = ({ employee }) => {
  const [selectedPayslipMonth, setSelectedPayslipMonth] = useState<string | null>(null);

  // Fallback to Praveen Mulagalapati if not passed
  const currentEmployee: Employee = employee || {
    id: 'TS-ENG-017',
    companyId: 'TASLIO-CORP',
    name: 'Praveen Mulagalapati',
    preferredName: 'Praveen',
    email: 'mulagalapatipraveen012@gmail.com',
    phone: '+91 9876500592',
    gender: 'Male',
    dob: '1991-08-26',
    department: 'Engineering',
    designation: 'Software Engineer I',
    reportingManager: 'Madhu Saranya (Dept Manager)',
    joiningDate: '2021-07-01',
    workMode: 'On-Site',
    location: 'Hyderabad HQ (Madhapur)',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    bankDetails: {
      accountNumber: '•••• •••• 8368',
      ifsc: 'HDFC0001245',
      bankName: 'HDFC Bank - Hitec City',
      pan: 'ABCDE1016F'
    },
    salary: {
      basic: 32500,
      hra: 16250,
      specialAllowance: 16250,
      bonus: 0,
      gross: 65000,
      pf: 1800,
      esi: 0,
      professionalTax: 200,
      tds: 5200,
      totalDeductions: 7200,
      netSalary: 57800
    },
    kycStatus: 'Verified',
    kycDocuments: []
  };

  // Standardized calculation for August 2026 via unified payroll calculation engine
  const calculated = calculatePayroll(currentEmployee);
  const payroll = {
    month: 'August 2026',
    monthDays: calculated.totalCalendarDays,
    workingDays: calculated.effectiveWorkingDays,
    presentDays: calculated.paidDays,
    paidLeaves: calculated.paidLeaves || 1,
    lopDays: calculated.lopDays,
    payableDays: calculated.paidDays,
    perDaySalary: calculated.dailySalary,
    lopDeduction: calculated.lopDeduction,
    statutoryDeductions: calculated.statutoryDeductions,
    netSalary: calculated.netSalary,
    netSalaryInWords: calculated.netSalaryInWords
  };

  const monthlyPayslips = [
    {
      month: 'August 2026',
      netPaid: payroll.netSalary,
      daysSummary: '21 Present • 1 Paid Leave • 1 Day LOP',
      status: 'Paid',
      isAvailable: true
    },
    {
      month: 'July 2026',
      netPaid: currentEmployee.salary.netSalary,
      daysSummary: '22 Present • 0 LOP Deductions (Full Pay)',
      status: 'Paid',
      isAvailable: true
    },
    {
      month: 'June 2026',
      netPaid: currentEmployee.salary.netSalary,
      daysSummary: '22 Present • 0 LOP Deductions (Full Pay)',
      status: 'Paid',
      isAvailable: true
    },
    {
      month: 'September 2026',
      netPaid: null,
      daysSummary: 'Active Pay Period (In-Progress)',
      status: 'Processing',
      isAvailable: false
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-[#155EEF]" />
          <h1 className="text-2xl font-bold text-[#071A3D] tracking-tight">
            My Salary & Payslips
          </h1>
        </div>
      </div>

      {/* 4 Summary Stat Strip */}
      <div className="overflow-hidden rounded-xl bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div className="p-4 bg-white flex flex-col justify-between">
          <span className="text-xs font-semibold text-[#071A3D] block">Monthly Gross</span>
          <span className="text-2xl font-black text-[#071A3D] my-1 block">
            ₹{currentEmployee.salary.gross.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-[#071A3D] block">Full earnings before deductions</span>
        </div>

        <div className="p-4 bg-white flex flex-col justify-between">
          <span className="text-xs font-semibold text-[#071A3D] block">Loss of Pay (LOP Removed)</span>
          <span className="text-2xl font-black text-[#071A3D] my-1 block">
            -₹{payroll.lopDeduction.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-[#071A3D] block">
            {payroll.lopDays} Absent Day @ ₹{payroll.perDaySalary.toLocaleString('en-IN')}/day
          </span>
        </div>

        <div className="p-4 bg-white flex flex-col justify-between">
          <span className="text-xs font-semibold text-[#071A3D] block">Statutory Deductions</span>
          <span className="text-2xl font-black text-[#071A3D] my-1 block">
            ₹{payroll.statutoryDeductions.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-[#071A3D] block">EPF, PT & TDS Withheld</span>
        </div>

        <div className="p-4 bg-white flex flex-col justify-between">
          <span className="text-xs font-semibold text-[#071A3D] block">Net Salary Paid</span>
          <span className="text-2xl font-black text-[#155EEF] my-1 block">
            ₹{payroll.netSalary.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-[#071A3D] block font-medium">
            Disbursed to Bank Account
          </span>
        </div>
      </div>

      {/* Attendance & Pay Period Telemetry Banner */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-white text-[#155EEF] border border-slate-200">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#071A3D]">
                Attendance & Pay Calculation Summary (August 2026)
              </h2>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white text-[#071A3D] border border-slate-200 self-start sm:self-auto">
            Daily Rate: ₹{payroll.perDaySalary.toLocaleString('en-IN')}/day
          </span>
        </div>

        {/* Days Pill Breakdown Strip */}
        <div className="overflow-hidden rounded-xl bg-white border border-slate-200 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 text-center">
          <div className="p-3 bg-white">
            <span className="text-[10px] text-[#071A3D] font-semibold block uppercase">Calendar Days</span>
            <span className="text-lg font-bold text-[#071A3D] mt-0.5 block">{payroll.monthDays}</span>
            <span className="text-[10px] text-[#071A3D]">Total in Month</span>
          </div>

          <div className="p-3 bg-white">
            <span className="text-[10px] text-[#071A3D] font-semibold block uppercase">Working Days</span>
            <span className="text-lg font-bold text-[#071A3D] mt-0.5 block">{payroll.workingDays}</span>
            <span className="text-[10px] text-[#071A3D]">Company Schedule</span>
          </div>

          <div className="p-3 bg-white">
            <span className="text-[10px] text-[#071A3D] font-semibold block uppercase">Present / Worked</span>
            <span className="text-lg font-bold text-[#071A3D] mt-0.5 block">{payroll.presentDays}</span>
            <span className="text-[10px] text-[#071A3D]">Biometric Logged</span>
          </div>

          <div className="p-3 bg-white">
            <span className="text-[10px] text-[#071A3D] font-semibold block uppercase">Paid Leave (CL)</span>
            <span className="text-lg font-bold text-[#071A3D] mt-0.5 block">{payroll.paidLeaves}</span>
            <span className="text-[10px] text-[#071A3D]">Approved Leave</span>
          </div>

          <div className="p-3 bg-white">
            <span className="text-[10px] text-[#071A3D] font-semibold block uppercase">Absent / LOP</span>
            <span className="text-lg font-bold text-[#071A3D] mt-0.5 block">{payroll.lopDays} Day</span>
            <span className="text-[10px] text-[#071A3D]">Unexcused</span>
          </div>

          <div className="p-3 bg-white">
            <span className="text-[10px] text-[#071A3D] font-semibold block uppercase">Total Paid Days</span>
            <span className="text-lg font-bold text-[#155EEF] mt-0.5 block">{payroll.payableDays}</span>
            <span className="text-[10px] text-[#071A3D]">Eligible for Pay</span>
          </div>
        </div>

        {/* Calculation equation banner */}
        <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs flex flex-wrap items-center justify-between gap-3 font-medium">
          <div className="flex flex-wrap items-center gap-2 text-[#071A3D]">
            <span>Gross: <strong>₹{currentEmployee.salary.gross.toLocaleString('en-IN')}</strong></span>
            <span>−</span>
            <span>LOP ({payroll.lopDays}d): <strong>-₹{payroll.lopDeduction.toLocaleString('en-IN')}</strong></span>
            <span>−</span>
            <span>Statutory Ded: <strong>-₹{payroll.statutoryDeductions.toLocaleString('en-IN')}</strong></span>
            <span>=</span>
            <span className="text-[#155EEF] font-bold px-2 py-0.5 rounded border border-slate-200">
              Net Paid: ₹{payroll.netSalary.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="text-[11px] text-[#071A3D] italic">
            "{payroll.netSalaryInWords}"
          </span>
        </div>
      </div>

      {/* Monthly Payslips Compact Rows Table */}
      <div className="overflow-hidden rounded-xl bg-white border border-slate-200">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#071A3D] tracking-tight">
            Monthly Payslip Statements & Records
          </h2>
          <span className="text-xs text-[#071A3D] font-semibold">
            {monthlyPayslips.length} Statements
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-white text-[#071A3D] font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Pay Period</th>
                <th className="py-3 px-4">Attendance Summary</th>
                <th className="py-3 px-4">Net Disbursed</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[#071A3D]">
              {monthlyPayslips.map((item, idx) => (
                <tr
                  key={idx}
                  onClick={() => {
                    if (item.isAvailable) setSelectedPayslipMonth(item.month.split(' ')[0]);
                  }}
                  onKeyDown={(e) => {
                    if (item.isAvailable && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedPayslipMonth(item.month.split(' ')[0]);
                    }
                  }}
                  tabIndex={item.isAvailable ? 0 : undefined}
                  role={item.isAvailable ? "button" : undefined}
                  className={`hover:bg-white transition ${
                    item.isAvailable ? 'cursor-pointer group focus:outline-none focus:bg-white' : ''
                  }`}
                >
                  <td className="py-3.5 px-4 font-bold text-[#071A3D] group-hover:text-[#155EEF] transition-colors">
                    {item.month}
                  </td>

                  <td className="py-3.5 px-4 text-[#071A3D]">
                    <div className="flex items-center gap-1.5">
                      {item.status === 'Processing' ? (
                        <>
                          <Clock className="w-3.5 h-3.5 text-[#155EEF]" />
                          <span>Processing Current Period</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#155EEF]" />
                          <span>{item.daysSummary}</span>
                        </>
                      )}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-[#071A3D]">
                    {item.netPaid ? (
                      <span className="font-bold text-[#155EEF]">
                        ₹{item.netPaid.toLocaleString('en-IN')}
                      </span>
                    ) : (
                      <span className="text-[#071A3D] italic">Pending Cut-off</span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    {item.isAvailable ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPayslipMonth(item.month.split(' ')[0]);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#155EEF] hover:bg-[#155EEF] hover:text-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Payslip</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[#071A3D] text-xs font-semibold">
                        In Progress
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Printable / Downloadable Individual Payslip Modal */}
      {selectedPayslipMonth && (
        <PayslipModal
          isOpen={!!selectedPayslipMonth}
          onClose={() => setSelectedPayslipMonth(null)}
          employee={currentEmployee}
          month={selectedPayslipMonth}
          year={2026}
          currentRole="EMPLOYEE"
        />
      )}
    </div>
  );
};
