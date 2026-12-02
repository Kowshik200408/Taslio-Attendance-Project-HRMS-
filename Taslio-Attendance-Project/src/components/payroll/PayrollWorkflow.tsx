import React, { useState } from 'react';
import { 
  CreditCard, 
  FileText, 
  Download, 
  Sparkles, 
  ShieldCheck,
  Building,
  Search, 
  Filter, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  Printer 
} from 'lucide-react';
import { Employee, UserRole } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';
import { PayslipModal } from './PayslipModal';
import { calculatePayroll, AttendanceCategory, downloadBankDisbursementCSV } from '../../utils/payrollUtils';
import { SummaryStrip } from '../common/SummaryStrip';

interface PayrollWorkflowProps {
  employees: Employee[];
  currentRole?: UserRole;
  onUpdateEmployee?: (empId: string, updates: Partial<Employee>) => void;
}

export const PayrollWorkflow: React.FC<PayrollWorkflowProps> = ({ employees, currentRole = 'HR_ADMIN', onUpdateEmployee }) => {
  const [selectedPayslipEmp, setSelectedPayslipEmp] = useState<Employee | null>(null);
  const [isBatchPayslipOpen, setIsBatchPayslipOpen] = useState<boolean>(false);
  const [attendanceFilter, setAttendanceFilter] = useState<'all' | 'lop' | 'paid_leave' | 'full'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const canModifyPayslip = currentRole === 'SUPER_ADMIN' || currentRole === 'HR_ADMIN' || currentRole === 'HR_EXECUTIVE';

  // Calculations across employees including attendance and LOP
  const payrollRecords = employees.map((emp) => {
    const calc = calculatePayroll(emp);
    return { emp, calc };
  });

  const totalGross = payrollRecords.reduce((acc, r) => acc + r.calc.gross, 0);
  const totalLop = payrollRecords.reduce((acc, r) => acc + r.calc.lopDeduction, 0);
  const totalStatutory = payrollRecords.reduce((acc, r) => acc + r.calc.statutoryDeductions, 0);
  const totalNet = payrollRecords.reduce((acc, r) => acc + r.calc.netSalary, 0);

  const lopRecords = payrollRecords.filter(r => r.calc.attendanceCategory === 'lop_deduction');
  const paidLeaveRecords = payrollRecords.filter(r => r.calc.paidLeaves > 0);
  const fullRecords = payrollRecords.filter(r => r.calc.attendanceCategory === 'full_attendance');

  const filteredRecords = payrollRecords.filter(({ emp, calc }) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          emp.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          emp.department.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (attendanceFilter === 'lop') return calc.attendanceCategory === 'lop_deduction';
    if (attendanceFilter === 'paid_leave') return calc.paidLeaves > 0;
    if (attendanceFilter === 'full') return calc.attendanceCategory === 'full_attendance';
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header with Clean Status Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-[#071A3D] flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-[#155EEF]" />
              Payroll & Statutory Compensation Engine
            </h1>
          </div>
          {/* <p className="text-xs text-[#071A3D] mt-1">
            Monthly employee salary calculations, attendance-based LOP deductions, and statutory compliance register.
          </p> */}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setSelectedPayslipEmp(employees[0] || null);
              setIsBatchPayslipOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-[#155EEF] hover:bg-[#071A3D] text-white text-xs font-semibold transition flex items-center gap-2 cursor-pointer"
            title="Batch generate and print payslips for all employees on fresh sheets"
          >
            <Printer className="w-4 h-4" />
            <span>Batch Print All Payslips ({employees.length})</span>
          </button>
          <button
            onClick={() => downloadBankDisbursementCSV(employees)}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-[#071A3D] border border-slate-200 hover:border-[#155EEF] text-xs font-semibold transition flex items-center gap-2 cursor-pointer shadow-xs active:scale-98"
            title="Download authentic NEFT / RTGS Bank Advice CSV file"
          >
            <Download className="w-4 h-4 text-[#155EEF]" />
            <span>Bank Salary Advice (CSV)</span>
          </button>
        </div>
      </div>

      {/* Payout Metric Highlights */}
      <SummaryStrip cols={4}>
        <div className="p-4 flex flex-col justify-between">
          <span className="text-xs font-semibold text-[#071A3D]">Total Gross Wages</span>
          <span className="text-2xl font-black text-[#071A3D] font-mono mt-2 block">
            ₹{totalGross.toLocaleString('en-IN')}
          </span>
          {/* <span className="text-[11px] text-[#071A3D] mt-1 block">Full workforce salary budget</span> */}
        </div>

        <div className="p-4 flex flex-col justify-between">
          <span className="text-xs font-semibold text-[#071A3D]">LOP Deductions (Absent)</span>
          <span className="text-2xl font-black text-[#071A3D] font-mono mt-2 block">
            -₹{totalLop.toLocaleString('en-IN')}
          </span>
          {/* <span className="text-[11px] text-[#071A3D] mt-1 block">Deducted for unapproved leaves</span> */}
        </div>

        <div className="p-4 flex flex-col justify-between">
          <span className="text-xs font-semibold text-[#071A3D]">Statutory Deductions</span>
          <span className="text-2xl font-black text-[#071A3D] font-mono mt-2 block">
            ₹{totalStatutory.toLocaleString('en-IN')}
          </span>
          {/* <span className="text-[11px] text-[#071A3D] mt-1 block">PF, PT, TDS Withheld</span> */}
        </div>

        <div className="p-4 flex flex-col justify-between">
          <span className="text-xs font-semibold text-[#071A3D]">Net Bank Disbursal</span>
          <span className="text-2xl font-black text-[#071A3D] font-mono mt-2 block">
            ₹{totalNet.toLocaleString('en-IN')}
          </span>
          {/* <span className="text-[11px] text-[#071A3D] mt-1 block">Disbursed to {employees.length} employees</span> */}
        </div>
      </SummaryStrip>

      {/* Salary Register Table */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              Employee Salary Register ({employees.length} Records) — Attendance & Leave Audit
            </h2>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#155EEF]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, ID..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] placeholder-[#071A3D] focus:outline-none focus:border-[#155EEF]"
            />
          </div>
        </div>

        {/* 4 Interactive Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            onClick={() => setAttendanceFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              attendanceFilter === 'all'
                ? 'bg-[#155EEF] text-white'
                : 'bg-white border border-slate-200 text-[#071A3D] hover:border-[#155EEF]'
            }`}
          >
            <span>All Employees</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] border border-slate-200 ${
              attendanceFilter === 'all' ? 'bg-white text-[#155EEF]' : 'bg-white text-[#071A3D]'
            }`}>
              {payrollRecords.length}
            </span>
          </button>

          <button
            onClick={() => setAttendanceFilter('lop')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
              attendanceFilter === 'lop'
                ? 'bg-[#155EEF] text-white'
                : 'bg-white border border-slate-200 text-[#071A3D] hover:border-[#155EEF]'
            }`}
          >
            <span>With LOP Deductions ({lopRecords.length})</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] border border-slate-200 ${
              attendanceFilter === 'lop' ? 'bg-white text-[#155EEF]' : 'bg-white text-[#071A3D]'
            }`}>
              Min 1 Day LOP
            </span>
          </button>

          <button
            onClick={() => setAttendanceFilter('paid_leave')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              attendanceFilter === 'paid_leave'
                ? 'bg-[#155EEF] text-white'
                : 'bg-white border border-slate-200 text-[#071A3D] hover:border-[#155EEF]'
            }`}
          >
            <span>Availed Paid Leaves</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] border border-slate-200 ${
              attendanceFilter === 'paid_leave' ? 'bg-white text-[#155EEF]' : 'bg-white text-[#071A3D]'
            }`}>
              {paidLeaveRecords.length}
            </span>
          </button>

          <button
            onClick={() => setAttendanceFilter('full')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              attendanceFilter === 'full'
                ? 'bg-[#155EEF] text-white'
                : 'bg-white border border-slate-200 text-[#071A3D] hover:border-[#155EEF]'
            }`}
          >
            <span>100% Full Attendance (0 Leaves)</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] border border-slate-200 ${
              attendanceFilter === 'full' ? 'bg-white text-[#155EEF]' : 'bg-white text-[#071A3D]'
            }`}>
              {fullRecords.length}
            </span>
          </button>
        </div>

        {/* Salary Register Table */}
        <div className="overflow-hidden rounded-xl bg-white border border-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-white text-[#071A3D] font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4">Employee ID</th>
                  <th className="py-3.5 px-4">Employee Name</th>
                  <th className="py-3.5 px-4">Department</th>
                  <th className="py-3.5 px-4">Gross Salary</th>
                  <th className="py-3.5 px-4">Salary Removed (LOP)</th>
                  <th className="py-3.5 px-4">Statutory Ded.</th>
                  <th className="py-3.5 px-4">Net Salary Paid</th>
                  <th className="py-3.5 px-4 text-right">Official Payslip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#071A3D]">
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-[#071A3D]">
                      No employee records found matching your filter.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map(({ emp, calc }) => (
                    <tr 
                      key={emp.id} 
                      onClick={() => setSelectedPayslipEmp(emp)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedPayslipEmp(emp);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      className="hover:bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF] transition cursor-pointer"
                    >
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="font-mono text-xs font-bold text-[#155EEF] bg-white px-2 py-1 rounded-lg border border-slate-200">
                          {emp.id}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={emp.avatar} alt={emp.name} className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0" />
                          <div>
                            <span className="font-bold text-[#071A3D] block">{emp.name}</span>
                            <span className="text-[10px] text-[#071A3D] block">{emp.designation}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium text-[#071A3D]">
                        {emp.department}
                      </td>
                      <td className="py-3 px-4 font-mono font-medium text-[#071A3D]">
                        ₹{emp.salary.gross.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-4 font-mono">
                        {calc.lopDeduction > 0 ? (
                          <div>
                            <span className="text-[#071A3D] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 block w-max">
                              -₹{calc.lopDeduction.toLocaleString('en-IN')}
                            </span>
                            <span className="text-[10px] text-[#071A3D] block mt-0.5">
                              {calc.lopDays}d @ ₹{calc.perDaySalary}/d
                            </span>
                          </div>
                        ) : calc.paidLeaves > 0 ? (
                          <span className="text-[#071A3D] bg-white px-2 py-0.5 rounded text-[11px] font-semibold border border-slate-200">
                            ₹0 (Paid Leave)
                          </span>
                        ) : (
                          <span className="text-[#071A3D] bg-white px-2 py-0.5 rounded text-[11px] font-semibold border border-slate-200">
                            ₹0 (Full Present)
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-[#071A3D]">
                        ₹{calc.statutoryDeductions.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-[#155EEF]">
                        ₹{calc.netSalary.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPayslipEmp(emp);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-white hover:bg-white border border-slate-200 hover:border-[#155EEF] text-[#155EEF] hover:text-[#071A3D] text-xs font-semibold transition flex items-center gap-1.5 ml-auto cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>{canModifyPayslip ? 'View / Modify Payslip' : 'View Payslip'}</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payslip Modal */}
      {selectedPayslipEmp && (
        <PayslipModal
          isOpen={true}
          onClose={() => {
            setSelectedPayslipEmp(null);
            setIsBatchPayslipOpen(false);
          }}
          employee={employees.find(e => e.id === selectedPayslipEmp.id) || selectedPayslipEmp}
          employees={employees}
          initialBatchMode={isBatchPayslipOpen}
          currentRole={currentRole}
          onUpdateEmployee={onUpdateEmployee}
        />
      )}
    </div>
  );
};
