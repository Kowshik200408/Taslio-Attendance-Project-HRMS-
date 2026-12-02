import { ShiftDefinition, CompanyHoliday, RosterEntry, Employee } from '../types/hrms';

export const DEFAULT_SHIFTS: ShiftDefinition[] = [
  {
    id: 'DAY',
    name: 'Day Shift',
    code: 'DAY',
    startTime: '09:30',
    endTime: '18:30',
    durationHours: 9,
    description: 'Standard day operations (09:30 AM – 06:30 PM)',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    cellClass: 'bg-blue-50/70 border-blue-200 text-blue-800 hover:bg-blue-100',
  },
  {
    id: 'AFTERNOON',
    name: 'Afternoon Shift',
    code: 'AFT',
    startTime: '14:00',
    endTime: '23:00',
    durationHours: 9,
    description: 'Mid-day / Afternoon coverage (02:00 PM – 11:00 PM)',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    cellClass: 'bg-amber-50/70 border-amber-200 text-amber-800 hover:bg-amber-100',
  },
  {
    id: 'NIGHT',
    name: 'Night Shift',
    code: 'NGT',
    startTime: '21:00',
    endTime: '06:00',
    durationHours: 9,
    description: 'Overnight critical operations (09:00 PM – 06:00 AM)',
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
    cellClass: 'bg-purple-50/70 border-purple-200 text-purple-800 hover:bg-purple-100',
  },
  {
    id: 'GENERAL',
    name: 'General Shift',
    code: 'GEN',
    startTime: '10:00',
    endTime: '19:00',
    durationHours: 9,
    description: 'Corporate business hours (10:00 AM – 07:00 PM)',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    cellClass: 'bg-emerald-50/70 border-emerald-200 text-emerald-800 hover:bg-emerald-100',
  },
  {
    id: 'FLEXI',
    name: 'Flexible Shift',
    code: 'FLX',
    startTime: 'Flexible',
    endTime: 'Flexible',
    durationHours: 8,
    description: 'Remote / Flexi working hours (8 Hours completed)',
    badgeClass: 'bg-slate-50 text-slate-700 border-slate-200',
    cellClass: 'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-slate-100',
  },
];

export const INITIAL_COMPANY_HOLIDAYS: CompanyHoliday[] = [
  {
    id: 'HOL-2026-001',
    date: '2026-01-01',
    name: 'New Year Day',
    type: 'National',
    description: 'Celebration of New Year 2026',
  },
  {
    id: 'HOL-2026-002',
    date: '2026-01-26',
    name: 'Republic Day',
    type: 'National',
    description: 'National holiday celebrating Constitution of India',
  },
  {
    id: 'HOL-2026-003',
    date: '2026-03-04',
    name: 'Holi Festival',
    type: 'Festival',
    description: 'Festival of colors',
  },
  {
    id: 'HOL-2026-004',
    date: '2026-03-20',
    name: 'Eid-ul-Fitr',
    type: 'Festival',
    description: 'Celebration of Eid',
  },
  {
    id: 'HOL-2026-005',
    date: '2026-04-14',
    name: 'Dr. Ambedkar Jayanti',
    type: 'National',
    description: 'National holiday honoring Dr. B.R. Ambedkar',
  },
  {
    id: 'HOL-2026-006',
    date: '2026-05-01',
    name: 'Labour Day / May Day',
    type: 'National',
    description: 'International Workers Day',
  },
  {
    id: 'HOL-2026-007',
    date: '2026-08-15',
    name: 'Independence Day',
    type: 'National',
    description: 'Indian Independence Day',
  },
  {
    id: 'HOL-2026-008',
    date: '2026-10-02',
    name: 'Mahatma Gandhi Jayanti',
    type: 'National',
    description: 'Birth anniversary of Mahatma Gandhi',
  },
  {
    id: 'HOL-2026-009',
    date: '2026-10-20',
    name: 'Dussehra / Vijaya Dashami',
    type: 'Festival',
    description: 'Dussehra festival celebration',
  },
  {
    id: 'HOL-2026-010',
    date: '2026-11-08',
    name: 'Diwali / Deepavali',
    type: 'Festival',
    description: 'Festival of Lights',
  },
  {
    id: 'HOL-2026-011',
    date: '2026-12-25',
    name: 'Christmas Day',
    type: 'National',
    description: 'Christmas celebration',
  },
];

/**
 * Generates an initial realistic Roster schedule for a list of employees across given dates.
 * Follows real-world business logic:
 * - Holidays from holiday calendar are marked as 'HOLIDAY'
 * - Saturdays & Sundays are marked as 'WEEK_OFF'
 * - 24/7 departments (IT, Ops) have afternoon/night rotations
 * - Random sample leaves (CL, SL) for realistic telemetry
 * HR has 100% full authority to edit or reassign any of these entries.
 */
export function generateInitialRosterEntries(
  employees: Employee[],
  holidays: CompanyHoliday[],
  dates: string[] // Array of YYYY-MM-DD
): Record<string, RosterEntry> {
  const holidayMap = new Map(holidays.map(h => [h.date, h]));
  const rosterMap: Record<string, RosterEntry> = {};

  employees.forEach((emp, empIdx) => {
    dates.forEach((dateStr) => {
      const key = `${emp.id}_${dateStr}`;
      const holiday = holidayMap.get(dateStr);

      const d = new Date(dateStr + 'T00:00:00');
      const dayOfWeek = d.getDay(); // 0 is Sunday, 6 is Saturday

      // 1. Check if it's a declared company holiday
      if (holiday) {
        rosterMap[key] = {
          id: `ROST-${dateStr}-${emp.id}`,
          employeeId: emp.id,
          employeeName: emp.name,
          department: emp.department,
          designation: emp.designation,
          date: dateStr,
          shiftCode: 'DAY',
          status: 'HOLIDAY',
          shiftName: 'Holiday',
          startTime: '-',
          endTime: '-',
          holidayName: holiday.name,
          notes: `${holiday.name} (${holiday.type} Holiday)`,
          updatedBy: 'Bhargavi (Lead HRBP)',
          updatedAt: new Date().toISOString(),
        };
        return;
      }

      // 2. Check Weekend / Week-Off
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        rosterMap[key] = {
          id: `ROST-${dateStr}-${emp.id}`,
          employeeId: emp.id,
          employeeName: emp.name,
          department: emp.department,
          designation: emp.designation,
          date: dateStr,
          shiftCode: 'DAY',
          status: 'WEEK_OFF',
          shiftName: 'Week Off',
          startTime: '-',
          endTime: '-',
          notes: dayOfWeek === 0 ? 'Sunday Scheduled Off' : 'Saturday Scheduled Off',
          updatedBy: 'Bhargavi (Lead HRBP)',
          updatedAt: new Date().toISOString(),
        };
        return;
      }

      // 3. Occasional sample leaves (approx 5% distribution)
      const pseudoRandom = (empIdx * 17 + d.getDate() * 7) % 100;
      if (pseudoRandom < 4) {
        rosterMap[key] = {
          id: `ROST-${dateStr}-${emp.id}`,
          employeeId: emp.id,
          employeeName: emp.name,
          department: emp.department,
          designation: emp.designation,
          date: dateStr,
          shiftCode: 'DAY',
          status: 'LEAVE',
          shiftName: 'Casual Leave (CL)',
          startTime: '-',
          endTime: '-',
          leaveType: 'CL',
          notes: 'Pre-approved Personal Leave',
          updatedBy: 'Bhargavi (Lead HRBP)',
          updatedAt: new Date().toISOString(),
        };
        return;
      } else if (pseudoRandom === 5) {
        rosterMap[key] = {
          id: `ROST-${dateStr}-${emp.id}`,
          employeeId: emp.id,
          employeeName: emp.name,
          department: emp.department,
          designation: emp.designation,
          date: dateStr,
          shiftCode: 'DAY',
          status: 'LEAVE',
          shiftName: 'Sick Leave (SL)',
          startTime: '-',
          endTime: '-',
          leaveType: 'SL',
          notes: 'Medical rest leave approved by HR',
          updatedBy: 'Bhargavi (Lead HRBP)',
          updatedAt: new Date().toISOString(),
        };
        return;
      }

      // 4. Working Shifts based on department
      let shiftCode: 'DAY' | 'AFTERNOON' | 'NIGHT' | 'GENERAL' = 'DAY';
      if (emp.department === 'IT & Infrastructure') {
        const mod = (empIdx + d.getDate()) % 10;
        if (mod < 5) shiftCode = 'DAY';
        else if (mod < 8) shiftCode = 'AFTERNOON';
        else shiftCode = 'NIGHT';
      } else if (emp.department === 'Operations & Logistics') {
        const mod = (empIdx + d.getDate()) % 8;
        if (mod < 6) shiftCode = 'DAY';
        else shiftCode = 'AFTERNOON';
      } else if (emp.department === 'Engineering') {
        shiftCode = empIdx % 5 === 0 ? 'GENERAL' : 'DAY';
      } else {
        shiftCode = 'DAY';
      }

      const shiftDef = DEFAULT_SHIFTS.find(s => s.id === shiftCode) || DEFAULT_SHIFTS[0];

      rosterMap[key] = {
        id: `ROST-${dateStr}-${emp.id}`,
        employeeId: emp.id,
        employeeName: emp.name,
        department: emp.department,
        designation: emp.designation,
        date: dateStr,
        shiftCode: shiftDef.id,
        status: 'WORKING',
        shiftName: shiftDef.name,
        startTime: shiftDef.startTime,
        endTime: shiftDef.endTime,
        notes: `Regular scheduled ${shiftDef.name}`,
        updatedBy: 'Bhargavi (Lead HRBP)',
        updatedAt: new Date().toISOString(),
      };
    });
  });

  return rosterMap;
}
