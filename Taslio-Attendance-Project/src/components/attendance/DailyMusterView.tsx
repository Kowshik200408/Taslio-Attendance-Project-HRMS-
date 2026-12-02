import React, { useState } from 'react';
import { 
  Calendar, 
  Download, 
  Building2, 
  Code2, 
  Server, 
  CreditCard, 
  Boxes, 
  TrendingUp, 
  MapPin, 
  Users,
  CheckCircle2,
  Clock,
  Home,
  ArrowUpRight,
  UserX,
  AlertCircle,
  FileSpreadsheet,
  Printer
} from 'lucide-react';
import { Employee, AttendanceRecord } from '../../types/hrms';
import { DEPARTMENTS } from '../../data/mockData';

interface DailyMusterViewProps {
  employees: Employee[];
  attendanceRecords: AttendanceRecord[];
  onSelectDepartment?: (dept: string) => void;
}

export const DailyMusterView: React.FC<DailyMusterViewProps> = ({
  employees,
  attendanceRecords,
  onSelectDepartment
}) => {
  const [selectedDate, setSelectedDate] = useState('2026-09-22');
  const [fromDate, setFromDate] = useState('2026-09-01');
  const [toDate, setToDate] = useState('2026-09-30');
  const [activeDateFilter, setActiveDateFilter] = useState<{ from: string; to: string } | null>(null);
  const [reportNotice, setReportNotice] = useState<string | null>(null);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleGenerateReport = () => {
    setActiveDateFilter({ from: fromDate, to: toDate });
    setReportNotice(`Attendance report generated for period ${fromDate} to ${toDate}. Filtered ledger synchronized.`);
    setTimeout(() => setReportNotice(null), 4000);
  };

  const handleClearFilter = () => {
    setActiveDateFilter(null);
    setReportNotice('Reset muster ledger to today view.');
    setTimeout(() => setReportNotice(null), 3000);
  };

  // Filter attendance records by active date range or selected date
  const filteredAttendance = React.useMemo(() => {
    if (activeDateFilter) {
      return attendanceRecords.filter(a => !a.date || (a.date >= activeDateFilter.from && a.date <= activeDateFilter.to));
    }
    const matchingDate = attendanceRecords.filter(a => a.date === selectedDate);
    return matchingDate.length > 0 ? matchingDate : attendanceRecords;
  }, [attendanceRecords, activeDateFilter, selectedDate]);

  const getDeptIcon = (dept: string) => {
    switch (dept) {
      case 'Engineering':
        return <Code2 className="w-4 h-4 text-indigo-400" />;
      case 'IT & Infrastructure':
        return <Server className="w-4 h-4 text-blue-400" />;
      case 'Finance & Accounts':
        return <CreditCard className="w-4 h-4 text-emerald-400" />;
      case 'Operations & Logistics':
        return <Boxes className="w-4 h-4 text-amber-400" />;
      case 'Sales & Marketing':
        return <TrendingUp className="w-4 h-4 text-pink-400" />;
      case 'GIS & Mapping':
        return <MapPin className="w-4 h-4 text-cyan-400" />;
      case 'Human Resources':
        return <Users className="w-4 h-4 text-purple-400" />;
      default:
        return <Building2 className="w-4 h-4 text-brand-400" />;
    }
  };

  // Calculate department muster data using filteredAttendance
  const musterRows = DEPARTMENTS.map(dept => {
    const deptEmployees = employees.filter(e => e.department === dept);
    const deptAttendance = filteredAttendance.filter(a => a.department === dept);
    
    const present = deptAttendance.filter(a => a.status === 'Present' || a.status === 'Late').length;
    const wfh = deptAttendance.filter(a => a.status === 'WFH').length;
    const singleDayAbsent = deptAttendance.filter(a => a.status === 'Absent').length;
    const longLeave = deptAttendance.filter(a => a.status === 'Long Leave' || a.status === 'Leave').length;

    return {
      department: dept,
      headcount: deptEmployees.length,
      present,
      singleDayAbsent,
      longLeave,
      wfh
    };
  });

  // Totals
  const totalHeadcount = employees.length;
  const totalPresent = musterRows.reduce((acc, r) => acc + r.present, 0);
  const totalSingleDayAbsent = musterRows.reduce((acc, r) => acc + r.singleDayAbsent, 0);
  const totalLongLeave = musterRows.reduce((acc, r) => acc + r.longLeave, 0);
  const totalWfh = musterRows.reduce((acc, r) => acc + r.wfh, 0);

  // List of employees currently absent or on long leave
  const absentAndLeaveRecords = filteredAttendance.filter(
    r => r.status === 'Absent' || r.status === 'Long Leave' || r.status === 'Leave'
  );

  const exportMusterCsv = () => {
    const headers = ['Department', 'Headcount', 'Present In-Office', 'Single-Day Absent', 'Long Leave', 'WFH / Remote'];
    const rows = musterRows.map(r => [r.department, r.headcount, r.present, r.singleDayAbsent, r.longLeave, r.wfh]);
    rows.push(['TOTAL', totalHeadcount, totalPresent, totalSingleDayAbsent, totalLongLeave, totalWfh]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Taslio_Daily_Muster_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Header matching Reference Image 4 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-600" />
            Workforce Muster Roll & Attendance Ledger
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 shadow-sm flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span>22 September 2026 (Today)</span>
          </div>

          <button
            onClick={exportMusterCsv}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Muster</span>
          </button>
        </div>
      </div>

      {/* Date Range Report & Export Bar (Matching WorkTrack Screen 8) */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span>Attendance Report Period:</span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-slate-800 text-xs font-mono focus:outline-none focus:border-indigo-500 shadow-2xs"
            />
            <span className="text-slate-400">to</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-slate-800 text-xs font-mono focus:outline-none focus:border-indigo-500 shadow-2xs"
            />
          </div>

          <button
            onClick={handleGenerateReport}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition cursor-pointer shadow-2xs"
          >
            Generate Report
          </button>
          {activeDateFilter && (
            <button
              onClick={handleClearFilter}
              className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer"
            >
              Reset to Today
            </button>
          )}
        </div>

        {/* Export Buttons: Excel/CSV and PDF Print */}
        <div className="flex items-center gap-2">
          <button
            onClick={exportMusterCsv}
            className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
            title="Download formatted CSV spreadsheet for Excel"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export to Excel (CSV)</span>
          </button>

          <button
            onClick={handlePrintPdf}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
            title="Print or save PDF report"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {reportNotice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 shadow-2xs animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{reportNotice}</span>
        </div>
      )}

      {/* 4 Top Aggregate Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <span className="text-xs text-slate-500 font-medium block">Total Headcount</span>
          <span className="text-2xl font-black text-slate-900 font-mono mt-1 block">{totalHeadcount}</span>
          <span className="text-[10px] text-slate-400 block mt-0.5">Across 7 Departments</span>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <span className="text-xs text-slate-500 font-medium block">Present Today</span>
          <span className="text-2xl font-black text-emerald-700 font-mono mt-1 block">{totalPresent + totalWfh}</span>
          <span className="text-[10px] text-emerald-600 block mt-0.5">{totalPresent} In-Office + {totalWfh} WFH</span>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <span className="text-xs text-slate-500 font-medium block">Single-Day Absent</span>
          <span className="text-2xl font-black text-rose-600 font-mono mt-1 block">{totalSingleDayAbsent}</span>
          <span className="text-[10px] text-rose-500 block mt-0.5">Absent on 22 Sep 2026</span>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
          <span className="text-xs text-slate-500 font-medium block">On Long Leave</span>
          <span className="text-2xl font-black text-purple-700 font-mono mt-1 block">{totalLongLeave}</span>
          <span className="text-[10px] text-purple-600 block mt-0.5">Multi-day Approved Leaves</span>
        </div>
      </div>

      {/* Muster Table matching Reference Image 4 */}
      <div className="overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-4 px-5">Department</th>
                <th className="py-4 px-5 text-center">Headcount</th>
                <th className="py-4 px-5 text-center">Present In-Office</th>
                <th className="py-4 px-5 text-center">Single-Day Absent</th>
                <th className="py-4 px-5 text-center">On Long Leave</th>
                <th className="py-4 px-5 text-center">Week Off / WFH</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {musterRows.map((row) => (
                <tr 
                  key={row.department}
                  onClick={() => onSelectDepartment && onSelectDepartment(row.department)}
                  className="hover:bg-slate-50/80 transition cursor-pointer group"
                >
                  {/* Department with Icon */}
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-slate-100 border border-slate-200 group-hover:border-indigo-300 transition">
                        {getDeptIcon(row.department)}
                      </div>
                      <span className="font-bold text-slate-900 text-xs group-hover:text-indigo-600 transition">
                        {row.department}
                      </span>
                    </div>
                  </td>

                  {/* Headcount */}
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-slate-900">
                    {row.headcount}
                  </td>

                  {/* Present */}
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-emerald-700">
                    {row.present}
                  </td>

                  {/* Single-Day Absent */}
                  <td className="py-3.5 px-5 text-center font-mono font-bold">
                    {row.singleDayAbsent > 0 ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
                        {row.singleDayAbsent} (1 Day)
                      </span>
                    ) : (
                      <span className="text-slate-400">0</span>
                    )}
                  </td>

                  {/* On Long Leave */}
                  <td className="py-3.5 px-5 text-center font-mono font-bold">
                    {row.longLeave > 0 ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] bg-purple-50 text-purple-700 border border-purple-200 font-semibold">
                        {row.longLeave} (From/To)
                      </span>
                    ) : (
                      <span className="text-slate-400">0</span>
                    )}
                  </td>

                  {/* Week Off / WFH */}
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-cyan-700">
                    {row.wfh > 0 ? `${row.wfh} WFH` : '0'}
                  </td>
                </tr>
              ))}

              {/* Total Row */}
              <tr className="bg-slate-100/90 font-bold text-slate-900 border-t-2 border-slate-200">
                <td className="py-4 px-5 uppercase tracking-wider text-[11px] text-slate-800">
                  Total Summary
                </td>
                <td className="py-4 px-5 text-center font-mono text-sm text-slate-900">
                  {totalHeadcount}
                </td>
                <td className="py-4 px-5 text-center font-mono text-sm text-emerald-700">
                  {totalPresent}
                </td>
                <td className="py-4 px-5 text-center font-mono text-sm text-rose-600">
                  {totalSingleDayAbsent}
                </td>
                <td className="py-4 px-5 text-center font-mono text-sm text-purple-700">
                  {totalLongLeave}
                </td>
                <td className="py-4 px-5 text-center font-mono text-sm text-cyan-700">
                  {totalWfh}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Absence & Leave Breakdown Card */}
      {absentAndLeaveRecords.length > 0 && (
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Absence & Long Leave Audit Breakdown (Today)
              </h2>
            </div>
            <span className="text-[11px] text-slate-500">
              {absentAndLeaveRecords.length} employee(s) out of office
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {absentAndLeaveRecords.map((r) => {
              const isAbsent = r.status === 'Absent';
              return (
                <div 
                  key={r.id} 
                  className={`p-4 rounded-xl border flex items-start justify-between gap-3 ${
                    isAbsent 
                      ? 'bg-rose-50/50 border-rose-200 text-rose-950' 
                      : 'bg-purple-50/50 border-purple-200 text-purple-950'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={r.avatar}
                      alt={r.employeeName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white border border-indigo-200 text-[#155EEF] font-bold">
                          {r.employeeId}
                        </span>
                        <span className="font-bold text-slate-900 text-xs">{r.employeeName}</span>
                        <span className="text-[11px] text-slate-500">• {r.department}</span>
                      </div>

                      {isAbsent ? (
                        <div className="mt-2 space-y-1">
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                            Absent on 22 Sep 2026 (Single Day)
                          </span>
                          <p className="text-[11px] text-slate-600">
                            <strong className="text-slate-800">Reason:</strong> {r.leaveReason || 'Personal family emergency'}
                          </p>
                        </div>
                      ) : (
                        <div className="mt-2 space-y-1">
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                            Long Leave: From {r.leaveFrom} to {r.leaveTo} ({r.leaveDurationDays} Days)
                          </span>
                          <p className="text-[11px] text-slate-600">
                            <strong className="text-slate-800">Medical Reason:</strong> {r.leaveReason}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
