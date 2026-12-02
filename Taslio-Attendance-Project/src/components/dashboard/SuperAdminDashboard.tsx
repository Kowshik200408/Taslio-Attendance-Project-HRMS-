import React from 'react';
import { 
  Users, 
  UserPlus, 
  UserMinus, 
  Calendar, 
  UserCheck 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { DashboardMetricCard } from './DashboardMetricCard';
import { DashboardCalendar } from './DashboardCalendar';
import { ActiveTab } from '../layout/Sidebar';
import { Employee, AttendanceRecord } from '../../types/hrms';

interface SuperAdminDashboardProps {
  employees: Employee[];
  attendanceRecords: AttendanceRecord[];
  onNavigate: (tab: ActiveTab, filter?: string) => void;
}

// 7-day attendance trends matching reference mockup
const ATTENDANCE_TREND_DATA = [
  { date: 'Jun 11', value: 48 },
  { date: 'Jun 12', value: 44 },
  { date: 'Jun 13', value: 54 },
  { date: 'Jun 14', value: 50 },
  { date: 'Jun 15', value: 56 },
  { date: 'Jun 16', value: 52 },
  { date: 'Jun 17', value: 62 },
];

const DEPARTMENT_HEADCOUNT = [
  { name: 'Engineering', count: 64, max: 70 },
  { name: 'IT & Infra', count: 28, max: 70 },
  { name: 'Accounts', count: 18, max: 70 },
  { name: 'Operations', count: 14, max: 70 },
  { name: 'Sales & Mktg', count: 10, max: 70 },
  { name: 'GIS Mapping', count: 5, max: 70 },
  { name: 'HR Team', count: 3, max: 70 },
];

export const SuperAdminDashboard: React.FC<SuperAdminDashboardProps> = ({ 
  employees, 
  attendanceRecords, 
  onNavigate 
}) => {
  const totalEmployeesCount = employees.length || 62;
  const probationCount = employees.filter(e => e.status === 'Probation' || e.status === 'Onboarding').length || 6;
  const onLeaveCount = attendanceRecords.filter(a => a.status === 'Leave' || a.status === 'Long Leave').length || 5;

  return (
    <div className="space-y-5 animate-fadeIn pb-12 font-sans bg-white">
      
      {/* 1. Dashboard Header */}
      <div>
        <h1 className="text-[22px] sm:text-2xl font-bold text-slate-900 tracking-tight">
          Admin Dashboard
        </h1>
      </div>

      {/* 2. Main 2-Column Responsive Layout: Left 8 cols, Right 4 cols */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Main Section (col-span-12 lg:col-span-8) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Top Metric Cards: 5 Cards in a Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            <DashboardMetricCard
              label="Total Employees"
              value={totalEmployeesCount}
              icon={Users}
              iconColor="#1683FF"
              onClick={() => onNavigate('employees')}
            />
            <DashboardMetricCard
              label="New Joiners"
              value={3}
              icon={UserPlus}
              iconColor="#22C55E"
              onClick={() => onNavigate('employees')}
            />
            <DashboardMetricCard
              label="Resignations"
              value={1}
              icon={UserMinus}
              iconColor="#FF5A5F"
              onClick={() => onNavigate('employees')}
            />
            <DashboardMetricCard
              label="On Leave"
              value={onLeaveCount}
              icon={Calendar}
              iconColor="#F59E0B"
              onClick={() => onNavigate('attendance', 'Leave')}
            />
            <DashboardMetricCard
              label="Probation"
              value={probationCount}
              icon={UserCheck}
              iconColor="#A855F7"
              onClick={() => onNavigate('employees')}
            />
          </div>

          {/* Charts Row: 7-Day Attendance Trends + Department Headcount */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Chart 1: 7-Day Attendance Trends */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-4">
                  7-Day Attendance Trends
                </h2>

                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart 
                      data={ATTENDANCE_TREND_DATA} 
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="adminTrendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1683FF" stopOpacity={0.22} />
                          <stop offset="95%" stopColor="#1683FF" stopOpacity={0.01} />
                        </linearGradient>
                      </defs>
                      <XAxis 
                        dataKey="date" 
                        stroke="#64748B" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                      />
                      <YAxis 
                        stroke="#64748B" 
                        fontSize={10} 
                        domain={[0, 80]}
                        ticks={[0, 20, 40, 60, 80]}
                        tickLine={false} 
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={{ 
                          backgroundColor: '#ffffff', 
                          borderColor: '#E2E8F0', 
                          borderRadius: '8px', 
                          fontSize: '11px',
                          color: '#0F172A',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#1683FF" 
                        strokeWidth={2.5} 
                        fill="url(#adminTrendGrad)" 
                        dot={{ r: 4, fill: '#1683FF', stroke: '#ffffff', strokeWidth: 1.5 }}
                        activeDot={{ r: 5, fill: '#1683FF' }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Chart 2: Department Headcount */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-4">
                  Department Headcount
                </h2>

                <div className="space-y-2.5 pt-1">
                  {DEPARTMENT_HEADCOUNT.map((dept) => {
                    const pct = Math.round((dept.count / dept.max) * 100);
                    return (
                      <div key={dept.name} className="flex items-center gap-2.5 text-xs">
                        <span className="w-24 text-slate-700 font-medium text-[11px] truncate shrink-0">
                          {dept.name}
                        </span>
                        <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-[#1683FF] h-full rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-6 text-right font-bold text-slate-800 text-[11px] shrink-0">
                          {dept.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Calendar Widget (col-span-12 lg:col-span-4) */}
        <div className="lg:col-span-4">
          <DashboardCalendar role="SUPER_ADMIN" />
        </div>

      </div>

    </div>
  );
};
