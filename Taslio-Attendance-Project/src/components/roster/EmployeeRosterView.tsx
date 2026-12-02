import React, { useState, useMemo } from 'react';
import { 
  CalendarRange, 
  Clock, 
  Calendar, 
  Sun, 
  Moon, 
  Sunset, 
  Coffee, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ChevronLeft, 
  ChevronRight, 
  Info, 
  Building2, 
  HelpCircle,
  CalendarDays
} from 'lucide-react';
import { Employee, CompanyHoliday, RosterEntry, ShiftCode } from '../../types/hrms';
import { DEFAULT_SHIFTS, INITIAL_COMPANY_HOLIDAYS } from '../../data/rosterData';

interface EmployeeRosterViewProps {
  employee: Employee;
  rosterMap?: Record<string, RosterEntry>;
  holidays?: CompanyHoliday[];
}

type TabMode = 'weekly' | 'monthly' | 'holidays';

function formatDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getWeekDates(centerDate: Date): Date[] {
  const current = new Date(centerDate);
  const day = current.getDay();
  const diffToMonday = current.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(current.setDate(diffToMonday));

  const week: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const nextDay = new Date(monday);
    nextDay.setDate(monday.getDate() + i);
    week.push(nextDay);
  }
  return week;
}

export const EmployeeRosterView: React.FC<EmployeeRosterViewProps> = ({
  employee,
  rosterMap = {},
  holidays = INITIAL_COMPANY_HOLIDAYS
}) => {
  // Reference date: Wednesday, Oct 7, 2026
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2026, 9, 7));
  const [activeTab, setActiveTab] = useState<TabMode>('weekly');

  const formattedSelectedDate = useMemo(() => formatDate(selectedDate), [selectedDate]);
  const weekDates = useMemo(() => getWeekDates(selectedDate), [selectedDate]);
  const todayStr = '2026-10-07';

  // Helper to fetch entry for any date
  const getEntry = (dateStr: string): RosterEntry | undefined => {
    return rosterMap[`${employee.id}_${dateStr}`];
  };

  // Monthly stats for October 2026
  const monthStats = useMemo(() => {
    let workingDays = 0;
    let weekOffs = 0;
    let leaves = 0;
    let companyHolidays = 0;

    for (let d = 1; d <= 31; d++) {
      const dStr = `2026-10-${String(d).padStart(2, '0')}`;
      const entry = getEntry(dStr);
      if (entry?.status === 'HOLIDAY') companyHolidays++;
      else if (entry?.status === 'WEEK_OFF') weekOffs++;
      else if (entry?.status === 'LEAVE') leaves++;
      else if (entry?.status === 'WORKING') workingDays++;
      else {
        // Fallback calculation for standard days
        const curDate = new Date(`2026-10-${String(d).padStart(2, '0')}T00:00:00`);
        const day = curDate.getDay();
        if (day === 0 || day === 6) weekOffs++;
        else workingDays++;
      }
    }

    return {
      workingDays,
      weekOffs,
      leaves,
      companyHolidays,
      totalDays: 31
    };
  }, [employee.id, rosterMap]);

  // Upcoming holidays from reference date onwards
  const upcomingHolidays = useMemo(() => {
    return holidays
      .filter(h => h.date >= '2026-10-01')
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [holidays]);

  // Navigation handlers
  const handlePrev = () => {
    const next = new Date(selectedDate);
    if (activeTab === 'weekly') next.setDate(next.getDate() - 7);
    else next.setMonth(next.getMonth() - 1);
    setSelectedDate(next);
  };

  const handleNext = () => {
    const next = new Date(selectedDate);
    if (activeTab === 'weekly') next.setDate(next.getDate() + 7);
    else next.setMonth(next.getMonth() + 1);
    setSelectedDate(next);
  };

  const handleToday = () => {
    setSelectedDate(new Date(2026, 9, 7));
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-600/30">
            <CalendarRange className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">Roster</h1>
            </div>
          </div>
        </div>

        {/* Employee Info Badge */}
        <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 self-start md:self-auto">
          <img
            src={employee.avatar}
            alt={employee.name}
            className="w-9 h-9 rounded-full border border-slate-300 object-cover"
          />
          <div>
            <div className="text-xs font-bold text-slate-900">{employee.name}</div>
            <div className="text-[11px] text-slate-500 font-mono">
              {employee.id} • {employee.department}
            </div>
          </div>
        </div>
      </div>

      {/* Personal Telemetry Stats (October 2026) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Working Days</span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Sun className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">
            {monthStats.workingDays}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">Scheduled for October 2026</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Week Offs</span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
              <Coffee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">
            {monthStats.weekOffs}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">Saturdays & Sundays Off</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Company Holidays</span>
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-purple-700 mt-2">
            {monthStats.companyHolidays || 2}
          </div>
          <p className="text-[11px] text-purple-600 font-medium mt-0.5">Gandhi Jayanti & Dussehra</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Approved Leaves</span>
            <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">
            {monthStats.leaves}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">Availed this month</p>
        </div>
      </div>

      {/* Tabs & Navigation Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Navigation Tabs */}
        <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200/80">
          <button
            onClick={() => setActiveTab('weekly')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'weekly'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            My Weekly Schedule
          </button>
          <button
            onClick={() => setActiveTab('monthly')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'monthly'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly Calendar
          </button>
          <button
            onClick={() => setActiveTab('holidays')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'holidays'
                ? 'bg-white text-purple-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Company Holidays 2026
          </button>
        </div>

        {/* Date Navigator (for weekly & monthly tabs) */}
        {activeTab !== 'holidays' && (
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
              title="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleToday}
              className="px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
            >
              Current Week
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800">
              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
              <span>
                {activeTab === 'weekly' ? (
                  `${weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
                ) : (
                  selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
                )}
              </span>
            </div>
            <button
              onClick={handleNext}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
              title="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* TAB 1: MY WEEKLY SCHEDULE */}
      {activeTab === 'weekly' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {weekDates.map((d) => {
              const dStr = formatDate(d);
              const entry = getEntry(dStr);
              const isToday = dStr === '2026-10-07';
              const isWeekend = d.getDay() === 0 || d.getDay() === 6;
              const holiday = holidays.find(h => h.date === dStr);

              return (
                <div
                  key={dStr}
                  className={`p-4 rounded-2xl border transition-all ${
                    isToday
                      ? 'bg-indigo-50/70 border-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
                      : holiday
                      ? 'bg-purple-50/50 border-purple-200'
                      : isWeekend
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-white border-slate-200 shadow-2xs hover:shadow-xs'
                  }`}
                >
                  {/* Date & Day Header */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {d.toLocaleDateString('en-US', { weekday: 'short' })}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                      </div>
                    </div>
                    {isToday && (
                      <span className="text-[9px] font-black uppercase text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded">
                        Today
                      </span>
                    )}
                  </div>

                  {/* Shift Badge & Details */}
                  <div className="pt-3 space-y-2">
                    {holiday ? (
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
                          <Sparkles className="w-3 h-3 text-purple-600" />
                          Holiday
                        </span>
                        <div className="text-xs font-bold text-purple-900 mt-1">
                          {holiday.name}
                        </div>
                        <div className="text-[10px] text-purple-600 font-medium">
                          {holiday.type} Holiday
                        </div>
                      </div>
                    ) : entry?.status === 'WEEK_OFF' || (isWeekend && !entry) ? (
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 bg-slate-200 px-2 py-0.5 rounded-md">
                          <Coffee className="w-3 h-3" />
                          Week Off
                        </span>
                        <div className="text-xs font-bold text-slate-700 mt-1">
                          Scheduled Rest
                        </div>
                        <div className="text-[10px] text-slate-500">
                          No Shift Scheduled
                        </div>
                      </div>
                    ) : entry?.status === 'LEAVE' ? (
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md">
                          <AlertCircle className="w-3 h-3 text-rose-600" />
                          Leave ({entry.leaveType || 'CL'})
                        </span>
                        <div className="text-xs font-bold text-rose-900 mt-1">
                          Approved Leave
                        </div>
                        <div className="text-[10px] text-rose-600 truncate">
                          {entry.notes || 'Personal leave'}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-md">
                          <Sun className="w-3 h-3 text-blue-600" />
                          {entry?.shiftName || 'Day Shift'}
                        </span>
                        <div className="text-xs font-mono font-bold text-slate-900 mt-1">
                          {entry?.startTime || '09:30'} – {entry?.endTime || '18:30'}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          9 Hours • Standard Day
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Notice for Employee */}
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Need a shift adjustment or leave exchange?</span>
              <span className="ml-1 text-amber-800">
                Contact your Department Manager or HR Business Partner (Bhargavi, Lead HRBP) via the Regularization & Approvals portal at least 24 hours in advance.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MONTHLY CALENDAR */}
      {activeTab === 'monthly' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Monthly Schedule Overview — October 2026
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Working Shift
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> Week Off
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Company Holiday
              </span>
            </div>
          </div>

          {/* 31 Days Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
            {Array.from({ length: 31 }, (_, i) => i + 1).map((dayNum) => {
              const dStr = `2026-10-${String(dayNum).padStart(2, '0')}`;
              const d = new Date(dStr + 'T00:00:00');
              const entry = getEntry(dStr);
              const holiday = holidays.find(h => h.date === dStr);
              const dayOfWeek = d.getDay();
              const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
              const isToday = dayNum === 7;

              return (
                <div
                  key={dayNum}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isToday
                      ? 'bg-indigo-50 border-indigo-400 ring-2 ring-indigo-500/20'
                      : holiday
                      ? 'bg-purple-50/70 border-purple-200'
                      : isWeekend
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">{dayNum}</span>
                    <span className="text-[10px] text-slate-400">
                      {d.toLocaleDateString('en-US', { weekday: 'narrow' })}
                    </span>
                  </div>

                  <div className="mt-2">
                    {holiday ? (
                      <span className="text-[10px] font-bold text-purple-700 block truncate" title={holiday.name}>
                        {holiday.name}
                      </span>
                    ) : entry?.status === 'WEEK_OFF' || (isWeekend && !entry) ? (
                      <span className="text-[10px] font-bold text-slate-500 block">
                        Week Off
                      </span>
                    ) : entry?.status === 'LEAVE' ? (
                      <span className="text-[10px] font-bold text-rose-600 block">
                        Leave ({entry.leaveType || 'CL'})
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-blue-700 block">
                        09:30–18:30
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: OFFICIAL COMPANY HOLIDAYS 2026 */}
      {activeTab === 'holidays' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  Official Statutory & Festival Holiday Calendar 2026
                </h2>
              </div>
              <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-lg border border-purple-200">
                {holidays.length} Paid Holidays
              </span>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {holidays.map((hol) => {
                const holDate = new Date(hol.date + 'T00:00:00');
                const isPast = hol.date < todayStr;
                const isCurrent = hol.date === todayStr;

                return (
                  <div
                    key={hol.id}
                    className={`py-3.5 px-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      isCurrent
                        ? 'bg-purple-50/80 border border-purple-200'
                        : isPast
                        ? 'opacity-65 hover:opacity-100'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 text-purple-700 flex flex-col items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold uppercase">
                          {holDate.toLocaleDateString('en-US', { month: 'short' })}
                        </span>
                        <span className="text-base font-black leading-none">
                          {holDate.toLocaleDateString('en-US', { day: '2-digit' })}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          <span>{hol.name}</span>
                          {isCurrent && (
                            <span className="text-[10px] font-black text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                              Today
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {holDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric' })} • {hol.description || 'Declared Holiday'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${
                        hol.type === 'National'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : hol.type === 'Festival'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}>
                        {hol.type} Holiday
                      </span>
                      <span className="text-xs font-semibold text-slate-500 px-2 py-1 bg-slate-100 rounded-lg">
                        {isPast ? 'Past Holiday' : 'Paid Rest Day'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
