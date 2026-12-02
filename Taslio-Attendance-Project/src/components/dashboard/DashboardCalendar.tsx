import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { UserRole } from '../../types/hrms';

interface CalendarEventItem {
  id: string;
  day: number;
  month: number; // 0-indexed (0 = Jan, 5 = Jun, 10 = Nov, etc.)
  title: string;
  type: 'EVENT' | 'HOLIDAY';
  roles?: UserRole[]; // If specified, only visible to these roles
}

interface DashboardCalendarProps {
  role?: UserRole;
  className?: string;
}

// Master Calendar Data: Configured with reference image events and corporate holidays
const MASTER_CALENDAR_ITEMS: CalendarEventItem[] = [
  // June items (as in reference image)
  { id: 'h-jun-1', day: 5, month: 5, title: 'World Environment Day', type: 'HOLIDAY' },
  { id: 'h-jun-2', day: 21, month: 5, title: 'International Yoga Day', type: 'HOLIDAY' },

  // Role-Specific Meetings for June 17 & 26 (as in reference image)
  { id: 'e-jun-admin-1', day: 17, month: 5, title: 'Admin Review Meeting', type: 'EVENT', roles: ['SUPER_ADMIN'] },
  { id: 'e-jun-admin-2', day: 26, month: 5, title: 'Project Checkpoint', type: 'EVENT', roles: ['SUPER_ADMIN'] },

  { id: 'e-jun-hr-1', day: 17, month: 5, title: 'HR Team Review', type: 'EVENT', roles: ['HR_ADMIN', 'HR_EXECUTIVE'] },
  { id: 'e-jun-hr-2', day: 26, month: 5, title: 'Yoga Day - HR', type: 'EVENT', roles: ['HR_ADMIN', 'HR_EXECUTIVE'] },

  { id: 'e-jun-mgr-1', day: 17, month: 5, title: 'Sprint Review', type: 'EVENT', roles: ['MANAGER'] },

  { id: 'e-jun-fin-1', day: 17, month: 5, title: 'Accounts Budget Review', type: 'EVENT', roles: ['FINANCE'] },

  { id: 'e-jun-emp-1', day: 17, month: 5, title: 'Team Review – Dev Team', type: 'EVENT', roles: ['EMPLOYEE'] },

  // November (Current Month in session)
  { id: 'h-nov-1', day: 8, month: 10, title: 'Diwali / Deepavali', type: 'HOLIDAY' },
  { id: 'h-nov-2', day: 15, month: 10, title: 'Corporate Foundation Day', type: 'HOLIDAY' },

  { id: 'e-nov-admin-1', day: 17, month: 10, title: 'Admin Review Meeting', type: 'EVENT', roles: ['SUPER_ADMIN'] },
  { id: 'e-nov-admin-2', day: 26, month: 10, title: 'Project Checkpoint', type: 'EVENT', roles: ['SUPER_ADMIN'] },

  { id: 'e-nov-hr-1', day: 17, month: 10, title: 'HR Team Review', type: 'EVENT', roles: ['HR_ADMIN', 'HR_EXECUTIVE'] },
  { id: 'e-nov-hr-2', day: 26, month: 10, title: 'Workforce Welfare Review', type: 'EVENT', roles: ['HR_ADMIN', 'HR_EXECUTIVE'] },

  { id: 'e-nov-mgr-1', day: 17, month: 10, title: 'Sprint Review', type: 'EVENT', roles: ['MANAGER'] },

  { id: 'e-nov-fin-1', day: 17, month: 10, title: 'Accounts Budget Review', type: 'EVENT', roles: ['FINANCE'] },

  { id: 'e-nov-emp-1', day: 17, month: 10, title: 'Team Review – Dev Team', type: 'EVENT', roles: ['EMPLOYEE'] },

  // Recurring / Fallback Monthly Events & Holidays for year-round navigation
  // January
  { id: 'h-jan-1', day: 1, month: 0, title: 'New Year Day', type: 'HOLIDAY' },
  { id: 'h-jan-2', day: 26, month: 0, title: 'Republic Day', type: 'HOLIDAY' },

  // March
  { id: 'h-mar-1', day: 4, month: 2, title: 'Holi Festival', type: 'HOLIDAY' },
  { id: 'h-mar-2', day: 20, month: 2, title: 'Eid-ul-Fitr', type: 'HOLIDAY' },

  // August
  { id: 'h-aug-1', day: 15, month: 7, title: 'Independence Day', type: 'HOLIDAY' },

  // October
  { id: 'h-oct-1', day: 2, month: 9, title: 'Mahatma Gandhi Jayanti', type: 'HOLIDAY' },
  { id: 'h-oct-2', day: 20, month: 9, title: 'Dussehra / Vijaya Dashami', type: 'HOLIDAY' },

  // December
  { id: 'h-dec-1', day: 25, month: 11, title: 'Christmas Day', type: 'HOLIDAY' },
];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const SHORT_MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const DashboardCalendar: React.FC<DashboardCalendarProps> = ({
  role = 'SUPER_ADMIN',
  className = ''
}) => {
  // Real active current date
  const [today, setToday] = useState(() => new Date());

  // Interactive calendar view (defaults to today's active month & year)
  const [currentDate, setCurrentDate] = useState(() => new Date());

  // Automatically update the highlighted date at midnight using local timezone
  useEffect(() => {
    const checkMidnight = () => {
      const now = new Date();
      if (
        now.getDate() !== today.getDate() ||
        now.getMonth() !== today.getMonth() ||
        now.getFullYear() !== today.getFullYear()
      ) {
        setToday(now);
      }
    };
    const intervalTimer = setInterval(checkMidnight, 60000);
    return () => clearInterval(intervalTimer);
  }, [today]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Calendar matrix calculations
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 = Sun, 1 = Mon ...
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Filter items applicable to this month and role
  const monthItems = MASTER_CALENDAR_ITEMS.filter(item => {
    if (item.month !== month) return false;
    if (item.type === 'EVENT' && item.roles && !item.roles.includes(role)) {
      return false;
    }
    return true;
  });

  // Map of days to holiday / event
  const holidayDays = new Set(monthItems.filter(i => i.type === 'HOLIDAY').map(i => i.day));
  const eventDays = new Set(monthItems.filter(i => i.type === 'EVENT').map(i => i.day));

  // Separate lists for the bottom sections
  const eventsList = monthItems.filter(i => i.type === 'EVENT');
  const holidaysList = monthItems.filter(i => i.type === 'HOLIDAY');

  const shortMonth = SHORT_MONTH_NAMES[month];

  return (
    <div className={`bg-white rounded-xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs font-sans ${className}`}>
      
      {/* 1. Calendar Header: Month Year + Prev/Next Arrows */}
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
          {MONTH_NAMES[month]} {year}
        </h2>
        <div className="flex items-center gap-1 text-slate-600">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-1 rounded-lg hover:bg-slate-100 transition cursor-pointer text-slate-500 hover:text-slate-900"
            title="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1 rounded-lg hover:bg-slate-100 transition cursor-pointer text-slate-500 hover:text-slate-900"
            title="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Weekday Headers: Sun Mon Tue Wed Thu Fri Sat */}
      <div className="grid grid-cols-7 gap-1 text-center mb-1">
        {WEEKDAYS.map(day => (
          <div key={day} className="text-[11px] font-semibold text-slate-500 py-1">
            {day}
          </div>
        ))}
      </div>

      {/* 3. Dates Grid with Soft Green and Blue Circles + Current Working Day Outline */}
      <div className="grid grid-cols-7 gap-y-1.5 gap-x-1 text-center text-xs">
        {/* Leading empty spaces */}
        {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
          <div key={`empty-${idx}`} className="h-7 w-7" />
        ))}

        {/* Month Days */}
        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const dayNum = idx + 1;
          const isHoliday = holidayDays.has(dayNum);
          const isEvent = eventDays.has(dayNum);
          const isToday = (
            today.getDate() === dayNum &&
            today.getMonth() === month &&
            today.getFullYear() === year
          );

          // Background styling rule:
          // Green transparent circle for holiday: rgba(34, 197, 94, 0.22)
          // Blue transparent circle for event: rgba(22, 131, 255, 0.22)
          // Light-blue transparent circle for Today: rgba(22, 131, 255, 0.15)
          let bgColor: string | undefined = undefined;
          if (isHoliday) {
            bgColor = 'rgba(34, 197, 94, 0.22)';
          } else if (isEvent) {
            bgColor = 'rgba(22, 131, 255, 0.22)';
          } else if (isToday) {
            bgColor = 'rgba(22, 131, 255, 0.15)';
          }

          // Outline styling rule:
          // Today: 1.5px solid #1683FF
          const outlineStyle = isToday ? '1.5px solid #1683FF' : undefined;

          return (
            <div key={`day-${dayNum}`} className="flex items-center justify-center">
              <span
                style={{
                  backgroundColor: bgColor,
                  border: outlineStyle
                }}
                className={`h-7 w-7 rounded-full flex items-center justify-center text-[12px] transition select-none ${
                  isToday 
                    ? 'font-bold text-slate-900 shadow-xs' 
                    : (isHoliday || isEvent) 
                    ? 'font-semibold text-slate-900' 
                    : 'text-slate-800 hover:bg-slate-100/70'
                }`}
                title={
                  isToday 
                    ? `Today (${dayNum} ${shortMonth})${isHoliday ? ' • Holiday' : ''}${isEvent ? ' • Meeting' : ''}`
                    : undefined
                }
              >
                {dayNum}
              </span>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-slate-100" />

      {/* 4. Events Section (Role Based) */}
      <div className="space-y-2 mb-4">
        <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
          Events
        </h3>
        {eventsList.length === 0 ? (
          <p className="text-[11px] text-slate-400 italic py-1">No scheduled meetings for this month.</p>
        ) : (
          eventsList.map(evt => (
            <div
              key={evt.id}
              style={{ backgroundColor: 'rgba(22, 131, 255, 0.10)' }}
              className="rounded-md border-l-[3px] border-[#1683FF] px-2.5 py-1.5 flex items-center gap-2 text-xs transition hover:opacity-95"
            >
              <span className="font-semibold text-slate-900 text-[11px] whitespace-nowrap min-w-[42px]">
                {shortMonth} {String(evt.day).padStart(2, '0')}
              </span>
              <span className="text-slate-900 font-medium text-[11px] truncate">
                {evt.title}
              </span>
            </div>
          ))
        )}
      </div>

      {/* 5. Holidays Section */}
      <div className="space-y-2">
        <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
          Holidays
        </h3>
        {holidaysList.length === 0 ? (
          <p className="text-[11px] text-slate-400 italic py-1">No holidays listed for this month.</p>
        ) : (
          holidaysList.map(hol => (
            <div
              key={hol.id}
              style={{ backgroundColor: 'rgba(34, 197, 94, 0.10)' }}
              className="rounded-md border-l-[3px] border-[#22C55E] px-2.5 py-1.5 flex items-center gap-2 text-xs transition hover:opacity-95"
            >
              <span className="font-semibold text-slate-900 text-[11px] whitespace-nowrap min-w-[42px]">
                {shortMonth} {String(hol.day).padStart(2, '0')}
              </span>
              <span className="text-slate-900 font-medium text-[11px] truncate">
                {hol.title}
              </span>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
