import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Layers, 
  CheckSquare, 
  FileText,
  X,
  Plus
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';
import { DashboardMetricCard } from './DashboardMetricCard';
import { DashboardCalendar } from './DashboardCalendar';
import { Employee, AttendanceRecord, LeaveApplication } from '../../types/hrms';

interface EmployeeDashboardProps {
  employee?: Employee;
  attendanceRecords?: AttendanceRecord[];
  onAddAttendanceRecord?: (record: AttendanceRecord) => void;
  leaveApplications?: LeaveApplication[];
  onApplyLeave?: (leave: LeaveApplication) => void;
  onNavigate?: (tab: any) => void;
  onOpenLetter?: (employee: Employee, type: 'appointment' | 'offer' | 'leave_acceptance') => void;
}

// 7-day employee attendance data matching reference mockup
const EMPLOYEE_ATTENDANCE_DATA = [
  { day: 'Mon', present: 3, absent: 1, leave: 0 },
  { day: 'Tue', present: 4, absent: 0, leave: 1 },
  { day: 'Wed', present: 4, absent: 1, leave: 0 },
  { day: 'Thu', present: 5, absent: 0, leave: 1 },
  { day: 'Fri', present: 3, absent: 0, leave: 1 },
  { day: 'Sat', present: 3, absent: 1, leave: 0 },
  { day: 'Sun', present: 3, absent: 0, leave: 0 },
];

const MY_PROJECTS = [
  { name: 'Campus Connect AI', role: 'Frontend Developer', status: 'In Progress', statusColor: 'bg-sky-50 text-sky-700 border-sky-200' },
  { name: 'HRMS Enhancement', role: 'UI Developer', status: 'Ongoing', statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
];

export const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ 
  employee,
  onNavigate,
  onApplyLeave
}) => {
  // Modal State for Apply Leave (Preserving functionality)
  const [isApplyLeaveOpen, setIsApplyLeaveOpen] = useState(false);
  const [newLeaveType, setNewLeaveType] = useState<'Casual Leave' | 'Sick Leave' | 'Privilege Leave' | 'Half Day'>('Casual Leave');
  const [newLeaveFrom, setNewLeaveFrom] = useState('2026-11-05');
  const [newLeaveTo, setNewLeaveTo] = useState('2026-11-06');
  const [newLeaveReason, setNewLeaveReason] = useState('');
  const [leaveSubmittedNotice, setLeaveSubmittedNotice] = useState(false);

  const handleApplyLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onApplyLeave) {
      onApplyLeave({
        id: `leave-${Date.now()}`,
        employeeId: employee?.id || 'TS-ENG-017',
        employeeName: employee?.name || 'Praveen Mulagalapati',
        avatar: employee?.avatar || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
        department: employee?.department || 'Engineering',
        designation: employee?.designation || 'UI Developer',
        leaveType: newLeaveType === 'Half Day' ? 'Casual Leave' : (newLeaveType === 'Privilege Leave' ? 'Annual Privilege Leave' : newLeaveType),
        fromDate: newLeaveFrom,
        toDate: newLeaveTo,
        durationDays: 1,
        reason: newLeaveReason || 'Personal leave request',
        appliedDate: new Date().toLocaleDateString('en-GB'),
        status: 'Pending'
      });
    }
    setLeaveSubmittedNotice(true);
    setTimeout(() => {
      setLeaveSubmittedNotice(false);
      setIsApplyLeaveOpen(false);
    }, 1500);
  };

  return (
    <div className="space-y-5 animate-fadeIn pb-12 font-sans bg-white">
      
      {/* 1. Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] sm:text-2xl font-bold text-slate-900 tracking-tight">
            Employee Dashboard
          </h1>
        </div>

        {/* Quick Apply Leave Action Button */}
        <div>
          <button
            type="button"
            onClick={() => setIsApplyLeaveOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-[#E5E7EB] text-xs font-semibold shadow-xs transition active:scale-98 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#1683FF]" />
            <span>Apply Leave</span>
          </button>
        </div>
      </div>

      {/* 2. Main 2-Column Responsive Layout: Left 8 cols, Right 4 cols */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Main Section (col-span-12 lg:col-span-8) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Top Metric Cards: 6 Cards in a Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-3">
            <DashboardMetricCard
              label="My Attendance"
              value="Present"
              icon={CheckCircle2}
              iconColor="#22C55E"
              valueColor="text-[#22C55E]"
              onClick={() => onNavigate && onNavigate('attendance')}
            />
            <DashboardMetricCard
              label="This Month"
              value="22 / 26"
              icon={Calendar}
              iconColor="#A855F7"
              onClick={() => onNavigate && onNavigate('attendance')}
            />
            <DashboardMetricCard
              label="Leaves Balance"
              value="12"
              icon={Clock}
              iconColor="#F59E0B"
              onClick={() => setIsApplyLeaveOpen(true)}
            />
            <DashboardMetricCard
              label="My Projects"
              value="2"
              icon={Layers}
              iconColor="#1683FF"
              onClick={() => onNavigate && onNavigate('projects')}
            />
            <DashboardMetricCard
              label="My Tasks"
              value="5"
              icon={CheckSquare}
              iconColor="#F59E0B"
              onClick={() => onNavigate && onNavigate('projects')}
            />
            <DashboardMetricCard
              label="Payslip"
              value="Oct 2026"
              icon={FileText}
              iconColor="#1683FF"
              onClick={() => onNavigate && onNavigate('payroll')}
            />
          </div>

          {/* Charts Row: My Attendance (Last 7 Days) + My Project Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Chart 1: My Attendance (Last 7 Days) */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                  <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                    My Attendance (Last 7 Days)
                  </h2>
                  
                  {/* Legend matching reference image */}
                  <div className="flex items-center gap-2.5 text-[10px] text-slate-600">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#1683FF]" /> Present
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#FF5A5F]" /> Absent
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B]" /> Leave
                    </span>
                  </div>
                </div>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                      data={EMPLOYEE_ATTENDANCE_DATA} 
                      margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                    >
                      <XAxis 
                        dataKey="day" 
                        stroke="#64748B" 
                        fontSize={11} 
                        tickLine={false} 
                        axisLine={false} 
                      />
                      <YAxis 
                        stroke="#64748B" 
                        fontSize={10} 
                        domain={[0, 5]}
                        ticks={[0, 1, 2, 3, 4, 5]}
                        tickLine={false} 
                        axisLine={false} 
                      />
                      <Tooltip
                        contentStyle={{ 
                          backgroundColor: '#ffffff', 
                          borderColor: '#E2E8F0', 
                          borderRadius: '8px', 
                          fontSize: '11px',
                          color: '#0F172A' 
                        }}
                      />
                      <Bar dataKey="present" fill="#1683FF" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="absent" fill="#FF5A5F" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="leave" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Table 2: My Project Status */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-3">
                  My Project Status
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-700">
                        <th className="pb-2.5 font-bold">Project Name</th>
                        <th className="pb-2.5 font-bold">Role</th>
                        <th className="pb-2.5 font-bold text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {MY_PROJECTS.map((proj) => (
                        <tr key={proj.name} className="hover:bg-slate-50/70 transition">
                          <td className="py-3 font-semibold text-slate-800 text-[11.5px]">
                            {proj.name}
                          </td>
                          <td className="py-3 text-slate-600 text-[11px]">
                            {proj.role}
                          </td>
                          <td className="py-3 text-right">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border ${proj.statusColor}`}>
                              {proj.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Calendar Widget (col-span-12 lg:col-span-4) */}
        <div className="lg:col-span-4">
          <DashboardCalendar role="EMPLOYEE" />
        </div>

      </div>

      {/* Apply Leave Modal */}
      {isApplyLeaveOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-900">Apply for Leave</h3>
              <button
                type="button"
                onClick={() => setIsApplyLeaveOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {leaveSubmittedNotice ? (
              <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-sm font-semibold text-center border border-emerald-200">
                ✓ Leave request submitted successfully!
              </div>
            ) : (
              <form onSubmit={handleApplyLeaveSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Leave Category</label>
                  <select
                    value={newLeaveType}
                    onChange={(e: any) => setNewLeaveType(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1683FF]"
                  >
                    <option value="Casual Leave">Casual Leave (CL)</option>
                    <option value="Sick Leave">Sick Leave (SL)</option>
                    <option value="Privilege Leave">Privilege Leave (PL)</option>
                    <option value="Half Day">Half Day</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={newLeaveFrom}
                      onChange={(e) => setNewLeaveFrom(e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1683FF]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={newLeaveTo}
                      onChange={(e) => setNewLeaveTo(e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1683FF]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Reason</label>
                  <textarea
                    rows={3}
                    value={newLeaveReason}
                    onChange={(e) => setNewLeaveReason(e.target.value)}
                    placeholder="Brief reason for leave..."
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1683FF]"
                    required
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsApplyLeaveOpen(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#1683FF] hover:bg-blue-600 shadow-xs"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
