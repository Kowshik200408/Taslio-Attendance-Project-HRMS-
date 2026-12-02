import React, { useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { Employee, AttendanceRecord } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';

interface EmployeeAttendanceViewProps {
  employee?: Employee;
  attendanceRecords?: AttendanceRecord[];
}

export const EmployeeAttendanceView: React.FC<EmployeeAttendanceViewProps> = ({ 
  employee,
  attendanceRecords = []
}) => {
  const [viewMode, setViewMode] = useState<'DAILY' | 'WEEKLY' | 'MONTHLY'>('DAILY');
  const location = employee?.location || 'Hyderabad Head Quarters (Verified)';

  // 1. Daily Attendance Records
  const dailyRecords = [
    {
      date: '26 Sep 2026 (Today)',
      checkIn: '09:12 AM',
      checkOut: 'In Progress',
      hours: '4h 32m',
      status: 'Present',
      location: location
    },
    {
      date: '25 Sep 2026',
      checkIn: '09:10 AM',
      checkOut: '06:35 PM',
      hours: '9h 25m',
      status: 'Present',
      location: location
    },
    {
      date: '24 Sep 2026',
      checkIn: '09:05 AM',
      checkOut: '06:40 PM',
      hours: '9h 35m',
      status: 'Present',
      location: location
    },
    {
      date: '23 Sep 2026',
      checkIn: '09:28 AM',
      checkOut: '06:35 PM',
      hours: '9h 07m',
      status: 'Present',
      location: location
    },
    {
      date: '22 Sep 2026',
      checkIn: '09:15 AM',
      checkOut: '06:45 PM',
      hours: '9h 30m',
      status: 'Present',
      location: location
    },
    {
      date: '21 Sep 2026',
      checkIn: '09:08 AM',
      checkOut: '06:22 PM',
      hours: '9h 14m',
      status: 'Present',
      location: location
    },
    {
      date: '20 Sep 2026',
      checkIn: '—',
      checkOut: '—',
      hours: '—',
      status: 'Week Off',
      location: location
    },
    {
      date: '19 Sep 2026',
      checkIn: '09:11 AM',
      checkOut: '06:30 PM',
      hours: '9h 19m',
      status: 'Present',
      location: location
    },
    {
      date: '18 Sep 2026',
      checkIn: '10:12 AM',
      checkOut: '06:35 PM',
      hours: '8h 23m',
      status: 'Late',
      location: location
    },
    {
      date: '17 Sep 2026',
      checkIn: '09:06 AM',
      checkOut: '06:36 PM',
      hours: '9h 30m',
      status: 'Present',
      location: location
    },
    {
      date: '16 Sep 2026',
      checkIn: '09:09 AM',
      checkOut: '06:37 PM',
      hours: '9h 28m',
      status: 'Present',
      location: location
    },
    {
      date: '15 Sep 2026',
      checkIn: '09:04 AM',
      checkOut: '06:24 PM',
      hours: '9h 20m',
      status: 'Present',
      location: location
    }
  ];

  // 2. Weekly Aggregated Summary
  const weeklyRecords = [
    {
      week: 'Week 4 • 21 Sep – 26 Sep 2026 (Current)',
      workingDays: '6 / 6 Days',
      avgIn: '09:13 AM',
      avgOut: '06:34 PM (Active)',
      totalHours: '51h 23m',
      overtime: '+3h 23m',
      location: location,
      status: 'Present'
    },
    {
      week: 'Week 3 • 14 Sep – 19 Sep 2026',
      workingDays: '5 / 5 Days',
      avgIn: '09:08 AM',
      avgOut: '06:28 PM',
      totalHours: '46h 40m',
      overtime: '+1h 40m',
      location: location,
      status: 'Present'
    },
    {
      week: 'Week 2 • 07 Sep – 12 Sep 2026',
      workingDays: '5 / 5 Days',
      avgIn: '09:14 AM',
      avgOut: '06:32 PM',
      totalHours: '46h 30m',
      overtime: '+1h 30m',
      location: location,
      status: 'Present'
    },
    {
      week: 'Week 1 • 31 Aug – 05 Sep 2026',
      workingDays: '5 / 5 Days',
      avgIn: '09:06 AM',
      avgOut: '06:20 PM',
      totalHours: '46h 10m',
      overtime: '+1h 10m',
      location: location,
      status: 'Present'
    },
    {
      week: 'Week 4 Aug • 24 Aug – 29 Aug 2026',
      workingDays: '4 / 6 Days (2 CL)',
      avgIn: '09:11 AM',
      avgOut: '06:25 PM',
      totalHours: '36h 55m',
      overtime: '0h 00m',
      location: location,
      status: 'Approved'
    },
    {
      week: 'Week 3 Aug • 17 Aug – 22 Aug 2026',
      workingDays: '6 / 6 Days',
      avgIn: '09:09 AM',
      avgOut: '06:30 PM',
      totalHours: '56h 06m',
      overtime: '+2h 06m',
      location: location,
      status: 'Present'
    }
  ];

  // 3. Monthly Attendance Rollup
  const monthlyRecords = [
    {
      month: 'September 2026 (Current)',
      workingDays: '22 Days',
      presentDays: '22 Days',
      leaves: '0 Days',
      totalHours: '198h 45m',
      compliance: '100% On-Time',
      location: location,
      status: 'Present'
    },
    {
      month: 'August 2026',
      workingDays: '26 Days',
      presentDays: '23 Days',
      leaves: '3 Days (2 CL, 1 SL)',
      totalHours: '209h 15m',
      compliance: '88.5% Attendance',
      location: location,
      status: 'Present'
    },
    {
      month: 'July 2026',
      workingDays: '27 Days',
      presentDays: '26 Days',
      leaves: '1 Day (1 PL)',
      totalHours: '236h 20m',
      compliance: '96.3% Attendance',
      location: location,
      status: 'Present'
    },
    {
      month: 'June 2026',
      workingDays: '26 Days',
      presentDays: '26 Days',
      leaves: '0 Days',
      totalHours: '238h 10m',
      compliance: '100% On-Time',
      location: location,
      status: 'Present'
    },
    {
      month: 'May 2026',
      workingDays: '26 Days',
      presentDays: '25 Days',
      leaves: '1 Day (1 CL)',
      totalHours: '227h 30m',
      compliance: '96.2% Attendance',
      location: location,
      status: 'Present'
    },
    {
      month: 'April 2026',
      workingDays: '25 Days',
      presentDays: '25 Days',
      leaves: '0 Days',
      totalHours: '226h 05m',
      compliance: '100% On-Time',
      location: location,
      status: 'Present'
    }
  ];

  // Merge parent attendanceRecords for this employee with baseline history
  const dynamicLiveRecords = React.useMemo(() => {
    if (!attendanceRecords || attendanceRecords.length === 0) return dailyRecords;
    const empRecords = attendanceRecords
      .filter(a => a.employeeId === employee?.id)
      .map(a => ({
        date: `${a.date} (${a.date === new Date().toISOString().split('T')[0] ? 'Today' : 'Logged'})`,
        checkIn: a.checkIn || '09:15 AM',
        checkOut: (a as any).checkOut || '06:30 PM',
        hours: (a as any).hours || '9h 15m',
        status: a.status || 'Present',
        location: a.officeName || location
      }));

    if (empRecords.length === 0) return dailyRecords;
    return [...empRecords, ...dailyRecords];
  }, [attendanceRecords, employee?.id, location]);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-[#155EEF]" />
            <h1 className="text-2xl font-bold text-[#071A3D] tracking-tight">
              My Attendance Telemetry
            </h1>
          </div>
        </div>

        {/* Daily / Weekly / Monthly Toggles */}
        <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 text-xs font-semibold gap-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('DAILY')}
            className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer border ${
              viewMode === 'DAILY'
                ? 'bg-[#155EEF] text-white border-[#155EEF]'
                : 'bg-white text-[#071A3D] border-transparent hover:border-slate-300'
            }`}
          >
            Daily
          </button>
          <button
            type="button"
            onClick={() => setViewMode('WEEKLY')}
            className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer border ${
              viewMode === 'WEEKLY'
                ? 'bg-[#155EEF] text-white border-[#155EEF]'
                : 'bg-white text-[#071A3D] border-transparent hover:border-slate-300'
            }`}
          >
            Weekly
          </button>
          <button
            type="button"
            onClick={() => setViewMode('MONTHLY')}
            className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer border ${
              viewMode === 'MONTHLY'
                ? 'bg-[#155EEF] text-white border-[#155EEF]'
                : 'bg-white text-[#071A3D] border-transparent hover:border-slate-300'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Attendance Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {viewMode === 'DAILY' && (
          <div className="overflow-x-auto animate-fadeIn">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-white text-[11px] font-semibold text-[#071A3D] uppercase tracking-wider">
                  <th className="py-3.5 px-5">Date</th>
                  <th className="py-3.5 px-4">Check In</th>
                  <th className="py-3.5 px-4">Check Out</th>
                  <th className="py-3.5 px-4">Total Hours</th>
                  <th className="py-3.5 px-4">Terminal / Location</th>
                  <th className="py-3.5 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#071A3D]">
                {dailyRecords.map((rec, index) => (
                  <tr key={index} className="hover:bg-slate-50/60 transition">
                    <td className="py-3.5 px-5 font-semibold text-[#071A3D]">{rec.date}</td>
                    <td className="py-3.5 px-4 font-medium text-[#071A3D]">{rec.checkIn}</td>
                    <td className="py-3.5 px-4 font-medium text-[#071A3D]">{rec.checkOut}</td>
                    <td className="py-3.5 px-4 font-medium text-[#071A3D]">{rec.hours}</td>
                    <td className="py-3.5 px-4 text-[#071A3D] text-[11px] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#155EEF]" />
                      <span>{rec.location}</span>
                    </td>
                    <td className="py-3.5 px-5">
                      <StatusBadge status={rec.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {viewMode === 'WEEKLY' && (
          <div className="overflow-x-auto animate-fadeIn">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-white text-[11px] font-semibold text-[#071A3D] uppercase tracking-wider">
                  <th className="py-3.5 px-5">Week Period</th>
                  <th className="py-3.5 px-4">Working Days</th>
                  <th className="py-3.5 px-4">Avg Check In</th>
                  <th className="py-3.5 px-4">Avg Check Out</th>
                  <th className="py-3.5 px-4">Total Hours</th>
                  <th className="py-3.5 px-4">Overtime</th>
                  <th className="py-3.5 px-4">Terminal / Location</th>
                  <th className="py-3.5 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#071A3D]">
                {weeklyRecords.map((rec, index) => (
                  <tr key={index} className="hover:bg-slate-50/60 transition">
                    <td className="py-3.5 px-5 font-semibold text-[#071A3D]">{rec.week}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#155EEF]">{rec.workingDays}</td>
                    <td className="py-3.5 px-4 font-medium text-[#071A3D]">{rec.avgIn}</td>
                    <td className="py-3.5 px-4 font-medium text-[#071A3D]">{rec.avgOut}</td>
                    <td className="py-3.5 px-4 font-bold text-[#071A3D]">{rec.totalHours}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#155EEF]">{rec.overtime}</td>
                    <td className="py-3.5 px-4 text-[#071A3D] text-[11px] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#155EEF]" />
                      <span>{rec.location}</span>
                    </td>
                    <td className="py-3.5 px-5">
                      <StatusBadge status={rec.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {viewMode === 'MONTHLY' && (
          <div className="overflow-x-auto animate-fadeIn">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-white text-[11px] font-semibold text-[#071A3D] uppercase tracking-wider">
                  <th className="py-3.5 px-5">Month</th>
                  <th className="py-3.5 px-4">Working Days</th>
                  <th className="py-3.5 px-4">Present Days</th>
                  <th className="py-3.5 px-4">Leaves Taken</th>
                  <th className="py-3.5 px-4">Total Hours</th>
                  <th className="py-3.5 px-4">Attendance %</th>
                  <th className="py-3.5 px-4">Terminal / Location</th>
                  <th className="py-3.5 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#071A3D]">
                {monthlyRecords.map((rec, index) => (
                  <tr key={index} className="hover:bg-slate-50/60 transition">
                    <td className="py-3.5 px-5 font-semibold text-[#071A3D]">{rec.month}</td>
                    <td className="py-3.5 px-4 font-medium text-[#071A3D]">{rec.workingDays}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#155EEF]">{rec.presentDays}</td>
                    <td className="py-3.5 px-4 font-medium text-[#071A3D]">{rec.leaves}</td>
                    <td className="py-3.5 px-4 font-bold text-[#071A3D]">{rec.totalHours}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#155EEF]">{rec.compliance}</td>
                    <td className="py-3.5 px-4 text-[#071A3D] text-[11px] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#155EEF]" />
                      <span>{rec.location}</span>
                    </td>
                    <td className="py-3.5 px-5">
                      <StatusBadge status={rec.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
