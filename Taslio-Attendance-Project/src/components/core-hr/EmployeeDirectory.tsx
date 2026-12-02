import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Download, 
  FileText, 
  Building, 
  UserCheck, 
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Code2,
  Server,
  CreditCard,
  Boxes,
  TrendingUp,
  MapPin,
  Users,
  LayoutGrid,
  List,
  CheckCircle2,
  Clock,
  LogOut,
  Radio,
  Building2,
  ShieldCheck,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { Employee, AttendanceRecord, UserRole } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';
import { DEPARTMENTS, DEPARTMENT_METADATA } from '../../data/mockData';

interface EmployeeDirectoryProps {
  employees: Employee[];
  attendanceRecords?: AttendanceRecord[];
  selectedDepartment?: string | null;
  onSelectDepartment?: (dept: string | null) => void;
  onSelectEmployee: (emp: Employee) => void;
  onOpenAddModal: () => void;
  onOpenLetterGenerator: (emp: Employee) => void;
  currentRole?: UserRole;
  onDeleteEmployee?: (empId: string) => void;
}

// Icon mapper for departments
const getDepartmentIcon = (dept: string) => {
  switch (dept) {
    case 'Engineering':
      return <Code2 className="w-5 h-5 text-[#155EEF]" />;
    case 'IT & Infrastructure':
      return <Server className="w-5 h-5 text-[#155EEF]" />;
    case 'Finance & Accounts':
      return <CreditCard className="w-5 h-5 text-[#155EEF]" />;
    case 'Operations & Logistics':
      return <Boxes className="w-5 h-5 text-[#155EEF]" />;
    case 'Sales & Marketing':
      return <TrendingUp className="w-5 h-5 text-[#155EEF]" />;
    case 'GIS & Mapping':
      return <MapPin className="w-5 h-5 text-[#155EEF]" />;
    case 'Human Resources':
      return <Users className="w-5 h-5 text-[#155EEF]" />;
    default:
      return <Building className="w-5 h-5 text-[#155EEF]" />;
  }
};

const getDepartmentGradient = (_dept: string) => {
  return 'bg-white border-slate-200 hover:border-[#155EEF]';
};

export const EmployeeDirectory: React.FC<EmployeeDirectoryProps> = ({
  employees,
  attendanceRecords = [],
  selectedDepartment,
  onSelectDepartment,
  onSelectEmployee,
  onOpenAddModal,
  onOpenLetterGenerator,
  currentRole,
  onDeleteEmployee
}) => {
  const [internalDept, setInternalDept] = useState<string | null>(selectedDepartment || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [workFilter, setWorkFilter] = useState<'All' | 'Still Working' | 'Exited' | 'Absent' | 'On Leave'>('All');
  const [tableTab, setTableTab] = useState<'workTelemetry' | 'masterRecord'>('workTelemetry');
  const [viewMode, setViewMode] = useState<'departments' | 'table'>('departments');
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);

  // Synchronize internal state when prop changes
  useEffect(() => {
    if (selectedDepartment !== undefined) {
      setInternalDept(selectedDepartment);
      if (selectedDepartment) {
        setViewMode('departments');
      }
    }
  }, [selectedDepartment]);

  const activeDept = selectedDepartment !== undefined ? selectedDepartment : internalDept;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeDept, viewMode, tableTab]);

  const handleChooseDepartment = (dept: string | null) => {
    setInternalDept(dept);
    setWorkFilter('All');
    if (onSelectDepartment) {
      onSelectDepartment(dept);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Helper to find attendance record for an employee
  const getAttendance = (empId: string): AttendanceRecord | undefined => {
    return attendanceRecords.find(a => a.employeeId === empId);
  };

  // Helper to calculate live stats for any department
  const getDeptStats = (deptName: string) => {
    const deptEmps = employees.filter(e => e.department === deptName);
    const deptRecords = deptEmps.map(e => getAttendance(e.id)).filter(Boolean) as AttendanceRecord[];

    const stillWorking = deptRecords.filter(r => r.workStatus === 'Still Working').length;
    const exited = deptRecords.filter(r => r.workStatus === 'Exited').length;
    const absent = deptRecords.filter(r => r.workStatus === 'Absent').length;
    const onLeave = deptRecords.filter(r => r.workStatus === 'On Leave').length;

    return {
      headcount: deptEmps.length,
      stillWorking,
      exited,
      absent,
      onLeave
    };
  };

  // Group employees by department
  const employeesByDept = DEPARTMENTS.reduce<Record<string, Employee[]>>((acc, dept) => {
    acc[dept] = employees.filter(e => e.department === dept);
    return acc;
  }, {});

  // Employees filtered by current department and search/status
  const currentDeptEmployees = activeDept 
    ? employees.filter(e => e.department === activeDept) 
    : employees;

  const filteredEmployees = currentDeptEmployees.filter((emp) => {
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'All' || emp.status === selectedStatus;

    const att = getAttendance(emp.id);
    const matchesWork = workFilter === 'All' || (att && att.workStatus === workFilter);

    return matchesSearch && matchesStatus && matchesWork;
  });

  const exportToCsv = () => {
    const headers = ['Employee ID', 'Name', 'Email', 'Department', 'Designation', 'Status', 'Joining Date', 'Net Salary'];
    const rows = filteredEmployees.map(e => [
      e.id,
      e.name,
      e.email,
      e.department,
      e.designation,
      e.status,
      e.joiningDate,
      `INR ${e.salary.netSalary}`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const deptPrefix = activeDept ? activeDept.replace(/[^a-zA-Z0-9]/g, '_') : 'All';
    link.setAttribute('download', `Taslio_${deptPrefix}_Employees_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-indigo-600" />
            Enterprise Workforce Directory & Master Data
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* View Toggle */}
          <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1 text-xs">
            <button
              onClick={() => {
                setViewMode('departments');
                if (activeDept) handleChooseDepartment(null);
              }}
              className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                viewMode === 'departments' && !activeDept
                  ? 'bg-white text-indigo-700 font-semibold shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Departments</span>
            </button>
            <button
              onClick={() => {
                setViewMode('table');
                handleChooseDepartment(null);
              }}
              className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                viewMode === 'table'
                  ? 'bg-white text-indigo-700 font-semibold shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>All Roster ({employees.length})</span>
            </button>
          </div>

          <button
            onClick={exportToCsv}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition flex items-center gap-2 shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={onOpenAddModal}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition flex items-center gap-2 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SCENARIO 1: SPECIFIC DEPARTMENT SELECTED (DRILLDOWN VIEW WITH BACK BUTTON) */}
      {/* ========================================================================= */}
      {activeDept ? (
        <div className="space-y-4">
          {/* Back Navigation Button & Department Banner */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <button
                onClick={() => handleChooseDepartment(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-indigo-700 hover:text-indigo-800 border border-slate-300 font-bold text-xs transition-all shadow-sm group active:scale-95"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span>← Back to All Departments</span>
              </button>

              <span className="text-xs text-slate-500 font-mono">
                Viewing: <span className="text-indigo-700 font-semibold">{activeDept} Employees</span> ({filteredEmployees.length})
              </span>
            </div>

            {/* Department Hero Card */}
            <div className="rounded-2xl p-5 bg-white border border-slate-200 relative overflow-hidden shadow-xs space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#155EEF] shrink-0">
                  {getDepartmentIcon(activeDept)}
                </div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {activeDept} Employees
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-indigo-700 font-mono text-xs font-bold shadow-xs">
                    TS-{DEPARTMENT_METADATA[activeDept]?.code || 'CORP'}-*
                  </span>
                </div>
              </div>

              {/* Below Heading: Stat Card Displayed (No Explanation Text) */}
              {(() => {
                const currentDeptStats = activeDept ? getDeptStats(activeDept) : { headcount: 0, stillWorking: 0, exited: 0, absent: 0, onLeave: 0 };
                return (
                  <div className="inline-flex flex-wrap items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                    <div className="text-center px-4 border-r border-slate-100">
                      <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider">HEADCOUNT</span>
                      <span className="text-lg font-bold text-slate-900 font-mono">{currentDeptStats.headcount}</span>
                    </div>
                    <div className="text-center px-4 border-r border-slate-100">
                      <span className="text-[10px] text-blue-600 block font-bold uppercase tracking-wider">
                        STILL WORKING
                      </span>
                      <span className="text-lg font-bold text-blue-600 font-mono">
                        {currentDeptStats.stillWorking}
                      </span>
                    </div>
                    <div className="text-center px-4 border-r border-slate-100">
                      <span className="text-[10px] text-slate-700 block font-bold uppercase tracking-wider flex items-center justify-center gap-1">
                        <LogOut className="w-2.5 h-2.5 text-slate-500" />
                        EXITED (DONE)
                      </span>
                      <span className="text-lg font-bold text-slate-800 font-mono">
                        {currentDeptStats.exited}
                      </span>
                    </div>
                    <div className="text-center px-4">
                      <span className="text-[10px] text-blue-600 block font-bold uppercase tracking-wider">
                        ABSENT / LEAVE
                      </span>
                      <span className="text-lg font-bold text-blue-600 font-mono">
                        {currentDeptStats.absent + currentDeptStats.onLeave}
                      </span>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Search & View Mode Toggle */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 min-w-[240px]">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={`Search within ${activeDept} employees by name, TS-ID, role...`}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 focus:bg-white transition"
                />
              </div>

              {/* Table Tab Toggle */}
              <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1 text-xs">
                <button
                  onClick={() => setTableTab('workTelemetry')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                    tableTab === 'workTelemetry'
                      ? 'bg-white text-indigo-700 shadow-sm font-semibold border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Live Work & Attendance</span>
                </button>
                <button
                  onClick={() => setTableTab('masterRecord')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                    tableTab === 'masterRecord'
                      ? 'bg-white text-indigo-700 shadow-sm font-semibold border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Statutory & HR Profile</span>
                </button>
              </div>
            </div>
          </div>

          {/* Employee Table for this department */}
          <div className="overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  {tableTab === 'workTelemetry' ? (
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                      <th className="py-3.5 px-4">Employee ID</th>
                      <th className="py-3.5 px-4">Employee Name</th>
                      <th className="py-3.5 px-4">Designation</th>
                      <th className="py-3.5 px-4">Live Work State</th>
                      <th className="py-3.5 px-4">Time Worked</th>
                      <th className="py-3.5 px-4">Punch In / Punch Out</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  ) : (
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                      <th className="py-3.5 px-4">Employee ID</th>
                      <th className="py-3.5 px-4">Employee Name</th>
                      <th className="py-3.5 px-4">Department & Role</th>
                      <th className="py-3.5 px-4">Reporting Manager</th>
                      <th className="py-3.5 px-4">Lifecycle Status</th>
                      <th className="py-3.5 px-4">KYC Status</th>
                      <th className="py-3.5 px-4">Net Salary</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  )}
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan={tableTab === 'workTelemetry' ? 7 : 8} className="py-12 text-center text-slate-500">
                        No employees found matching the filters in {activeDept}.
                      </td>
                    </tr>
                  ) : (
                    filteredEmployees.map((emp) => {
                      const att = getAttendance(emp.id);
                      const isStillWorking = att?.workStatus === 'Still Working';
                      const isExited = att?.workStatus === 'Exited';
                      const isAbsent = att?.workStatus === 'Absent';
                      const isOnLeave = att?.workStatus === 'On Leave';

                      let progressPct = 0;
                      if (att && att.duration && att.duration !== '0h 0m') {
                        const hours = parseFloat(att.duration.split('h')[0]) || 0;
                        progressPct = Math.min(100, Math.round((hours / 9) * 100));
                      }

                      return (
                        <tr
                          key={emp.id}
                          onClick={() => onSelectEmployee(emp)}
                          className="hover:bg-slate-50/80 transition cursor-pointer group"
                        >
                          {/* 1. Employee ID */}
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span className="font-mono text-xs font-bold text-[#155EEF] bg-indigo-50 px-2 py-1 rounded-lg border border-indigo-200">
                              {emp.id}
                            </span>
                          </td>

                          {/* 2. Employee Name */}
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={emp.avatar}
                                alt={emp.name}
                                className={`w-9 h-9 rounded-full object-cover border ring-1 transition shrink-0 ${
                                  isStillWorking 
                                    ? 'border-emerald-300 ring-emerald-200' 
                                    : isExited 
                                    ? 'border-slate-300 ring-slate-200' 
                                    : isAbsent 
                                    ? 'border-rose-300 ring-rose-200' 
                                    : 'border-purple-300 ring-purple-200'
                                }`}
                              />
                              <div>
                                <div className="font-bold text-slate-900 text-xs">
                                  {emp.name}
                                </div>
                                <span className="text-[10px] text-slate-500 block">{emp.email}</span>
                              </div>
                            </div>
                          </td>

                          {tableTab === 'workTelemetry' ? (
                            <>
                              {/* 3. Designation */}
                              <td className="py-3.5 px-4">
                                <span className="text-xs font-semibold text-slate-800 block">{emp.designation}</span>
                                <span className="text-[10px] text-slate-500 block">{emp.department}</span>
                              </td>

                              {/* Work State */}
                              <td className="py-3.5 px-4">
                                {isStillWorking ? (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    Still Working
                                  </span>
                                ) : isExited ? (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 gap-1.5">
                                    <LogOut className="w-3.5 h-3.5 text-slate-500" />
                                    Exited (Done)
                                  </span>
                                ) : isAbsent ? (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                    Absent Today
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                    On Leave
                                  </span>
                                )}
                              </td>

                              {/* Time Worked */}
                              <td className="py-3.5 px-4 font-mono">
                                <div>
                                  <span className={`font-bold text-xs ${isStillWorking ? 'text-emerald-700' : isExited ? 'text-slate-800' : 'text-slate-400'}`}>
                                    {isAbsent || isOnLeave ? '0h 00m' : att?.duration || '6h 45m'}
                                  </span>
                                  <span className="text-[10px] text-slate-400 block">
                                    {isStillWorking ? 'Active Elapsed' : isExited ? 'Shift Completed' : 'No Punch Recorded'}
                                  </span>
                                  {(isStillWorking || isExited) && (
                                    <div className="w-24 bg-slate-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
                                      <div 
                                        className={`h-full rounded-full ${isStillWorking ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}
                                        style={{ width: `${progressPct}%` }}
                                      />
                                    </div>
                                  )}
                                </div>
                              </td>

                              {/* Punch In / Out */}
                              <td className="py-3.5 px-4 font-mono text-xs">
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-400 text-[10px]">In:</span>
                                    <span className={`font-semibold ${isAbsent || isOnLeave ? 'text-slate-400' : 'text-slate-800'}`}>
                                      {att?.checkIn || '--'}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-400 text-[10px]">Out:</span>
                                    {isStillWorking ? (
                                      <span className="text-emerald-700 font-semibold text-[11px]">
                                        Still Working
                                      </span>
                                    ) : isExited ? (
                                      <span className="text-slate-700 font-semibold">{att?.checkOut}</span>
                                    ) : (
                                      <span className="text-slate-400">--</span>
                                    )}
                                  </div>
                                </div>
                              </td>
                            </>
                          ) : (
                            <>
                              {/* 3. Department & Role */}
                              <td className="py-3.5 px-4">
                                <div className="font-medium text-slate-900">{emp.designation}</div>
                                <div className="text-[11px] text-slate-500 flex items-center gap-1">
                                  <Building className="w-3 h-3 text-slate-400" />
                                  {emp.department}
                                </div>
                              </td>

                              {/* Reporting Manager */}
                              <td className="py-3.5 px-4">
                                <span className="text-slate-800 font-medium">{emp.reportingManager}</span>
                                <span className="block text-[10px] text-slate-400">{emp.location}</span>
                              </td>

                              {/* Status */}
                              <td className="py-3.5 px-4">
                                <StatusBadge status={emp.status} />
                              </td>

                              {/* KYC */}
                              <td className="py-3.5 px-4">
                                <StatusBadge status={emp.kycStatus} />
                              </td>

                              {/* Salary */}
                              <td className="py-3.5 px-4 font-mono font-bold text-emerald-700">
                                ₹{emp.salary.netSalary.toLocaleString('en-IN')}/mo
                              </td>
                            </>
                          )}

                          {/* Actions */}
                          <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => onOpenLetterGenerator(emp)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition"
                                title="Generate Letter"
                              >
                                <FileText className="w-4 h-4 text-indigo-600" />
                              </button>
                              <button
                                onClick={() => onSelectEmployee(emp)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition"
                                title="View Full Profile"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                              {(currentRole === 'SUPER_ADMIN' || currentRole === 'HR_ADMIN') && onDeleteEmployee && (
                                <button
                                  onClick={() => setEmployeeToDelete(emp)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                                  title="Delete / Remove Employee"
                                >
                                  <Trash2 className="w-4 h-4 text-rose-500" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : viewMode === 'departments' ? (
        /* ========================================================================= */
        /* SCENARIO 2: ALL DEPARTMENTS COMPACT ROWS TABLE                            */
        /* ========================================================================= */
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#071A3D] tracking-tight flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#155EEF]" />
                Departments Overview
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#071A3D] bg-white px-2.5 py-1 rounded-lg border border-slate-200 self-start sm:self-auto">
              7 Active Departments
            </span>
          </div>

          <div className="overflow-hidden rounded-xl bg-white border border-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 bg-white text-[#071A3D] font-bold uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4">Department</th>
                    <th className="py-3 px-4">Department Head</th>
                    <th className="py-3 px-4">Total Employees</th>
                    <th className="py-3 px-4">Working</th>
                    <th className="py-3 px-4">Exited</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[#071A3D]">
                  {DEPARTMENTS.map((dept) => {
                    const deptEmployees = employeesByDept[dept] || [];
                    const meta = DEPARTMENT_METADATA[dept];
                    const stats = getDeptStats(dept);

                    return (
                      <tr
                        key={dept}
                        onClick={() => handleChooseDepartment(dept)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleChooseDepartment(dept);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        className="hover:bg-white transition cursor-pointer group focus:outline-none focus:bg-white"
                      >
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <div className="p-1.5 rounded-lg border border-slate-200 bg-white text-[#155EEF] shrink-0">
                              {getDepartmentIcon(dept)}
                            </div>
                            <div>
                              <span className="font-bold text-[#071A3D] group-hover:text-[#155EEF] transition-colors block">
                                {dept}
                              </span>
                              <span className="text-[10px] text-[#071A3D] font-mono">
                                TS-{meta?.code || 'CORP'}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#071A3D]">
                          {meta?.head.split('(')[0].trim() || 'Department Head'}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#071A3D]">
                          {deptEmployees.length} {deptEmployees.length === 1 ? 'Employee' : 'Employees'}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#071A3D]">
                          {stats.stillWorking} Working
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#071A3D]">
                          {stats.exited} Exited
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleChooseDepartment(dept);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#155EEF] hover:bg-[#155EEF] hover:text-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] transition cursor-pointer"
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* SCENARIO 3: ALL EMPLOYEES FLAT TABLE VIEW                                 */
        /* ========================================================================= */
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 flex flex-wrap items-center justify-between gap-4 shadow-sm">
            <div className="relative flex-1 min-w-[240px]">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search across all departments by name, TS-ID, designation..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 focus:bg-white transition"
              />
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-white border border-slate-300 text-slate-800 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-sm"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Probation">Probation</option>
                <option value="Notice Period">Notice Period</option>
              </select>
            </div>
          </div>

          {/* Directory Table */}
          <div className="overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="py-3.5 px-4">Employee ID</th>
                    <th className="py-3.5 px-4">Employee Name</th>
                    <th className="py-3.5 px-4">Department & Role</th>
                    <th className="py-3.5 px-4">Reporting Manager</th>
                    <th className="py-3.5 px-4">Lifecycle Status</th>
                    <th className="py-3.5 px-4">KYC Status</th>
                    <th className="py-3.5 px-4">Net Salary</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-500">
                        No employees match your search query.
                      </td>
                    </tr>
                  ) : (
                    filteredEmployees.map((emp) => (
                      <tr
                        key={emp.id}
                        onClick={() => onSelectEmployee(emp)}
                        className="hover:bg-slate-50/80 transition cursor-pointer group"
                      >
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="font-mono text-xs font-bold text-[#155EEF] bg-indigo-50 px-2 py-1 rounded-lg border border-indigo-200">
                            {emp.id}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={emp.avatar}
                              alt={emp.name}
                              className="w-9 h-9 rounded-full object-cover border border-slate-200 ring-1 ring-indigo-200 group-hover:ring-indigo-400 transition shrink-0"
                            />
                            <div>
                              <div className="font-bold text-slate-900 text-xs">
                                {emp.name}
                              </div>
                              <span className="text-[11px] text-slate-500 block">{emp.email}</span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-medium text-slate-900">{emp.designation}</div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1">
                            <Building className="w-3 h-3 text-slate-400" />
                            {emp.department}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="text-slate-800 font-medium">{emp.reportingManager}</span>
                          <span className="block text-[10px] text-slate-400">{emp.location}</span>
                        </td>

                        <td className="py-3.5 px-4">
                          <StatusBadge status={emp.status} />
                        </td>

                        <td className="py-3.5 px-4">
                          <StatusBadge status={emp.kycStatus} />
                        </td>

                        <td className="py-3.5 px-4 font-mono font-bold text-emerald-700">
                          ₹{emp.salary.netSalary.toLocaleString('en-IN')}/mo
                        </td>

                        <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => onOpenLetterGenerator(emp)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition"
                              title="Generate Letter"
                            >
                              <FileText className="w-4 h-4 text-indigo-600" />
                            </button>
                            <button
                              onClick={() => onSelectEmployee(emp)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition"
                              title="View Full Profile"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                            {(currentRole === 'SUPER_ADMIN' || currentRole === 'HR_ADMIN') && onDeleteEmployee && (
                              <button
                                onClick={() => setEmployeeToDelete(emp)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                                title="Delete / Remove Employee"
                              >
                                <Trash2 className="w-4 h-4 text-rose-500" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal (Strictly HR & Admin only) */}
      {employeeToDelete && (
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
                <div>• ID: <strong className="text-indigo-700">{employeeToDelete.id}</strong></div>
                <div>• Name: <strong className="text-slate-900">{employeeToDelete.name}</strong></div>
                <div>• Department: <strong className="text-slate-700">{employeeToDelete.department}</strong></div>
                <div>• Designation: <strong className="text-slate-700">{employeeToDelete.designation}</strong></div>
              </div>
              <p className="text-[11px] text-rose-700 leading-relaxed">
                ⚠️ This will permanently remove the employee from all rosters, attendance telemetry, and salary registers. This operation is recorded in the corporate audit ledger.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => setEmployeeToDelete(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onDeleteEmployee) {
                    onDeleteEmployee(employeeToDelete.id);
                  }
                  setEmployeeToDelete(null);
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

    </div>
  );
};
