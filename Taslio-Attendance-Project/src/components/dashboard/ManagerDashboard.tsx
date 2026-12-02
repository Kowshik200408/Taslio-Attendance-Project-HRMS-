import React from 'react';
import { 
  Users, 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  ClipboardList 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';
import { DashboardMetricCard } from './DashboardMetricCard';
import { DashboardCalendar } from './DashboardCalendar';
import { ActiveTab } from '../layout/Sidebar';
import { RegularizationRequest } from '../../types/hrms';

interface ManagerDashboardProps {
  onNavigate: (tab: ActiveTab, filter?: string) => void;
  requests?: RegularizationRequest[];
  onAction?: (id: string, status: 'Approved' | 'Rejected') => void;
}

const PROJECT_STATUS_DATA = [
  { name: 'Completed', value: 43, count: 6, color: '#22C55E' },
  { name: 'Ongoing', value: 29, count: 4, color: '#1683FF' },
  { name: 'Incoming', value: 28, count: 4, color: '#F59E0B' },
];

const TASK_OVERVIEW_DATA = [
  { date: 'Jun 11', assigned: 10, inProgress: 6, completed: 4 },
  { date: 'Jun 12', assigned: 11, inProgress: 7, completed: 4 },
  { date: 'Jun 13', assigned: 12, inProgress: 8, completed: 5 },
  { date: 'Jun 14', assigned: 11, inProgress: 7, completed: 6 },
  { date: 'Jun 15', assigned: 13, inProgress: 8, completed: 5 },
  { date: 'Jun 16', assigned: 12, inProgress: 7, completed: 6 },
  { date: 'Jun 17', assigned: 14, inProgress: 9, completed: 7 },
];

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({
  onNavigate,
  requests = []
}) => {
  const pendingRequestsCount = requests.filter(r => r.status === 'Pending').length || 7;

  return (
    <div className="space-y-5 animate-fadeIn pb-12 font-sans bg-white">
      
      {/* 1. Dashboard Header */}
      <div>
        <h1 className="text-[22px] sm:text-2xl font-bold text-slate-900 tracking-tight">
          Manager Dashboard
        </h1>
      </div>

      {/* 2. Main 2-Column Responsive Layout: Left 8 cols, Right 4 cols */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Main Section (col-span-12 lg:col-span-8) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Top Metric Cards: 5 Cards in a Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            <DashboardMetricCard
              label="My Team"
              value={12}
              icon={Users}
              iconColor="#1683FF"
              onClick={() => onNavigate('attendance')}
            />
            <DashboardMetricCard
              label="Project Members"
              value={8}
              icon={Briefcase}
              iconColor="#22C55E"
              onClick={() => onNavigate('projects')}
            />
            <DashboardMetricCard
              label="Ongoing Projects"
              value={4}
              icon={Clock}
              iconColor="#F59E0B"
              onClick={() => onNavigate('projects')}
            />
            <DashboardMetricCard
              label="Completed"
              value={6}
              icon={CheckCircle2}
              iconColor="#22C55E"
              onClick={() => onNavigate('projects')}
            />
            <DashboardMetricCard
              label="Pending Tasks"
              value={pendingRequestsCount}
              icon={ClipboardList}
              iconColor="#FF5A5F"
              onClick={() => onNavigate('approvals')}
            />
          </div>

          {/* Charts Row: Project Status + Team Task Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Chart 1: Project Status (Donut) */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-2">
                  Project Status
                </h2>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  {/* Donut with center text */}
                  <div className="relative w-40 h-40 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={PROJECT_STATUS_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={46}
                          outerRadius={68}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {PROJECT_STATUS_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Donut Center Label */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xl font-bold text-slate-900 leading-tight">
                        14
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        Projects
                      </span>
                    </div>
                  </div>

                  {/* Legend on right */}
                  <div className="space-y-2 text-xs flex-1 pl-2">
                    {PROJECT_STATUS_DATA.map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-[11px]">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span 
                            className="w-2.5 h-2.5 rounded-full shrink-0" 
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

            {/* Chart 2: Team Task Overview (Multi-line chart) */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                    Team Task Overview
                  </h2>
                </div>

                {/* Line chart legend */}
                <div className="flex items-center gap-3 text-[10px] text-slate-600 mb-2 justify-end">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#1683FF]" /> Assigned
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#06B6D4]" /> In Progress
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E]" /> Completed
                  </span>
                </div>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart 
                      data={TASK_OVERVIEW_DATA} 
                      margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                    >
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
                        domain={[0, 16]}
                        ticks={[0, 4, 8, 12, 16]}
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
                      <Line 
                        type="monotone" 
                        dataKey="assigned" 
                        stroke="#1683FF" 
                        strokeWidth={2} 
                        dot={{ r: 3, fill: '#1683FF' }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="inProgress" 
                        stroke="#06B6D4" 
                        strokeWidth={2} 
                        dot={{ r: 3, fill: '#06B6D4' }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="completed" 
                        stroke="#22C55E" 
                        strokeWidth={2} 
                        dot={{ r: 3, fill: '#22C55E' }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Calendar Widget (col-span-12 lg:col-span-4) */}
        <div className="lg:col-span-4">
          <DashboardCalendar role="MANAGER" />
        </div>

      </div>

    </div>
  );
};
