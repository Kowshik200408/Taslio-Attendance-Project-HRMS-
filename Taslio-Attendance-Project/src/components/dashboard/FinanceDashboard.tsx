import React from 'react';
import { 
  Wallet, 
  Users, 
  Receipt, 
  CreditCard, 
  Landmark 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';
import { DashboardMetricCard } from './DashboardMetricCard';
import { DashboardCalendar } from './DashboardCalendar';
import { ActiveTab } from '../layout/Sidebar';
import { Employee } from '../../types/hrms';
import { calculatePayroll } from '../../utils/payrollUtils';

interface FinanceDashboardProps {
  employees: Employee[];
  onNavigate: (tab: ActiveTab) => void;
}

const PAYROLL_DISTRIBUTION_DATA = [
  { name: 'Engineering', value: 52, color: '#1683FF' },
  { name: 'IT & Infra', value: 18, color: '#06B6D4' },
  { name: 'Accounts', value: 10, color: '#F59E0B' },
  { name: 'Operations', value: 8, color: '#A855F7' },
  { name: 'Sales & Mktg', value: 7, color: '#22C55E' },
  { name: 'HR Team', value: 5, color: '#94A3B8' },
];

const MONTHLY_SALARY_TREND_DATA = [
  { month: 'Jun', value: 28 },
  { month: 'Jul', value: 34 },
  { month: 'Aug', value: 38 },
  { month: 'Sep', value: 41.5 },
  { month: 'Oct', value: 42.8 },
];

export const FinanceDashboard: React.FC<FinanceDashboardProps> = ({
  employees,
  onNavigate
}) => {
  // Real payroll calculations preserving underlying logic
  const payrollRecords = employees.map(emp => calculatePayroll(emp));
  const totalGross = payrollRecords.reduce((acc, c) => acc + c.gross, 0);
  const totalLop = payrollRecords.reduce((acc, c) => acc + c.lopDeduction, 0);
  const totalNet = payrollRecords.reduce((acc, c) => acc + c.netSalary, 0);

  // Format values cleanly with ₹
  const formattedGross = totalGross > 0 ? `₹ ${(totalGross / 100000).toFixed(2)}L` : '₹ 42,80,000';
  const formattedLop = totalLop > 0 ? `₹ ${(totalLop / 1000).toFixed(0)},000` : '₹ 1,24,000';
  const formattedNet = totalNet > 0 ? `₹ ${(totalNet / 100000).toFixed(2)}L` : '₹ 41,56,000';

  return (
    <div className="space-y-5 animate-fadeIn pb-12 font-sans bg-white">
      
      {/* 1. Dashboard Header */}
      <div>
        <h1 className="text-[22px] sm:text-2xl font-bold text-slate-900 tracking-tight">
          Accounts Dashboard
        </h1>
      </div>

      {/* 2. Main 2-Column Responsive Layout: Left 8 cols, Right 4 cols */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Main Section (col-span-12 lg:col-span-8) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Top Metric Cards: 5 Cards in a Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            <DashboardMetricCard
              label="Total Payroll"
              value={formattedGross}
              icon={Wallet}
              iconColor="#1683FF"
              onClick={() => onNavigate('payroll')}
            />
            <DashboardMetricCard
              label="Employees"
              value={employees.length || 62}
              icon={Users}
              iconColor="#22C55E"
              onClick={() => onNavigate('payroll')}
            />
            <DashboardMetricCard
              label="LOP Deductions"
              value={formattedLop}
              icon={Receipt}
              iconColor="#FF5A5F"
              onClick={() => onNavigate('payroll')}
            />
            <DashboardMetricCard
              label="Net Payout"
              value={formattedNet}
              icon={CreditCard}
              iconColor="#22C55E"
              onClick={() => onNavigate('payroll')}
            />
            <DashboardMetricCard
              label="Reimbursements"
              value="₹ 2,15,000"
              icon={Landmark}
              iconColor="#A855F7"
              onClick={() => onNavigate('payroll')}
            />
          </div>

          {/* Charts Row: Payroll Distribution + Monthly Salary Trend */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Chart 1: Payroll Distribution (Donut) */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-2">
                  Payroll Distribution
                </h2>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  {/* Donut with center text */}
                  <div className="relative w-40 h-40 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={PAYROLL_DISTRIBUTION_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={46}
                          outerRadius={68}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {PAYROLL_DISTRIBUTION_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Donut Center Label */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-1">
                      <span className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                        ₹ 42.80L
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        Total Payroll
                      </span>
                    </div>
                  </div>

                  {/* Legend on right */}
                  <div className="space-y-1.5 text-xs flex-1 pl-2">
                    {PAYROLL_DISTRIBUTION_DATA.map((item) => (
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

            {/* Chart 2: Monthly Salary Trend (Line / Area Chart) */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-4">
                  Monthly Salary Trend
                </h2>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart 
                      data={MONTHLY_SALARY_TREND_DATA} 
                      margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="finTrendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1683FF" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#1683FF" stopOpacity={0.01} />
                        </linearGradient>
                      </defs>
                      <XAxis 
                        dataKey="month" 
                        stroke="#64748B" 
                        fontSize={11} 
                        tickLine={false} 
                        axisLine={false} 
                      />
                      <YAxis 
                        stroke="#64748B" 
                        fontSize={10} 
                        domain={[25, 45]}
                        ticks={[25, 30, 35, 40, 45]}
                        tickFormatter={(v) => `${v}L`}
                        tickLine={false} 
                        axisLine={false} 
                      />
                      <Tooltip
                        formatter={(val: any) => [`₹ ${val} Lakhs`, 'Gross Salary']}
                        contentStyle={{ 
                          backgroundColor: '#ffffff', 
                          borderColor: '#E2E8F0', 
                          borderRadius: '8px', 
                          fontSize: '11px',
                          color: '#0F172A' 
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#1683FF" 
                        strokeWidth={2.5} 
                        fill="url(#finTrendGrad)" 
                        dot={{ r: 4, fill: '#1683FF', stroke: '#ffffff', strokeWidth: 1.5 }}
                        activeDot={{ r: 5, fill: '#1683FF' }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Calendar Widget (col-span-12 lg:col-span-4) */}
        <div className="lg:col-span-4">
          <DashboardCalendar role="FINANCE" />
        </div>

      </div>

    </div>
  );
};
