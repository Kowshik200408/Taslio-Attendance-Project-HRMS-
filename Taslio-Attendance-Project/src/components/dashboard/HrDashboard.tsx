import React from 'react';
import { 
  Users, 
  UserPlus, 
  UserMinus, 
  Calendar, 
  UserCheck 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip,
  LabelList
} from 'recharts';
import { DashboardMetricCard } from './DashboardMetricCard';
import { DashboardCalendar } from './DashboardCalendar';
import { ActiveTab } from '../layout/Sidebar';
import { Employee, AttendanceRecord } from '../../types/hrms';

interface HrDashboardProps {
  employees: Employee[];
  attendanceRecords: AttendanceRecord[];
  onNavigate: (tab: ActiveTab, filter?: string, dept?: string) => void;
  onOpenAddModal: () => void;
  onOpenLetterGenerator: (emp?: Employee) => void;
}

// Donut Chart data for Employee Composition
const COMPOSITION_DATA = [
  { name: 'Engineering', value: 42, color: '#1683FF' },
  { name: 'IT & Infra', value: 18, color: '#06B6D4' },
  { name: 'Accounts', value: 12, color: '#F59E0B' },
  { name: 'Operations', value: 10, color: '#A855F7' },
  { name: 'Sales & Mktg', value: 8, color: '#22C55E' },
  { name: 'Others', value: 10, color: '#94A3B8' },
];

// Bar Chart data for Leave Overview
const LEAVE_OVERVIEW_DATA = [
  { name: 'CL', count: 8, fill: '#1683FF' },
  { name: 'SL', count: 5, fill: '#06B6D4' },
  { name: 'PL', count: 4, fill: '#A855F7' },
  { name: 'ML', count: 2, fill: '#F59E0B' },
  { name: 'OD', count: 1, fill: '#22C55E' },
];

export const HrDashboard: React.FC<HrDashboardProps> = ({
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
          HR Dashboard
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

          {/* Charts Row: Employee Composition + Leave Overview (This Month) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Chart 1: Employee Composition (Donut) */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-2">
                  Employee Composition
                </h2>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  {/* Donut with center text */}
                  <div className="relative w-40 h-40 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={COMPOSITION_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={46}
                          outerRadius={68}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {COMPOSITION_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Donut Center Label */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xl font-bold text-slate-900 leading-tight">
                        {totalEmployeesCount}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        Employees
                      </span>
                    </div>
                  </div>

                  {/* Legend on right */}
                  <div className="space-y-1.5 text-xs flex-1 pl-2">
                    {COMPOSITION_DATA.map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-[11px]">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span 
                            className="w-2 h-2 rounded-full shrink-0" 
                            style={{ backgroundColor: item.color }} 
                          />
                          <span className="text-slate-600 truncate">{item.name}</span>
                        </div>
                        <span className="font-semibold text-slate-900 ml-2">
                          {item.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Chart 2: Leave Overview (This Month) (Bar Chart) */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-3">
                  Leave Overview (This Month)
                </h2>

                <div className="h-44 w-full pt-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                      data={LEAVE_OVERVIEW_DATA} 
                      margin={{ top: 20, right: 10, left: -25, bottom: 0 }}
                    >
                      <XAxis 
                        dataKey="name" 
                        stroke="#64748B" 
                        fontSize={11} 
                        tickLine={false} 
                        axisLine={false} 
                      />
                      <YAxis 
                        stroke="#64748B" 
                        fontSize={10} 
                        domain={[0, 10]}
                        ticks={[0, 2, 4, 6, 8, 10]}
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
                      <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                        <LabelList dataKey="count" position="top" fill="#334155" fontSize={11} fontWeight={600} />
                        {LEAVE_OVERVIEW_DATA.map((entry, index) => (
                          <Cell key={`bar-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Calendar Widget (col-span-12 lg:col-span-4) */}
        <div className="lg:col-span-4">
          <DashboardCalendar role="HR_ADMIN" />
        </div>

      </div>

    </div>
  );
};
