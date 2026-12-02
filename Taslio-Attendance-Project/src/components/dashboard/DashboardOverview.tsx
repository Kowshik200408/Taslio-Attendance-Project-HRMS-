import React from 'react';
import { 
  Users, 
  UserCheck, 
  Clock, 
  Home, 
  ShieldAlert, 
  CreditCard, 
  ArrowUpRight, 
  AlertTriangle,
  Building,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar
} from 'recharts';
import { StatCard } from '../common/StatCard';
import { SummaryStrip } from '../common/SummaryStrip';
import { StatusBadge } from '../common/Badge';
import { 
  MOCK_EMPLOYEES, 
  MOCK_ATTENDANCE_STREAM, 
  MOCK_REGULARIZATION_REQUESTS, 
  ATTENDANCE_CHART_DATA, 
  DEPARTMENT_STATS 
} from '../../data/mockData';
import { ActiveTab } from '../layout/Sidebar';

interface DashboardOverviewProps {
  onNavigate: (tab: ActiveTab) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const pendingKycEmployees = MOCK_EMPLOYEES.filter(e => e.kycStatus === 'Under Review' || e.kycStatus === 'Pending');

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* KPI Cards Grid */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#071A3D]">
              Overview Metrics
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('employees')}
              className="px-3.5 py-1.5 rounded-xl bg-[#155EEF] hover:bg-[#071A3D] text-white text-xs font-semibold border border-[#155EEF] transition-all active:scale-98 flex items-center gap-1.5 cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-white" />
              <span>Add Employee</span>
            </button>
            <button
              onClick={() => onNavigate('payroll')}
              className="px-3.5 py-1.5 rounded-xl bg-white hover:border-[#155EEF] text-[#071A3D] border border-slate-200 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer active:scale-98"
            >
              <CreditCard className="w-3.5 h-3.5 text-[#155EEF]" />
              <span>Process Payroll</span>
            </button>
          </div>
        </div>

        <SummaryStrip cols={6}>
          <StatCard
            title="Total Headcount"
            value="142"
            subtitle="Across 6 Departments"
            icon={Users}
            trend={{ value: "+4 this month", isPositive: true }}
            onClick={() => onNavigate('employees')}
          />
          <StatCard
            title="Present Today"
            value="128"
            subtitle="90.1% Office Attendance"
            icon={UserCheck}
            badge="In Geofence"
            onClick={() => onNavigate('attendance')}
          />
          <StatCard
            title="Late Arrivals"
            value="6"
            subtitle="Grace period: 15 mins"
            icon={Clock}
            onClick={() => onNavigate('attendance')}
          />
          <StatCard
            title="Work From Home"
            value="10"
            subtitle="Pre-approved WFH"
            icon={Home}
            onClick={() => onNavigate('attendance')}
          />
          <StatCard
            title="Pending KYC"
            value={pendingKycEmployees.length}
            subtitle="Docs to review"
            icon={ShieldAlert}
            onClick={() => onNavigate('kyc')}
          />
          <StatCard
            title="Payroll Status"
            value="HR Review"
            subtitle="Sep 2026 • ₹1.25 Cr"
            icon={CreditCard}
            badge="Stage 3/6"
            onClick={() => onNavigate('payroll')}
          />
        </SummaryStrip>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Trends Area Chart (2 Cols) */}
        <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-slate-100 gap-2">
            <div>
              <h2 className="text-base font-bold text-[#071A3D] tracking-tight flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#155EEF]" />
                7-Day Real-Time Attendance Trends
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-[#071A3D]">
                <span className="w-3 h-0.5 bg-[#155EEF]" /> Present
              </span>
              <span className="flex items-center gap-1.5 text-[#071A3D]">
                <span className="w-3 h-0.5 bg-[#00A8FF]" /> Late
              </span>
              <span className="flex items-center gap-1.5 text-[#071A3D]">
                <span className="w-3 h-0.5 bg-[#071A3D]" /> WFH
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ATTENDANCE_CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#071A3D" fontSize={11} tickLine={false} />
                <YAxis stroke="#071A3D" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#00A8FF', color: '#071A3D', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="present" stroke="#155EEF" strokeWidth={2.5} fill="#FFFFFF" fillOpacity={0} />
                <Area type="monotone" dataKey="late" stroke="#00A8FF" strokeWidth={2} strokeDasharray="4 4" fill="#FFFFFF" fillOpacity={0} />
                <Area type="monotone" dataKey="wfh" stroke="#071A3D" strokeWidth={2} strokeDasharray="2 2" fill="#FFFFFF" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution (1 Col) */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-[#071A3D] tracking-tight flex items-center gap-2">
                <Building className="w-4 h-4 text-[#155EEF]" />
                Department Headcount
              </h2>
              <span className="text-xs text-[#071A3D]">Total: 142</span>
            </div>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEPARTMENT_STATS} layout="vertical" margin={{ top: 5, right: 10, left: 15, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" stroke="#071A3D" fontSize={11} tickLine={false} axisLine={false} width={80} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#00A8FF', color: '#071A3D', borderRadius: '12px', fontSize: '12px' }}
                  />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]} fill="#155EEF" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#071A3D]">
            <span>Largest: Engineering (64)</span>
            <button 
              onClick={() => onNavigate('employees')} 
              className="text-[#155EEF] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              Directory <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Two Columns: Live Check-in Stream & Action Queues */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Live Attendance Stream */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-[#071A3D] tracking-tight">
                Live Attendance & Biometric Activity
              </h3>
            </div>
            <button 
              onClick={() => onNavigate('attendance')}
              className="text-xs text-[#155EEF] hover:underline font-medium flex items-center gap-1 cursor-pointer"
            >
              Full Log <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {MOCK_ATTENDANCE_STREAM.slice(0, 4).map((record) => (
              <div key={record.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={record.avatar}
                    alt={record.employeeName}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#071A3D]">{record.employeeName}</span>
                      <span className="text-[10px] text-[#071A3D]">{record.employeeId}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#071A3D]">
                      <span>{record.department}</span>
                      <span>•</span>
                      <span>{record.checkIn}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <StatusBadge status={record.status} />
                  <p className="text-[10px] text-[#071A3D] mt-1 flex items-center justify-end gap-1">
                    {record.geofenceVerified ? (
                      <span className="font-medium">✓ In 100m Geofence</span>
                    ) : (
                      <span className="font-medium">Remote / WFH</span>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Required Queue */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-[#071A3D] tracking-tight flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#155EEF]" />
                Action Required Queue
              </h3>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-[#071A3D] border border-slate-200">
              4 Pending
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {/* KYC Pending items */}
            {pendingKycEmployees.slice(0, 1).map((emp) => (
              <div 
                key={emp.id} 
                onClick={() => onNavigate('kyc')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('kyc');
                  }
                }}
                tabIndex={0}
                role="button"
                className="py-3 px-2 rounded-lg hover:bg-white transition cursor-pointer flex items-center justify-between group focus:outline-none focus:bg-white"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white text-[#155EEF] border border-slate-200 shrink-0">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#071A3D] block group-hover:text-[#155EEF] transition-colors">
                      KYC Verification: {emp.name}
                    </span>
                    <span className="text-[11px] text-[#071A3D]">Aadhaar & Degree Certificate awaiting review</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#155EEF] shrink-0" />
              </div>
            ))}

            {/* Attendance regularizations */}
            {MOCK_REGULARIZATION_REQUESTS.map((req) => (
              <div 
                key={req.id} 
                onClick={() => onNavigate('approvals')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('approvals');
                  }
                }}
                tabIndex={0}
                role="button"
                className="py-3 px-2 rounded-lg hover:bg-white transition cursor-pointer flex items-center justify-between group focus:outline-none focus:bg-white"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white text-[#155EEF] border border-slate-200 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#071A3D] block group-hover:text-[#155EEF] transition-colors">
                      {req.type}: {req.employeeName}
                    </span>
                    <span className="text-[11px] text-[#071A3D] truncate max-w-xs block">{req.reason}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#155EEF] shrink-0" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
