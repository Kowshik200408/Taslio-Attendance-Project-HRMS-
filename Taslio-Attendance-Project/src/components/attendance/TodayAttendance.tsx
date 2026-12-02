import React, { useState } from 'react';
import { 
  Clock, 
  UserCheck, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  Smartphone, 
  Wifi, 
  Search, 
  ShieldCheck,
  Building2,
  Calendar,
  AlertTriangle,
  FileText,
  UserX,
  HelpCircle
} from 'lucide-react';
import { AttendanceRecord } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';

interface TodayAttendanceProps {
  attendanceRecords: AttendanceRecord[];
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
}

export const TodayAttendance: React.FC<TodayAttendanceProps> = ({ 
  attendanceRecords,
  activeFilter = 'All',
  onFilterChange
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState(activeFilter);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDateStr, setCurrentDateStr] = useState<string>('');

  // Live clock running strictly according to Indian Standard Time (IST)
  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const time = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      const date = now.toLocaleDateString('en-IN', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
      setCurrentTime(time);
      setCurrentDateStr(date);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync if prop changes
  React.useEffect(() => {
    setStatusFilter(activeFilter);
  }, [activeFilter]);

  const handleFilterChange = (val: string) => {
    setStatusFilter(val);
    if (onFilterChange) onFilterChange(val);
  };

  // Metrics
  const totalHeadcount = attendanceRecords.length;
  const presentCount = attendanceRecords.filter(r => r.status === 'Present').length;
  const lateCount = attendanceRecords.filter(r => r.status === 'Late').length;
  const wfhCount = attendanceRecords.filter(r => r.status === 'WFH').length;
  const singleDayAbsentCount = attendanceRecords.filter(r => r.status === 'Absent').length;
  const longLeaveCount = attendanceRecords.filter(r => r.status === 'Long Leave' || r.status === 'Leave').length;

  const filtered = attendanceRecords.filter((rec) => {
    const matchesSearch = 
      rec.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (rec.leaveReason && rec.leaveReason.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (rec.leaveType && rec.leaveType.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = 
      statusFilter === 'All' ? true :
      statusFilter === 'Present' ? rec.status === 'Present' :
      statusFilter === 'Late' ? rec.status === 'Late' :
      statusFilter === 'WFH' ? rec.status === 'WFH' :
      statusFilter === 'Absent' ? rec.status === 'Absent' :
      statusFilter === 'Long Leave' ? (rec.status === 'Long Leave' || rec.status === 'Leave') :
      rec.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const exportDailySheet = () => {
    const headers = ['Employee ID', 'Name', 'Department', 'Date', 'Status', 'Check-In', 'Duration', 'Location/Leave', 'Leave From', 'Leave To', 'Reason'];
    const rows = filtered.map(r => [
      r.employeeId,
      r.employeeName,
      r.department,
      r.date,
      r.status,
      r.checkIn,
      r.duration || 'N/A',
      r.officeName,
      r.leaveFrom || 'N/A',
      r.leaveTo || 'N/A',
      r.leaveReason || 'N/A'
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Taslio_Attendance_Feed_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Clock className="w-6 h-6 text-indigo-600" />
            Real-Time Attendance & Workforce Telemetry
          </h1>
        </div>

        <button
          onClick={exportDailySheet}
          className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs font-semibold transition flex items-center gap-2 self-start sm:self-auto shadow-xs cursor-pointer"
        >
          <Download className="w-4 h-4 text-slate-500" />
          <span>Export Daily Sheet</span>
        </button>
      </div>

      {/* Geofence & Device Status Banner with Live Indian Time (IST) */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-slate-900 block">Active Office: Hyderabad HQ (Madhapur)</span>
          </div>
        </div>

        {/* Live Indian Standard Time (IST) Digital Clock running second-by-second */}
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-slate-900 text-white border border-slate-800 shadow-sm">
          <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">IST (Live)</span>
              <span className="text-[10px] text-slate-400 font-medium">• Asia/Kolkata</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-sm font-extrabold text-white tracking-wider">
                {currentTime || '10:00:00 AM'}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                {currentDateStr}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-slate-600 text-xs">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>ESSL Device #01: <strong className="text-emerald-700">Connected</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-indigo-600" />
            <span>GPS Tracking: <strong className="text-indigo-700">Enforced</strong></span>
          </div>
        </div>
      </div>

      {/* 6 Top Stat Cards (All Statuses Covered) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Total */}
        <div 
          onClick={() => handleFilterChange('All')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'All'
              ? 'bg-indigo-50/80 border-indigo-300 ring-1 ring-indigo-200 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-xs'
          }`}
        >
          <span className="text-[11px] font-semibold text-slate-500 block">Total Roster</span>
          <div className="mt-auto text-2xl font-black text-slate-900 font-mono">{totalHeadcount}</div>
          {/* <span className="text-[10px] text-slate-400 block mt-0.5">All employees</span> */}
        </div>

        {/* Present */}
        <div 
          onClick={() => handleFilterChange('Present')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'Present'
              ? 'bg-emerald-50 border-emerald-300 ring-1 ring-emerald-200 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-emerald-200 shadow-xs'
          }`}
        >
          <div className="flex items-center gap-2">
            {/* <span className="text-[11px] font-semibold text-slate-500">Present</span> */}
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[11px] text-black font-semibold">In Office</span>
          </div>
          <div className="mt-auto text-2xl font-black text-black font-mono">{presentCount}</div>
        </div>

        {/* Late */}
        <div 
          onClick={() => handleFilterChange('Late')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'Late'
              ? 'bg-amber-50 border-amber-300 ring-1 ring-amber-200 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-amber-200 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500">Late Arrival</span>
            <span className="w-2 h-2 rounded-full bg-amber-500" />
          </div>
          <div className="mt-auto text-2xl font-black text-black font-mono">{lateCount}</div>
          {/* <span className="text-[10px] text-amber-600 font-medium block mt-0.5">Past 09:45 AM grace</span> */}
        </div>

        {/* WFH */}
        <div 
          onClick={() => handleFilterChange('WFH')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'WFH'
              ? 'bg-cyan-50 border-cyan-300 ring-1 ring-cyan-200 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-cyan-200 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-black">Remote WFH</span>
            <span className="w-2 h-2 rounded-full bg-cyan-500" />
          </div>
          <div className="mt-auto text-2xl font-black text-black font-mono">{wfhCount}</div>
          {/* <span className="text-[10px] text-cyan-600 font-medium block mt-0.5">Pre-approved remote</span> */}
        </div>

        {/* Single Day Absent */}
        <div 
          onClick={() => handleFilterChange('Absent')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'Absent'
              ? 'bg-rose-50 border-rose-300 ring-1 ring-rose-200 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-rose-200 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-black">One-Day Absent</span>
            <UserX className="w-3.5 h-3.5 text-rose-500" />
          </div>
          <div className="mt-auto text-2xl font-black text-black font-mono">{singleDayAbsentCount}</div>
          {/* <span className="text-[10px] text-rose-600 font-medium block mt-0.5">
            Absent on 22 Sep 2026
          </span> */}
        </div>

        {/* Long Leave */}
        <div 
          onClick={() => handleFilterChange('Long Leave')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'Long Leave'
              ? 'bg-purple-50 border-purple-300 ring-1 ring-purple-200 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-purple-200 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-black">On Long Leave</span>
            <Calendar className="w-3.5 h-3.5 text-purple-500" />
          </div>
          <div className="mt-1 text-2xl font-black text-black font-mono">{longLeaveCount}</div>
          {/* <span className="text-[10px] text-purple-600 font-medium block mt-0.5">
            From 18 Sep to 26 Sep
          </span> */}
        </div>
      </div>

      {/* Filter Bar with Search & Quick Filter Pills */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search employee, ID, department, or leave reason..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 text-[11px] font-medium">Filter:</span>
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {[
              { id: 'All', label: `All (${totalHeadcount})` },
              { id: 'Present', label: `Present (${presentCount})` },
              { id: 'Late', label: `Late (${lateCount})` },
              { id: 'WFH', label: `WFH (${wfhCount})` },
              { id: 'Absent', label: `Absent (1 Day)` },
              { id: 'Long Leave', label: `Long Leave (From/To)` }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => handleFilterChange(f.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                  statusFilter === f.id
                    ? f.id === 'Absent'
                      ? 'bg-rose-600 text-white font-semibold shadow-xs'
                      : f.id === 'Long Leave'
                      ? 'bg-purple-600 text-white font-semibold shadow-xs'
                      : 'bg-indigo-600 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Attendance & Leave Stream Table */}
      <div className="overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Employee ID</th>
                <th className="py-3.5 px-4">Employee Name</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Punch-in Time / Status</th>
                <th className="py-3.5 px-4">Duration / Date Window</th>
                <th className="py-3.5 px-4">Attendance Status</th>
                <th className="py-3.5 px-4">Location / Leave Reason</th>
                <th className="py-3.5 px-4">Device & Auth Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No attendance or leave records matching the search filter.
                  </td>
                </tr>
              ) : (
                filtered.map((record) => {
                  const isAbsent = record.status === 'Absent';
                  const isLongLeave = record.status === 'Long Leave' || record.status === 'Leave';

                  return (
                    <tr 
                      key={record.id} 
                      className={`transition ${
                        isAbsent 
                          ? 'bg-rose-50/40 hover:bg-rose-50/80' 
                          : isLongLeave 
                          ? 'bg-purple-50/40 hover:bg-purple-50/80' 
                          : 'hover:bg-slate-50/80'
                      }`}
                    >
                      {/* 1. Employee ID */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="font-mono text-xs font-bold text-[#155EEF] bg-indigo-50 px-2 py-1 rounded-lg border border-indigo-200">
                          {record.employeeId}
                        </span>
                      </td>

                      {/* 2. Employee Name */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={record.avatar}
                            alt={record.employeeName}
                            className={`w-9 h-9 rounded-full object-cover border shrink-0 ${
                              isAbsent 
                                ? 'border-rose-300 ring-1 ring-rose-200' 
                                : isLongLeave 
                                ? 'border-purple-300 ring-1 ring-purple-200' 
                                : 'border-slate-200'
                            }`}
                          />
                          <div>
                            <span className="font-bold text-slate-900 text-xs block">{record.employeeName}</span>
                          </div>
                        </div>
                      </td>

                      {/* 3. Department */}
                      <td className="py-3.5 px-4 font-medium text-slate-700">
                        {record.department}
                      </td>

                      {/* Punch-in Time / Leave Status */}
                      <td className="py-3.5 px-4">
                        {isAbsent ? (
                          <div>
                            <span className="font-mono font-bold text-rose-600 text-xs block">
                              --:-- (Not Punched)
                            </span>
                            <span className="text-[11px] text-rose-700 font-semibold bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200 inline-block mt-0.5">
                              Absent on 22 Sep 2026
                            </span>
                          </div>
                        ) : isLongLeave ? (
                          <div>
                            <span className="font-mono font-bold text-purple-700 text-xs block">
                              --:-- (On Approved Leave)
                            </span>
                            <span className="text-[11px] text-purple-700 font-semibold bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200 inline-block mt-0.5">
                              From 18 Sep to 26 Sep
                            </span>
                          </div>
                        ) : (
                          <div>
                            <span className="font-mono font-semibold text-slate-900 block text-xs">
                              {record.checkIn}
                            </span>
                            <span className="text-[10px] text-slate-500">Biometric Punch</span>
                          </div>
                        )}
                      </td>

                      {/* Duration / Leave Window */}
                      <td className="py-3.5 px-4 font-mono text-xs">
                        {isAbsent ? (
                          <div>
                            <span className="font-bold text-slate-700 block">Single Day Absence</span>
                            <span className="text-[10px] text-slate-500">Date: 22 Sep 2026 (1 Day)</span>
                          </div>
                        ) : isLongLeave ? (
                          <div>
                            <span className="font-bold text-purple-800 block">
                              {record.leaveDurationDays || 9} Days Long Leave
                            </span>
                            <span className="text-[10px] text-purple-600">
                              From: <strong>{record.leaveFrom || '18 Sep 2026'}</strong> to <strong>{record.leaveTo || '26 Sep 2026'}</strong>
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-700 font-medium">{record.duration || 'Active Shift'}</span>
                        )}
                      </td>

                      {/* Status Badge */}
                      <td className="py-3.5 px-4">
                        {isAbsent ? (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                            <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-rose-500 animate-pulse" />
                            Single-Day Absent
                          </span>
                        ) : isLongLeave ? (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                            <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-purple-500" />
                            On Long Leave
                          </span>
                        ) : (
                          <StatusBadge status={record.status} />
                        )}
                      </td>

                      {/* Location / Leave Reason */}
                      <td className="py-3.5 px-4">
                        {isAbsent ? (
                          <div>
                            <div className="flex items-center gap-1.5 text-rose-700 text-xs font-medium">
                              <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              <span>Absent: {record.leaveReason || 'Personal emergency'}</span>
                            </div>
                            <span className="text-[10px] text-slate-400 block pl-5 mt-0.5">
                              No biometric punch or GPS geofence recorded today
                            </span>
                          </div>
                        ) : isLongLeave ? (
                          <div>
                            <div className="flex items-center gap-1.5 text-purple-700 text-xs font-medium">
                              <Calendar className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                              <span>{record.leaveType || 'Medical Leave'}: {record.leaveReason}</span>
                            </div>
                            <span className="text-[10px] text-purple-600/80 block pl-5 mt-0.5">
                              Approved leave window: {record.leaveFrom} to {record.leaveTo}
                            </span>
                          </div>
                        ) : (
                          <div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className={`w-3.5 h-3.5 shrink-0 ${record.geofenceVerified ? 'text-emerald-600' : 'text-cyan-600'}`} />
                              <span className="text-slate-900 text-xs font-medium">{record.officeName}</span>
                            </div>
                            <span className="text-[10px] text-slate-500 block pl-5 mt-0.5">
                              {record.geofenceVerified 
                                ? `Exact: ${record.distanceFromOfficeMeters}m from center (Verified in geofence)` 
                                : 'Remote Location / Home Office'}
                            </span>
                          </div>
                        )}
                      </td>

                      {/* Device & Authorization Status */}
                      <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                        {isAbsent ? (
                          <div className="space-y-0.5">
                            <span className="text-slate-500 block">No Device Detected</span>
                            <span className="text-rose-600 font-mono text-[10px]">
                              Absent on 22 Sep 2026
                            </span>
                          </div>
                        ) : isLongLeave ? (
                          <div className="space-y-0.5">
                            <span className="text-purple-700 font-medium block">HR Approved Record</span>
                            <span className="text-slate-500 font-mono text-[10px]">
                              Auth: HR Admin (Bhargavi)
                            </span>
                          </div>
                        ) : (
                          <div>
                            <div className="flex items-center gap-1.5">
                              <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                              <span className="text-slate-700">{record.device}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-500 mt-0.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#155EEF]" />
                              <span className="font-medium text-[10px] text-slate-600">Verified Biometric/GPS</span>
                            </div>
                          </div>
                        )}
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
  );
};
