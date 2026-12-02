import React, { useState, useMemo } from 'react';
import { 
  CalendarRange, 
  Clock, 
  Users, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Sun, 
  Moon, 
  Sunset, 
  Coffee, 
  Calendar, 
  Check, 
  X, 
  Edit3, 
  Sparkles, 
  Briefcase, 
  AlertCircle, 
  Building2, 
  Layers, 
  FileSpreadsheet,
  CheckCircle2,
  HelpCircle,
  Info
} from 'lucide-react';
import { Employee, UserRole, RosterEntry, ShiftCode, RosterStatusCode, CompanyHoliday } from '../../types/hrms';
import { DEFAULT_SHIFTS, INITIAL_COMPANY_HOLIDAYS, generateInitialRosterEntries } from '../../data/rosterData';
import { DEPARTMENTS } from '../../data/mockData';

interface RosterViewProps {
  employees: Employee[];
  currentRole: UserRole;
  onLogAudit?: (action: string, details: string) => void;
  rosterMap?: Record<string, RosterEntry>;
  setRosterMap?: React.Dispatch<React.SetStateAction<Record<string, RosterEntry>>>;
  holidays?: CompanyHoliday[];
  setHolidays?: React.Dispatch<React.SetStateAction<CompanyHoliday[]>>;
}

type ViewMode = 'weekly' | 'daily' | 'monthly';

// Helper to format date to YYYY-MM-DD
function formatDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Helper to get week dates starting from Monday
function getWeekDates(centerDate: Date): Date[] {
  const current = new Date(centerDate);
  const day = current.getDay();
  // In JS, 0 is Sunday, 1 is Monday ... 6 is Saturday
  // We want Monday as the first day:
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

export const RosterView: React.FC<RosterViewProps> = ({
  employees,
  currentRole,
  onLogAudit,
  rosterMap: externalRosterMap,
  setRosterMap: externalSetRosterMap,
  holidays: externalHolidays,
  setHolidays: externalSetHolidays
}) => {
  // Anchored to reference October 2026 week (Wednesday, Oct 7, 2026)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2026, 9, 7)); // Oct 7, 2026
  const [viewMode, setViewMode] = useState<ViewMode>('weekly');

  // Search & Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedShiftFilter, setSelectedShiftFilter] = useState('All');

  // Company Holidays List (HR can add more)
  const [internalHolidays, internalSetHolidays] = useState<CompanyHoliday[]>(INITIAL_COMPANY_HOLIDAYS);
  const holidays = externalHolidays || internalHolidays;
  const setHolidays = externalSetHolidays || internalSetHolidays;

  // Generate range of dates around Oct 2026 (Sept 20 to Nov 15) for complete coverage
  const initialDates = useMemo(() => {
    const dates: string[] = [];
    const start = new Date(2026, 8, 20); // Sept 20
    for (let i = 0; i < 60; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      dates.push(formatDate(d));
    }
    return dates;
  }, []);

  // Primary Roster state: Record<`${employeeId}_${date}`, RosterEntry>
  // Fully persistent in memory & structured for direct REST API / DB updates
  const [internalRosterMap, internalSetRosterMap] = useState<Record<string, RosterEntry>>(() => {
    return generateInitialRosterEntries(employees, INITIAL_COMPANY_HOLIDAYS, initialDates);
  });
  const rosterMap = externalRosterMap || internalRosterMap;
  const setRosterMap = externalSetRosterMap || internalSetRosterMap;

  // Notifications / Toast
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  // Modal States
  // 1. Single Cell Edit Modal
  const [editingEntry, setEditingEntry] = useState<{
    employee: Employee;
    date: string;
    entry?: RosterEntry;
  } | null>(null);

  const [modalShiftCode, setModalShiftCode] = useState<ShiftCode>('DAY');
  const [modalStatus, setModalStatus] = useState<RosterStatusCode>('WORKING');
  const [modalLeaveType, setModalLeaveType] = useState<'CL' | 'SL' | 'PL' | 'LWP'>('CL');
  const [modalHolidayName, setModalHolidayName] = useState('');
  const [modalNotes, setModalNotes] = useState('');

  // 2. Bulk Shift Assign Modal
  const [isBulkAssignOpen, setIsBulkAssignOpen] = useState(false);
  const [bulkDepartment, setBulkDepartment] = useState('All');
  const [bulkStartDate, setBulkStartDate] = useState('2026-10-05');
  const [bulkEndDate, setBulkEndDate] = useState('2026-10-11');
  const [bulkShiftCode, setBulkShiftCode] = useState<ShiftCode>('DAY');
  const [bulkActionType, setBulkActionType] = useState<'SHIFT' | 'WEEK_OFF'>('SHIFT');

  // 3. Declare Holiday Modal (Supports Single Day and Multi-Day Festival Ranges)
  const [isHolidayModalOpen, setIsHolidayModalOpen] = useState(false);
  const [holidayDurationMode, setHolidayDurationMode] = useState<'single' | 'range'>('single');
  const [newHolidayDate, setNewHolidayDate] = useState('2026-10-20');
  const [newHolidayStartDate, setNewHolidayStartDate] = useState('2026-10-20');
  const [newHolidayEndDate, setNewHolidayEndDate] = useState('2026-10-22');
  const [newHolidayName, setNewHolidayName] = useState('');
  const [newHolidayType, setNewHolidayType] = useState<'National' | 'Festival' | 'Company'>('Festival');
  const [newHolidayDesc, setNewHolidayDesc] = useState('');

  // Computes all dates in the selected range for multi-day festival declaration
  const selectedHolidayDates = useMemo(() => {
    if (holidayDurationMode === 'single') {
      return [newHolidayDate];
    }
    const dates: string[] = [];
    try {
      const start = new Date(newHolidayStartDate);
      const end = new Date(newHolidayEndDate);
      if (isNaN(start.getTime()) || isNaN(end.getTime())) return [newHolidayStartDate];
      if (start > end) return [newHolidayStartDate];
      const cur = new Date(start);
      let safetyCount = 0;
      while (cur <= end && safetyCount < 30) {
        const y = cur.getFullYear();
        const m = String(cur.getMonth() + 1).padStart(2, '0');
        const d = String(cur.getDate()).padStart(2, '0');
        dates.push(`${y}-${m}-${d}`);
        cur.setDate(cur.getDate() + 1);
        safetyCount++;
      }
    } catch {
      return [newHolidayStartDate];
    }
    return dates.length > 0 ? dates : [newHolidayStartDate];
  }, [holidayDurationMode, newHolidayDate, newHolidayStartDate, newHolidayEndDate]);

  const handleSetQuickRange = (days: number) => {
    const start = new Date(newHolidayStartDate);
    if (!isNaN(start.getTime())) {
      const end = new Date(start);
      end.setDate(start.getDate() + (days - 1));
      const y = end.getFullYear();
      const m = String(end.getMonth() + 1).padStart(2, '0');
      const d = String(end.getDate()).padStart(2, '0');
      setNewHolidayEndDate(`${y}-${m}-${d}`);
    }
  };

  // Current Week calculation
  const weekDates = useMemo(() => getWeekDates(selectedDate), [selectedDate]);
  const formattedSelectedDate = useMemo(() => formatDate(selectedDate), [selectedDate]);

  // Filtered employees
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = 
        emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.designation.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDept = selectedDepartment === 'All' || emp.department === selectedDepartment;

      if (!matchesSearch || !matchesDept) return false;

      if (selectedShiftFilter !== 'All') {
        // Check if employee has that shift on selected date
        const key = `${emp.id}_${formattedSelectedDate}`;
        const entry = rosterMap[key];
        if (selectedShiftFilter === 'WEEK_OFF') return entry?.status === 'WEEK_OFF';
        if (selectedShiftFilter === 'LEAVE') return entry?.status === 'LEAVE';
        if (selectedShiftFilter === 'HOLIDAY') return entry?.status === 'HOLIDAY';
        return entry?.status === 'WORKING' && entry?.shiftCode === selectedShiftFilter;
      }

      return true;
    });
  }, [employees, searchQuery, selectedDepartment, selectedShiftFilter, formattedSelectedDate, rosterMap]);

  // Telemetry statistics dynamically computed for active view mode (Daily, Weekly, Monthly)
  const telemetry = useMemo(() => {
    let dayCount = 0;
    let afternoonCount = 0;
    let nightCount = 0;
    let generalCount = 0;
    let weekOffCount = 0;
    let leaveCount = 0;
    let holidayCount = 0;

    const targetDates: string[] = [];
    if (viewMode === 'daily') {
      targetDates.push(formattedSelectedDate);
    } else if (viewMode === 'weekly') {
      weekDates.forEach(d => targetDates.push(formatDate(d)));
    } else {
      // Monthly view: all days in selected month
      const yr = selectedDate.getFullYear();
      const mo = selectedDate.getMonth();
      const daysCount = new Date(yr, mo + 1, 0).getDate();
      for (let day = 1; day <= daysCount; day++) {
        targetDates.push(`${yr}-${String(mo + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`);
      }
    }

    employees.forEach(emp => {
      targetDates.forEach(dateStr => {
        const key = `${emp.id}_${dateStr}`;
        const entry = rosterMap[key];
        if (!entry) return;

        if (entry.status === 'HOLIDAY') holidayCount++;
        else if (entry.status === 'WEEK_OFF') weekOffCount++;
        else if (entry.status === 'LEAVE') leaveCount++;
        else if (entry.status === 'WORKING') {
          if (entry.shiftCode === 'DAY') dayCount++;
          else if (entry.shiftCode === 'AFTERNOON') afternoonCount++;
          else if (entry.shiftCode === 'NIGHT') nightCount++;
          else generalCount++;
        }
      });
    });

    const totalWorking = dayCount + afternoonCount + nightCount + generalCount;
    const periodLabel = 
      viewMode === 'daily' 
        ? 'Selected Day' 
        : viewMode === 'weekly' 
        ? '7-Day Week' 
        : `${selectedDate.toLocaleDateString('en-US', { month: 'short' })} Month`;

    return {
      dayCount,
      afternoonCount,
      nightCount,
      generalCount,
      weekOffCount,
      leaveCount,
      holidayCount,
      totalWorking,
      totalEmployees: employees.length,
      periodLabel,
      targetDaysCount: targetDates.length
    };
  }, [employees, viewMode, formattedSelectedDate, weekDates, selectedDate, rosterMap]);

  // Navigation handlers
  const handlePrev = () => {
    const next = new Date(selectedDate);
    if (viewMode === 'weekly') next.setDate(next.getDate() - 7);
    else if (viewMode === 'daily') next.setDate(next.getDate() - 1);
    else next.setMonth(next.getMonth() - 1);
    setSelectedDate(next);
  };

  const handleNext = () => {
    const next = new Date(selectedDate);
    if (viewMode === 'weekly') next.setDate(next.getDate() + 7);
    else if (viewMode === 'daily') next.setDate(next.getDate() + 1);
    else next.setMonth(next.getMonth() + 1);
    setSelectedDate(next);
  };

  const handleToday = () => {
    setSelectedDate(new Date(2026, 9, 7)); // Reference Oct 7, 2026
  };

  // Open Edit Cell Modal
  const handleOpenEditModal = (emp: Employee, dateStr: string) => {
    const key = `${emp.id}_${dateStr}`;
    const existing = rosterMap[key];

    setEditingEntry({
      employee: emp,
      date: dateStr,
      entry: existing
    });

    if (existing) {
      setModalStatus(existing.status);
      setModalShiftCode(existing.shiftCode);
      setModalLeaveType(existing.leaveType || 'CL');
      setModalHolidayName(existing.holidayName || '');
      setModalNotes(existing.notes || '');
    } else {
      setModalStatus('WORKING');
      setModalShiftCode('DAY');
      setModalLeaveType('CL');
      setModalHolidayName('');
      setModalNotes('');
    }
  };

  // Save Edit Cell (HR Direct Authority)
  const handleSaveCellEdit = () => {
    if (!editingEntry) return;

    const { employee, date } = editingEntry;
    const key = `${employee.id}_${date}`;
    const shiftDef = DEFAULT_SHIFTS.find(s => s.id === modalShiftCode) || DEFAULT_SHIFTS[0];

    let shiftName = shiftDef.name;
    let startTime = shiftDef.startTime;
    let endTime = shiftDef.endTime;

    if (modalStatus === 'WEEK_OFF') {
      shiftName = 'Week Off';
      startTime = '-';
      endTime = '-';
    } else if (modalStatus === 'LEAVE') {
      shiftName = `Leave (${modalLeaveType})`;
      startTime = '-';
      endTime = '-';
    } else if (modalStatus === 'HOLIDAY') {
      shiftName = 'Holiday';
      startTime = '-';
      endTime = '-';
    }

    const updatedEntry: RosterEntry = {
      id: `ROST-${date}-${employee.id}`,
      employeeId: employee.id,
      employeeName: employee.name,
      department: employee.department,
      designation: employee.designation,
      date,
      shiftCode: modalStatus === 'WORKING' ? modalShiftCode : 'DAY',
      status: modalStatus,
      shiftName,
      startTime,
      endTime,
      leaveType: modalStatus === 'LEAVE' ? modalLeaveType : undefined,
      holidayName: modalStatus === 'HOLIDAY' ? modalHolidayName || 'Company Holiday' : undefined,
      notes: modalNotes,
      updatedBy: currentRole === 'SUPER_ADMIN' ? 'Ashok (Executive Superior)' : 'Bhargavi (Lead HRBP)',
      updatedAt: new Date().toISOString(),
    };

    setRosterMap(prev => ({
      ...prev,
      [key]: updatedEntry
    }));

    if (onLogAudit) {
      onLogAudit(
        'ROSTER_UPDATED',
        `HR modified schedule for ${employee.name} on ${date} to ${modalStatus === 'WORKING' ? shiftDef.name : modalStatus}`
      );
    }

    showToast(`Roster schedule for ${employee.name} updated to ${modalStatus === 'WORKING' ? shiftDef.name : modalStatus}`);
    setEditingEntry(null);
  };

  // Handle Bulk Assign Shift
  const handleBulkAssign = (e: React.FormEvent) => {
    e.preventDefault();
    const start = new Date(bulkStartDate + 'T00:00:00');
    const end = new Date(bulkEndDate + 'T00:00:00');

    if (start > end) {
      showToast('Start date must be earlier than or equal to End date', 'error');
      return;
    }

    const datesToUpdate: string[] = [];
    const cur = new Date(start);
    while (cur <= end) {
      datesToUpdate.push(formatDate(cur));
      cur.setDate(cur.getDate() + 1);
    }

    const targetEmps = employees.filter(emp => 
      bulkDepartment === 'All' || emp.department === bulkDepartment
    );

    const shiftDef = DEFAULT_SHIFTS.find(s => s.id === bulkShiftCode) || DEFAULT_SHIFTS[0];
    const newUpdates: Record<string, RosterEntry> = {};

    targetEmps.forEach(emp => {
      datesToUpdate.forEach(dateStr => {
        const key = `${emp.id}_${dateStr}`;
        if (bulkActionType === 'WEEK_OFF') {
          newUpdates[key] = {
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
            notes: 'Bulk assigned Week-Off by HR',
            updatedBy: 'Bhargavi (Lead HRBP)',
            updatedAt: new Date().toISOString(),
          };
        } else {
          newUpdates[key] = {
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
            notes: `Bulk assigned ${shiftDef.name} by HR`,
            updatedBy: 'Bhargavi (Lead HRBP)',
            updatedAt: new Date().toISOString(),
          };
        }
      });
    });

    setRosterMap(prev => ({
      ...prev,
      ...newUpdates
    }));

    if (onLogAudit) {
      onLogAudit(
        'ROSTER_BULK_ASSIGNED',
        `Bulk assigned ${bulkActionType === 'WEEK_OFF' ? 'Week-Off' : shiftDef.name} to ${targetEmps.length} employees across ${datesToUpdate.length} days`
      );
    }

    showToast(`Bulk schedule successfully updated for ${targetEmps.length} employees (${datesToUpdate.length} days)`);
    setIsBulkAssignOpen(false);
  };

  // Declare Holiday (Supports both single-day and multi-day festival ranges)
  const handleDeclareHoliday = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHolidayName.trim()) {
      showToast('Please enter a holiday name', 'error');
      return;
    }

    if (holidayDurationMode === 'range' && newHolidayStartDate > newHolidayEndDate) {
      showToast('End date cannot be earlier than start date', 'error');
      return;
    }

    const datesToDeclare = selectedHolidayDates;
    if (datesToDeclare.length === 0) {
      showToast('Please select valid holiday date(s)', 'error');
      return;
    }

    const newHolidaysList: CompanyHoliday[] = datesToDeclare.map((dateStr, idx) => {
      const daySuffix = datesToDeclare.length > 1 ? ` (Day ${idx + 1} of ${datesToDeclare.length})` : '';
      return {
        id: `HOL-${Date.now()}-${idx}`,
        date: dateStr,
        name: `${newHolidayName.trim()}${daySuffix}`,
        type: newHolidayType,
        description: newHolidayDesc.trim() || `${newHolidayName.trim()}${daySuffix} (${newHolidayType} Holiday)`,
      };
    });

    // Update company holidays state
    setHolidays(prev => {
      const datesSet = new Set(datesToDeclare);
      return [...prev.filter(h => !datesSet.has(h.date)), ...newHolidaysList];
    });

    // Automatically propagate holiday across all employees for all declared dates
    const holidayUpdates: Record<string, RosterEntry> = {};
    newHolidaysList.forEach(hol => {
      employees.forEach(emp => {
        const key = `${emp.id}_${hol.date}`;
        holidayUpdates[key] = {
          id: `ROST-${hol.date}-${emp.id}`,
          employeeId: emp.id,
          employeeName: emp.name,
          department: emp.department,
          designation: emp.designation,
          date: hol.date,
          shiftCode: 'DAY',
          status: 'HOLIDAY',
          shiftName: 'Holiday',
          startTime: '-',
          endTime: '-',
          holidayName: hol.name,
          notes: `${hol.name} - Declared Company Holiday`,
          updatedBy: currentRole === 'SUPER_ADMIN' ? 'Ashok (Superior / MD)' : 'Bhargavi (Lead HRBP)',
          updatedAt: new Date().toISOString(),
        };
      });
    });

    setRosterMap(prev => ({
      ...prev,
      ...holidayUpdates
    }));

    if (onLogAudit) {
      const auditSummary = datesToDeclare.length > 1
        ? `Declared ${datesToDeclare.length}-day official festival holiday: "${newHolidayName.trim()}" from ${datesToDeclare[0]} to ${datesToDeclare[datesToDeclare.length - 1]}`
        : `Declared official holiday: "${newHolidayName.trim()}" on ${datesToDeclare[0]}`;

      onLogAudit('HOLIDAY_DECLARED', auditSummary);
    }

    const successToast = datesToDeclare.length > 1
      ? `${datesToDeclare.length} days declared for "${newHolidayName.trim()}" (${datesToDeclare[0]} to ${datesToDeclare[datesToDeclare.length - 1]}) and applied across all company rosters!`
      : `Holiday "${newHolidayName.trim()}" declared for ${datesToDeclare[0]} and applied across all company rosters`;

    showToast(successToast);
    setIsHolidayModalOpen(false);
    setNewHolidayName('');
    setNewHolidayDesc('');
  };

  // Export CSV
  const handleExportCSV = () => {
    const datesToExport = viewMode === 'weekly' ? weekDates.map(formatDate) : [formattedSelectedDate];
    let csv = `Employee ID,Employee Name,Department,Designation,Date,Shift,Status,Start Time,End Time,Notes\n`;

    filteredEmployees.forEach(emp => {
      datesToExport.forEach(dateStr => {
        const key = `${emp.id}_${dateStr}`;
        const entry = rosterMap[key];
        const shift = entry?.shiftName || 'Day Shift';
        const status = entry?.status || 'WORKING';
        const start = entry?.startTime || '09:30';
        const end = entry?.endTime || '18:30';
        const notes = (entry?.notes || '').replace(/,/g, ';');

        csv += `"${emp.id}","${emp.name}","${emp.department}","${emp.designation}","${dateStr}","${shift}","${status}","${start}","${end}","${notes}"\n`;
      });
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Taslio_HRMS_Roster_${viewMode}_${formattedSelectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Roster exported to CSV successfully');
  };

  // Helper to render shift cell badge
  const renderShiftCellContent = (entry?: RosterEntry) => {
    if (!entry) {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
          DAY (09:30-18:30)
        </span>
      );
    }

    if (entry.status === 'HOLIDAY') {
      return (
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-md shadow-2xs">
            <Sparkles className="w-3 h-3 text-purple-600" />
            HOLIDAY
          </span>
          <span className="text-[10px] text-purple-600 font-medium truncate max-w-[85px] mt-0.5">
            {entry.holidayName || 'Public Holiday'}
          </span>
        </div>
      );
    }

    if (entry.status === 'WEEK_OFF') {
      return (
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
            <Coffee className="w-3 h-3 text-slate-500" />
            WEEK OFF
          </span>
        </div>
      );
    }

    if (entry.status === 'LEAVE') {
      return (
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md shadow-2xs">
            <AlertCircle className="w-3 h-3 text-rose-500" />
            LEAVE ({entry.leaveType || 'CL'})
          </span>
          {entry.notes && (
            <span className="text-[10px] text-rose-500 font-medium truncate max-w-[85px] mt-0.5">
              {entry.notes}
            </span>
          )}
        </div>
      );
    }

    // Working Shift
    if (entry.shiftCode === 'AFTERNOON') {
      return (
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md shadow-2xs">
            <Sunset className="w-3 h-3 text-amber-600" />
            AFT SHIFT
          </span>
          <span className="text-[10px] text-amber-600 font-mono mt-0.5">
            14:00 - 23:00
          </span>
        </div>
      );
    }

    if (entry.shiftCode === 'NIGHT') {
      return (
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md shadow-2xs">
            <Moon className="w-3 h-3 text-indigo-600" />
            NIGHT SHIFT
          </span>
          <span className="text-[10px] text-indigo-600 font-mono mt-0.5">
            21:00 - 06:00
          </span>
        </div>
      );
    }

    if (entry.shiftCode === 'GENERAL') {
      return (
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md shadow-2xs">
            <Sun className="w-3 h-3 text-emerald-600" />
            GENERAL
          </span>
          <span className="text-[10px] text-emerald-600 font-mono mt-0.5">
            10:00 - 19:00
          </span>
        </div>
      );
    }

    // Default Day Shift
    return (
      <div className="flex flex-col items-center">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md shadow-2xs">
          <Sun className="w-3 h-3 text-blue-600" />
          DAY SHIFT
        </span>
        <span className="text-[10px] text-blue-600 font-mono mt-0.5">
          09:30 - 18:30
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed top-20 right-6 z-50 flex items-center gap-2.5 text-white px-4 py-3 rounded-xl shadow-xl text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-200 border ${
          notification.type === 'error' ? 'bg-rose-950/95 border-rose-800' : 'bg-slate-900 border-slate-700'
        }`}>
          {notification.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Top Header & Master Action Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-600/30">
              <CalendarRange className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">Roster</h1>
            </div>
          </div>
        </div>

        {/* Action Buttons for HR */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsHolidayModalOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-xl transition-all shadow-2xs"
            title="Declare Company / Festival Holiday"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            Declare Holiday
          </button>

          <button
            onClick={() => setIsBulkAssignOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all shadow-2xs"
            title="Bulk Assign Shifts across departments"
          >
            <Layers className="w-3.5 h-3.5 text-slate-600" />
            Bulk Assign Shift
          </button>

          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all shadow-2xs"
            title="Export Roster schedule to CSV"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            Export (CSV)
          </button>
        </div>
      </div>

      {/* Shift Coverage & Telemetry Cards */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Shift Telemetry & Staffing ({telemetry.periodLabel})
          </span>
          <span className="text-[10px] text-slate-400">
            {viewMode === 'daily' ? 'Single day active distribution' : `${telemetry.targetDaysCount} days aggregated distribution`}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Day Shift</span>
            <div className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Sun className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-bold text-slate-900 mt-1">{telemetry.dayCount}</div>
          <div className="text-[10px] text-blue-600 font-medium mt-0.5">09:30 - 18:30</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Afternoon</span>
            <div className="w-6 h-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Sunset className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-bold text-slate-900 mt-1">{telemetry.afternoonCount}</div>
          <div className="text-[10px] text-amber-600 font-medium mt-0.5">14:00 - 23:00</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Night Shift</span>
            <div className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Moon className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-bold text-slate-900 mt-1">{telemetry.nightCount}</div>
          <div className="text-[10px] text-indigo-600 font-medium mt-0.5">21:00 - 06:00</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Week Off</span>
            <div className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
              <Coffee className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-bold text-slate-900 mt-1">{telemetry.weekOffCount}</div>
          <div className="text-[10px] text-slate-500 font-medium mt-0.5">Scheduled Off</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">On Leave</span>
            <div className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-bold text-slate-900 mt-1">{telemetry.leaveCount}</div>
          <div className="text-[10px] text-rose-600 font-medium mt-0.5">CL / SL / PL</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Holidays</span>
            <div className="w-6 h-6 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-bold text-slate-900 mt-1">{telemetry.holidayCount}</div>
          <div className="text-[10px] text-purple-600 font-medium mt-0.5">Company / Festival</div>
        </div>
      </div>
    </div>

      {/* Controls Bar: View Modes, Date Navigator, Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* View Mode Toggle */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200/80">
            <button
              onClick={() => setViewMode('weekly')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                viewMode === 'weekly'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Weekly Matrix
            </button>
            <button
              onClick={() => setViewMode('daily')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                viewMode === 'daily'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Daily Schedule
            </button>
            <button
              onClick={() => setViewMode('monthly')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                viewMode === 'monthly'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly Summary
            </button>
          </div>

          {/* Date Navigator */}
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
              Current
            </button>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800">
              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
              <span>
                {viewMode === 'weekly' && (
                  <>
                    {weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} –{' '}
                    {weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </>
                )}
                {viewMode === 'daily' && (
                  selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
                )}
                {viewMode === 'monthly' && (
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

            {/* Jump to Date Picker */}
            <input 
              type="date"
              value={formattedSelectedDate}
              onChange={(e) => {
                if (e.target.value) {
                  const [y, m, d] = e.target.value.split('-').map(Number);
                  setSelectedDate(new Date(y, m - 1, d));
                }
              }}
              className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg text-slate-700 outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Search & Filter Row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 pt-3 border-t border-slate-100">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search employee by name, ID, or designation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Department Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 shrink-0">Department:</span>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 font-medium text-slate-700"
            >
              <option value="All">All Departments</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {/* Shift Type Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 shrink-0">Shift:</span>
            <select
              value={selectedShiftFilter}
              onChange={(e) => setSelectedShiftFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 font-medium text-slate-700"
            >
              <option value="All">All Shifts & Statuses</option>
              <option value="DAY">Day Shift (09:30-18:30)</option>
              <option value="AFTERNOON">Afternoon Shift (14:00-23:00)</option>
              <option value="NIGHT">Night Shift (21:00-06:00)</option>
              <option value="WEEK_OFF">Week Off</option>
              <option value="LEAVE">On Leave</option>
              <option value="HOLIDAY">Holidays</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main View Area */}
      {viewMode === 'weekly' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200/80 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-800">
                Weekly Matrix ({filteredEmployees.length} Employees)
              </span>
              {/* <span className="text-[11px] text-slate-500 font-normal">
                • Click any cell to directly edit shifts, assign week-offs, or record leaves
              </span> */}
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Day
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Afternoon
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span> Night
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span> Off
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Leave
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Holiday
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[950px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  <th className="py-3 px-4 w-[240px] sticky left-0 bg-slate-50 z-10">
                    Employee Details
                  </th>
                  {weekDates.map((d) => {
                    const dStr = formatDate(d);
                    const isToday = dStr === '2026-10-07';
                    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
                    const hol = holidays.find(h => h.date === dStr);

                    return (
                      <th 
                        key={dStr} 
                        className={`py-3 px-2 text-center border-l border-slate-200/80 ${
                          isToday ? 'bg-indigo-50/80 text-indigo-900 font-extrabold' : ''
                        }`}
                      >
                        <div className="text-[12px] font-bold">
                          {d.toLocaleDateString('en-US', { weekday: 'short' })}
                        </div>
                        <div className={`text-[11px] font-semibold ${isToday ? 'text-indigo-600 font-black' : 'text-slate-500'}`}>
                          {d.toLocaleDateString('en-US', { day: '2-digit', month: 'short' })}
                        </div>
                        {hol && (
                          <div className="text-[9px] font-bold text-purple-700 truncate max-w-[90px] mx-auto mt-0.5">
                            {hol.name}
                          </div>
                        )}
                        {isToday && !hol && (
                          <div className="text-[9px] font-bold text-indigo-600 uppercase mt-0.5">
                            Today
                          </div>
                        )}
                      </th>
                    );
                  })}
                  <th className="py-3 px-3 text-center border-l border-slate-200 w-[100px]">
                    Week Summary
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-xs">
                {filteredEmployees.map((emp) => {
                  // Calculate weekly stats
                  let weekWorking = 0;
                  let weekOff = 0;
                  let weekLeave = 0;

                  weekDates.forEach(d => {
                    const key = `${emp.id}_${formatDate(d)}`;
                    const entry = rosterMap[key];
                    if (entry?.status === 'WORKING') weekWorking++;
                    else if (entry?.status === 'WEEK_OFF') weekOff++;
                    else if (entry?.status === 'LEAVE') weekLeave++;
                  });

                  return (
                    <tr key={emp.id} className="hover:bg-slate-50/60 transition-colors group">
                      {/* Employee Column */}
                      <td className="py-3 px-4 sticky left-0 bg-white group-hover:bg-slate-50/60 z-10 shadow-r">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[10px] font-bold text-[#155EEF] bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200 shrink-0">
                            {emp.id}
                          </span>
                          <img
                            src={emp.avatar}
                            alt={emp.name}
                            className="w-7 h-7 rounded-full border border-slate-200 object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-900 truncate">
                              {emp.name}
                            </div>
                            <div className="text-[10px] text-slate-500 truncate">
                              {emp.department}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* 7 Day Matrix Cells */}
                      {weekDates.map((d) => {
                        const dStr = formatDate(d);
                        const key = `${emp.id}_${dStr}`;
                        const entry = rosterMap[key];
                        const isToday = dStr === '2026-10-07';

                        return (
                          <td
                            key={dStr}
                            onClick={() => handleOpenEditModal(emp, dStr)}
                            className={`py-2 px-1 text-center border-l border-slate-200/60 cursor-pointer transition-all hover:ring-2 hover:ring-indigo-500 hover:ring-inset hover:bg-indigo-50/30 ${
                              isToday ? 'bg-indigo-50/20' : ''
                            }`}
                            title={`Click to edit ${emp.name}'s schedule on ${dStr}`}
                          >
                            <div className="flex items-center justify-center p-1 rounded-lg">
                              {renderShiftCellContent(entry)}
                            </div>
                          </td>
                        );
                      })}

                      {/* Summary Column */}
                      <td className="py-2 px-2 text-center border-l border-slate-200 bg-slate-50/40">
                        <div className="text-xs font-bold text-slate-800">
                          {weekWorking}d Work
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          {weekOff} Off • {weekLeave} Lv
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Daily Schedule View */}
      {viewMode === 'daily' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900">
                Staffing for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="text-xs text-slate-500">
                ({telemetry.totalWorking} of {employees.length} on duty)
              </span>
            </div>
            <div className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100">
              Coverage: {Math.round((telemetry.totalWorking / (employees.length || 1)) * 100)}% active duty
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                    <th className="py-3 px-4">Employee ID</th>
                    <th className="py-3 px-4">Employee Name</th>
                    <th className="py-3 px-4">Department & Role</th>
                    <th className="py-3 px-4">Assigned Shift</th>
                    <th className="py-3 px-4">Timings</th>
                    <th className="py-3 px-4">Roster Status</th>
                    <th className="py-3 px-4">Notes / Details</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 text-xs">
                  {filteredEmployees.map(emp => {
                    const key = `${emp.id}_${formattedSelectedDate}`;
                    const entry = rosterMap[key];

                    return (
                      <tr key={emp.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className="font-mono text-xs font-bold text-[#155EEF] bg-indigo-50 px-2 py-1 rounded-lg border border-indigo-200">
                            {emp.id}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={emp.avatar}
                              alt={emp.name}
                              className="w-8 h-8 rounded-full border border-slate-200 object-cover shrink-0"
                            />
                            <div>
                              <div className="font-semibold text-slate-900">{emp.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-800">{emp.department}</div>
                          <div className="text-[11px] text-slate-500">{emp.designation}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-semibold text-slate-800">
                            {entry?.shiftName || 'Day Shift'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-mono text-xs text-slate-600">
                            {entry?.startTime === '-' ? 'N/A' : `${entry?.startTime || '09:30'} – ${entry?.endTime || '18:30'}`}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {renderShiftCellContent(entry)}
                        </td>
                        <td className="py-3 px-4 text-slate-500 text-[11px]">
                          {entry?.notes || (entry?.status === 'WEEK_OFF' ? 'Regular weekly rest' : 'Regular duty')}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleOpenEditModal(emp, formattedSelectedDate)}
                            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg border border-indigo-200 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Edit Shift
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Monthly Summary View */}
      {viewMode === 'monthly' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200/80 bg-slate-50/50 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Monthly Roster Ledger ({selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })})
              </h2>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  <th className="py-3 px-4">Employee ID</th>
                  <th className="py-3 px-4">Employee Name</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4 text-center">Day Shifts</th>
                  <th className="py-3 px-4 text-center">Afternoon</th>
                  <th className="py-3 px-4 text-center">Night Shifts</th>
                  <th className="py-3 px-4 text-center">Week-Offs</th>
                  <th className="py-3 px-4 text-center">Leaves (CL/SL)</th>
                  <th className="py-3 px-4 text-center">Holidays</th>
                  <th className="py-3 px-4 text-center">Total Working Days</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-xs">
                {filteredEmployees.map(emp => {
                  // Count across all 31 days of October 2026
                  let dayCount = 0;
                  let aftCount = 0;
                  let ngtCount = 0;
                  let woCount = 0;
                  let leaveCount = 0;
                  let holCount = 0;

                  for (let d = 1; d <= 31; d++) {
                    const dStr = `2026-10-${String(d).padStart(2, '0')}`;
                    const key = `${emp.id}_${dStr}`;
                    const entry = rosterMap[key];

                    if (entry?.status === 'HOLIDAY') holCount++;
                    else if (entry?.status === 'WEEK_OFF') woCount++;
                    else if (entry?.status === 'LEAVE') leaveCount++;
                    else if (entry?.status === 'WORKING') {
                      if (entry.shiftCode === 'DAY') dayCount++;
                      else if (entry.shiftCode === 'AFTERNOON') aftCount++;
                      else if (entry.shiftCode === 'NIGHT') ngtCount++;
                      else dayCount++;
                    }
                  }

                  const totalWorking = dayCount + aftCount + ngtCount;

                  return (
                    <tr key={emp.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="font-mono text-xs font-bold text-[#155EEF] bg-indigo-50 px-2 py-1 rounded-lg border border-indigo-200">
                          {emp.id}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={emp.avatar}
                            alt={emp.name}
                            className="w-8 h-8 rounded-full border border-slate-200 object-cover shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-slate-900">{emp.name}</div>
                            <div className="text-[10px] text-slate-500">{emp.designation}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {emp.department}
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-blue-700">
                        {dayCount}
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-amber-700">
                        {aftCount}
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-indigo-700">
                        {ngtCount}
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-slate-600">
                        {woCount}
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-rose-600">
                        {leaveCount}
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-purple-700">
                        {holCount}
                      </td>
                      <td className="py-3 px-4 text-center font-black text-slate-900 bg-slate-50/50">
                        {totalWorking} Days
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => {
                            setViewMode('weekly');
                          }}
                          className="text-xs text-indigo-600 font-semibold hover:underline cursor-pointer"
                        >
                          View Week
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 1: Single Cell Edit Modal (HR Full Control Authority) */}
      {/* ============================================================ */}
      {editingEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <span>Edit Schedule:</span>
                  <span className="font-mono text-xs text-[#155EEF] bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">{editingEntry.employee.id}</span>
                  <span>{editingEntry.employee.name}</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Date: {new Date(editingEntry.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })} • {editingEntry.employee.department}
                </p>
              </div>
              <button
                onClick={() => setEditingEntry(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              {/* Status Radio Pills */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Status
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'WORKING', label: 'Working Shift', color: 'indigo' },
                    { id: 'WEEK_OFF', label: 'Week Off (WO)', color: 'slate' },
                    { id: 'LEAVE', label: 'Leave', color: 'rose' },
                    { id: 'HOLIDAY', label: 'Holiday', color: 'purple' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setModalStatus(st.id as RosterStatusCode)}
                      className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                        modalStatus === st.id
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/20'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Working Shift Options (if WORKING) */}
              {modalStatus === 'WORKING' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Shift Timings & Rotation
                  </label>
                  <div className="space-y-2">
                    {DEFAULT_SHIFTS.map((shift) => (
                      <label
                        key={shift.id}
                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                          modalShiftCode === shift.id
                            ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shiftSelection"
                            checked={modalShiftCode === shift.id}
                            onChange={() => setModalShiftCode(shift.id)}
                            className="text-indigo-600 focus:ring-indigo-500"
                          />
                          <div>
                            <div className="text-xs font-bold text-slate-900">{shift.name}</div>
                            <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                              {shift.startTime} – {shift.endTime} ({shift.durationHours} Hours)
                            </div>
                          </div>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${shift.badgeClass}`}>
                          {shift.code}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Leave Type (if LEAVE) */}
              {modalStatus === 'LEAVE' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Leave Category
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'CL', label: 'Casual Leave' },
                      { id: 'SL', label: 'Sick Leave' },
                      { id: 'PL', label: 'Privilege Leave' },
                      { id: 'LWP', label: 'Without Pay' },
                    ].map(lv => (
                      <button
                        key={lv.id}
                        type="button"
                        onClick={() => setModalLeaveType(lv.id as any)}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                          modalLeaveType === lv.id
                            ? 'border-rose-500 bg-rose-50 text-rose-700 ring-2 ring-rose-500/20'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {lv.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Holiday Name (if HOLIDAY) */}
              {modalStatus === 'HOLIDAY' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Holiday Title
                  </label>
                  <input
                    type="text"
                    value={modalHolidayName}
                    onChange={(e) => setModalHolidayName(e.target.value)}
                    placeholder="e.g. Gandhi Jayanti, Dussehra, Diwali..."
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              )}

              {/* Reason / Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  HR Remarks / Audit Notes
                </label>
                <input
                  type="text"
                  value={modalNotes}
                  onChange={(e) => setModalNotes(e.target.value)}
                  placeholder="Optional notes or reason for schedule modification..."
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingEntry(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveCellEdit}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition-all"
              >
                <Check className="w-4 h-4" />
                Save Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 2: Bulk Assign Shifts Modal */}
      {/* ============================================================ */}
      {isBulkAssignOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Bulk Assign Roster Shifts
                </h3>
              </div>
              <button
                onClick={() => setIsBulkAssignOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBulkAssign} className="p-6 space-y-4">
              {/* Department */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Target Department
                </label>
                <select
                  value={bulkDepartment}
                  onChange={(e) => setBulkDepartment(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 font-medium text-slate-800"
                >
                  <option value="All">All Departments (All 62 Employees)</option>
                  {DEPARTMENTS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Date Range */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={bulkStartDate}
                    onChange={(e) => setBulkStartDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    End Date
                  </label>
                  <input
                    type="date"
                    required
                    value={bulkEndDate}
                    onChange={(e) => setBulkEndDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 text-slate-800"
                  />
                </div>
              </div>

              {/* Action Type */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Action Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setBulkActionType('SHIFT')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                      bulkActionType === 'SHIFT'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Assign Working Shift
                  </button>
                  <button
                    type="button"
                    onClick={() => setBulkActionType('WEEK_OFF')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                      bulkActionType === 'WEEK_OFF'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Assign Week-Off (WO)
                  </button>
                </div>
              </div>

              {/* Shift Selection (if SHIFT) */}
              {bulkActionType === 'SHIFT' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Select Shift
                  </label>
                  <select
                    value={bulkShiftCode}
                    onChange={(e) => setBulkShiftCode(e.target.value as ShiftCode)}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 font-medium text-slate-800"
                  >
                    {DEFAULT_SHIFTS.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.startTime} – {s.endTime})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-800 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  This operation directly overrides current entries for the selected group across the specified date span.
                </span>
              </div>

              <div className="p-4 border-t border-slate-200 flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsBulkAssignOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition-all"
                >
                  <Check className="w-4 h-4" />
                  Execute Bulk Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 3: Declare Holiday Modal */}
      {/* ============================================================ */}
      {isHolidayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Declare Official Holiday
                </h3>
              </div>
              <button
                onClick={() => setIsHolidayModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleDeclareHoliday} className="p-6 space-y-4">
              {/* Duration Type Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Holiday Duration
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setHolidayDurationMode('single')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      holidayDurationMode === 'single'
                        ? 'bg-white text-purple-700 shadow-xs ring-1 ring-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Single Day</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setHolidayDurationMode('range');
                      if (newHolidayStartDate === newHolidayEndDate) {
                        handleSetQuickRange(3);
                      }
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      holidayDurationMode === 'range'
                        ? 'bg-white text-purple-700 shadow-xs ring-1 ring-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <CalendarRange className="w-3.5 h-3.5" />
                    <span>Multiple Days (Range)</span>
                  </button>
                </div>
              </div>

              {/* Date Selection */}
              {holidayDurationMode === 'single' ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Holiday Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newHolidayDate}
                    onChange={(e) => {
                      setNewHolidayDate(e.target.value);
                      setNewHolidayStartDate(e.target.value);
                    }}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purple-500 text-slate-800"
                  />
                </div>
              ) : (
                <div className="space-y-3 p-3.5 rounded-xl bg-purple-50/50 border border-purple-100">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Start Date (From)
                      </label>
                      <input
                        type="date"
                        required
                        value={newHolidayStartDate}
                        onChange={(e) => setNewHolidayStartDate(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-purple-500 text-slate-800 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        End Date (To)
                      </label>
                      <input
                        type="date"
                        required
                        value={newHolidayEndDate}
                        onChange={(e) => setNewHolidayEndDate(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-purple-500 text-slate-800 font-medium"
                      />
                    </div>
                  </div>

                  {/* Quick Preset Buttons for Festivals */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    <span className="text-[10.5px] font-semibold text-slate-500 mr-1">Quick Presets:</span>
                    <button
                      type="button"
                      onClick={() => handleSetQuickRange(3)}
                      className="px-2.5 py-1 text-[10.5px] font-bold rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-100 transition cursor-pointer shadow-2xs"
                    >
                      + 3 Days Festival Break
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSetQuickRange(4)}
                      className="px-2.5 py-1 text-[10.5px] font-bold rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-100 transition cursor-pointer shadow-2xs"
                    >
                      + 4 Days Extended
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSetQuickRange(5)}
                      className="px-2.5 py-1 text-[10.5px] font-bold rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-100 transition cursor-pointer shadow-2xs"
                    >
                      + 5 Days Vacation
                    </button>
                  </div>

                  {/* Live Selection Summary */}
                  <div className="p-2.5 rounded-lg bg-white border border-purple-200 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-purple-600" />
                      <span className="font-bold text-purple-900">
                        {selectedHolidayDates.length} Days Total Selected
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-600">
                      {newHolidayStartDate} → {newHolidayEndDate}
                    </span>
                  </div>
                </div>
              )}

              {/* Holiday Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Holiday / Festival Name
                </label>
                <input
                  type="text"
                  required
                  value={newHolidayName}
                  onChange={(e) => setNewHolidayName(e.target.value)}
                  placeholder="e.g. Dussehra Festival, Diwali Holidays, Sankranti Break, Christmas..."
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purple-500 text-slate-800"
                />
                <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                  <span className="text-[10px] text-slate-400 font-medium">Suggestions:</span>
                  {['Diwali Holidays', 'Dussehra Break', 'Pongal / Sankranti', 'Christmas Holidays', 'New Year Break'].map(name => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setNewHolidayName(name)}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 hover:bg-purple-50 hover:text-purple-700 text-slate-600 transition cursor-pointer"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Holiday Classification
                </label>
                <select
                  value={newHolidayType}
                  onChange={(e) => setNewHolidayType(e.target.value as any)}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purple-500 font-medium text-slate-800"
                >
                  <option value="Festival">Major Festival Holiday</option>
                  <option value="National">National Statutory Holiday</option>
                  <option value="Company">Company Declared Holiday</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Description / Circular Note
                </label>
                <textarea
                  rows={2}
                  value={newHolidayDesc}
                  onChange={(e) => setNewHolidayDesc(e.target.value)}
                  placeholder="Optional notice to employees regarding office closure..."
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-purple-500 text-slate-800"
                />
              </div>

              <div className="p-4 border-t border-slate-200 flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsHolidayModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-sm transition-all cursor-pointer active:scale-98"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    Declare & Propagate {selectedHolidayDates.length > 1 ? `${selectedHolidayDates.length} Holidays` : 'Holiday'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
