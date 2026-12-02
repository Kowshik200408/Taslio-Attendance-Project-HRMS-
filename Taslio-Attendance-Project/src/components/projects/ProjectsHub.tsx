import React, { useState } from 'react';
import { 
  FolderKanban, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Users, 
  Layers, 
  Calendar, 
  Sparkles, 
  Building2, 
  UserPlus, 
  UserMinus,
  ArrowRight, 
  Briefcase, 
  ChevronRight,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  X,
  Code2,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { Project, ProjectCategory, ProjectPriority, Employee } from '../../types/hrms';
import { INITIAL_PROJECTS, BENCH_EMPLOYEE_IDS, BENCH_PROFILES_MAP, getEmployeeProjectProfile } from '../../data/projectData';
import { SummaryStrip } from '../common/SummaryStrip';

interface ProjectsHubProps {
  employees: Employee[];
  projects?: Project[];
  onUpdateProjects?: (projects: Project[]) => void;
  onSelectEmployee?: (employee: Employee) => void;
}

export const ProjectsHub: React.FC<ProjectsHubProps> = ({
  employees,
  projects: propProjects,
  onUpdateProjects,
  onSelectEmployee
}) => {
  const [projects, setProjects] = useState<Project[]>(propProjects || INITIAL_PROJECTS);

  React.useEffect(() => {
    if (propProjects) {
      setProjects(propProjects);
    }
  }, [propProjects]);

  const setAndSyncProjects = (action: Project[] | ((prev: Project[]) => Project[])) => {
    setProjects(prev => {
      const next = typeof action === 'function' ? action(prev) : action;
      onUpdateProjects?.(next);
      return next;
    });
  };
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('in_progress');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | ProjectPriority>('all');

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeCategory]);
  
  // Track dynamic bench activities when people are released or reallocated
  const [benchActivities, setBenchActivities] = useState<Record<string, { benchActivity: string; primarySkills: string[] }>>(BENCH_PROFILES_MAP);

  // Expanded team members card toggle state (project ID -> boolean)
  const [expandedTeamCards, setExpandedTeamCards] = useState<Record<string, boolean>>({});

  // Modals & Panels
  const [showBenchDrawer, setShowBenchDrawer] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [staffingProjectId, setStaffingProjectId] = useState<string | null>(null);
  const [allocationModalTab, setAllocationModalTab] = useState<'team' | 'bench'>('team');
  const [modalSearchQuery, setModalSearchQuery] = useState('');

  // New Project Form State
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectClient, setNewProjectClient] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState<ProjectCategory>('pipeline');
  const [newProjectPriority, setNewProjectPriority] = useState<ProjectPriority>('High');
  const [newProjectBudget, setNewProjectBudget] = useState('₹40,00,000');
  const [newProjectLeadId, setNewProjectLeadId] = useState(employees[0]?.id || 'TS-ENG-001');
  const [newProjectStartDate, setNewProjectStartDate] = useState('2026-10-15');
  const [newProjectTargetDate, setNewProjectTargetDate] = useState('2027-03-31');
  const [newProjectSkills, setNewProjectSkills] = useState('React, TypeScript, Node.js');
  const [hubNotice, setHubNotice] = useState<{ message: string; type: 'success' | 'warning' | 'info' } | null>(null);

  const showHubNotice = (message: string, type: 'success' | 'warning' | 'info' = 'success') => {
    setHubNotice({ message, type });
    setTimeout(() => setHubNotice(null), 3500);
  };

  // Dynamically compute allocated employee IDs from projects state
  const allocatedEmployeeIds = new Set(
    projects.flatMap(p => p.teamMembers.map(m => m.employeeId))
  );

  // Bench employees: all employees who are NOT currently allocated in any project
  // Initially: 62 employees - 52 allocated = EXACTLY 10 on the bench!
  const benchEmployees = employees
    .filter(emp => !allocatedEmployeeIds.has(emp.id))
    .map(emp => {
      const customBench = benchActivities[emp.id] || BENCH_PROFILES_MAP[emp.id] || {
        benchActivity: 'Available on Bench Pool • Upskilling and ready for immediate deployment',
        primarySkills: [emp.department, 'Technical Architecture', 'Quality Assurance']
      };
      return {
        emp,
        benchActivity: customBench.benchActivity,
        primarySkills: customBench.primarySkills
      };
    });

  // Compute Project Telemetry
  const inProgressProjects = projects.filter(p => p.category === 'in_progress');
  const pipelineProjects = projects.filter(p => p.category === 'pipeline');
  const completedProjects = projects.filter(p => p.category === 'completed');

  const totalDeployedHeadcount = allocatedEmployeeIds.size;
  const totalPipelineRequired = pipelineProjects.reduce((acc, p) => acc + (p.requiredHeadcount || 2), 0);

  // Currently selected project for "Manage Allocation"
  const currentStaffingProject = projects.find(p => p.id === staffingProjectId) || null;

  // Filtered projects for the main grid
  const filteredProjects = projects.filter(p => {
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (priorityFilter !== 'all' && p.priority !== priorityFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchClient = p.client.toLowerCase().includes(q);
      const matchSkills = p.requiredSkills.some(s => s.toLowerCase().includes(q)) || p.techStack.some(s => s.toLowerCase().includes(q));
      const matchMember = p.teamMembers.some(m => m.employeeName.toLowerCase().includes(q));
      if (!matchName && !matchClient && !matchSkills && !matchMember) return false;
    }
    return true;
  });

  // Handle Staffing / Allocating an Employee to a Project
  const handleAllocateEmployee = (project: Project, employee: Employee, customRole?: string, customActivity?: string) => {
    const isAlreadyMember = project.teamMembers.some(m => m.employeeId === employee.id);
    if (isAlreadyMember) {
      showHubNotice(`${employee.name} is already assigned to ${project.name}.`, 'warning');
      return;
    }

    const assignedRole = customRole || employee.designation;
    const assignedActivity = customActivity || `Assigned to ${project.name} sprint deliverables and technical architecture`;

    const updatedProjects = projects.map(p => {
      if (p.id === project.id) {
        return {
          ...p,
          teamMembers: [
            ...p.teamMembers,
            {
              employeeId: employee.id,
              employeeName: employee.name,
              role: assignedRole,
              currentActivity: assignedActivity,
              allocationPercentage: 100,
              avatar: employee.avatar,
              department: employee.department,
              designation: employee.designation,
              joinedDate: new Date().toISOString().split('T')[0]
            }
          ]
        };
      }
      return p;
    });

    setAndSyncProjects(updatedProjects);
  };

  // Handle Releasing an Employee from a Project back to Bench
  const handleReleaseToBench = (projectId: string, employeeId: string) => {
    const targetPrj = projects.find(p => p.id === projectId);
    const targetEmp = employees.find(e => e.id === employeeId);
    if (!targetPrj || !targetEmp) return;

    const updatedProjects = projects.map(p => {
      if (p.id === projectId) {
        return {
          ...p,
          teamMembers: p.teamMembers.filter(m => m.employeeId !== employeeId)
        };
      }
      return p;
    });

    setAndSyncProjects(updatedProjects);

    // Update their bench activity
    setBenchActivities(prev => ({
      ...prev,
      [employeeId]: {
        benchActivity: `Released from ${targetPrj.name} • Available for immediate project allocation`,
        primarySkills: prev[employeeId]?.primarySkills || targetPrj.requiredSkills
      }
    }));
  };

  // Handle Creating a New Project
  const handleCreateProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim() || !newProjectClient.trim()) return;

    const leadEmp = employees.find(e => e.id === newProjectLeadId) || employees[0];
    const skillsArray = newProjectSkills.split(',').map(s => s.trim()).filter(Boolean);

    const newProject: Project = {
      id: `PRJ-2026-${String(projects.length + 1).padStart(3, '0')}`,
      name: newProjectName,
      client: newProjectClient,
      description: `Enterprise solution for ${newProjectClient} delivering high-performance scalable systems.`,
      category: newProjectCategory,
      priority: newProjectPriority,
      budget: newProjectBudget,
      projectLead: {
        id: leadEmp.id,
        name: leadEmp.name,
        avatar: leadEmp.avatar,
        role: leadEmp.designation
      },
      startDate: newProjectStartDate,
      targetDate: newProjectTargetDate,
      progressPercentage: newProjectCategory === 'completed' ? 100 : newProjectCategory === 'in_progress' ? 25 : 5,
      requiredHeadcount: 3,
      requiredSkills: skillsArray,
      techStack: skillsArray,
      teamMembers: [],
      deliverables: ['Milestone 1 Discovery', 'Architecture Review', 'Core MVP Release']
    };

    setAndSyncProjects([newProject, ...projects]);
    setShowCreateModal(false);
    setNewProjectName('');
    setNewProjectClient('');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Toast Notification */}
      {hubNotice && (
        <div className={`fixed top-20 right-6 z-50 flex items-center gap-2.5 text-white px-4 py-3 rounded-xl shadow-xl text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-200 border ${
          hubNotice.type === 'warning' ? 'bg-amber-950/95 border-amber-800' : 'bg-slate-900 border-slate-700'
        }`}>
          {hubNotice.type === 'warning' ? (
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          )}
          <span>{hubNotice.message}</span>
        </div>
      )}

      {/* 1. Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#071A3D] flex items-center gap-2">
              <FolderKanban className="w-6 h-6 text-[#155EEF]" />
              Projects & Workforce Allocation Hub
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Quick Search */}
          <div className="relative w-48 sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#155EEF]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] placeholder-slate-400 focus:outline-none focus:border-[#155EEF]"
            />
          </div>

          <button
            onClick={() => setShowBenchDrawer(true)}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-white text-[#071A3D] border border-slate-200 hover:border-[#155EEF] text-xs font-semibold transition flex items-center gap-2 cursor-pointer"
          >
            <Users className="w-4 h-4 text-[#155EEF]" />
            <span>Available Bench ({benchEmployees.length} Free)</span>
          </button>

          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 rounded-xl bg-[#155EEF] hover:bg-[#071A3D] text-white text-xs font-semibold transition flex items-center gap-2 cursor-pointer border border-[#155EEF]"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Project</span>
          </button>
        </div>
      </div>

      {/* 2. Top 4 Operational KPI Navigation Strip */}
      <SummaryStrip cols={4}>
        {/* Metric 1: Active In-Progress Projects */}
        <button
          type="button"
          onClick={() => setActiveCategory('in_progress')}
          className={`p-4 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
            activeCategory === 'in_progress'
              ? 'bg-white ring-2 ring-inset ring-[#155EEF]'
              : 'bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          }`}
          title="Click to view only Active In-Progress projects"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#071A3D] block uppercase tracking-wider">Active In-Progress</span>
            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#155EEF] flex items-center justify-center shrink-0">
              <FolderKanban className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black font-mono text-[#071A3D]">{inProgressProjects.length}</span>
            <span className="text-xs font-medium text-[#155EEF]">Projects</span>
          </div>
          <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-[#071A3D]">
            <span className="text-[11px] truncate">{totalDeployedHeadcount} developers deployed</span>
            {activeCategory === 'in_progress' && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[#155EEF]">
                Active
              </span>
            )}
          </div>
        </button>

        {/* Metric 2: Upcoming Pipeline Deals */}
        <button
          type="button"
          onClick={() => setActiveCategory('pipeline')}
          className={`p-4 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
            activeCategory === 'pipeline'
              ? 'bg-white ring-2 ring-inset ring-[#155EEF]'
              : 'bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          }`}
          title="Click to view only Upcoming Pipeline deals"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#071A3D] block uppercase tracking-wider">Upcoming Pipeline</span>
            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#155EEF] flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black font-mono text-[#071A3D]">{pipelineProjects.length}</span>
            <span className="text-xs font-medium text-[#155EEF]">Deals</span>
          </div>
          <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-[#071A3D]">
            <span className="text-[11px] truncate">Needs {totalPipelineRequired} developers</span>
            {activeCategory === 'pipeline' && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[#155EEF]">
                Active
              </span>
            )}
          </div>
        </button>

        {/* Metric 3: Available Bench Pool */}
        <button
          type="button"
          onClick={() => setShowBenchDrawer(true)}
          className="p-4 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between group bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]"
          title="Click to open the Bench Talent Pool drawer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#071A3D] block uppercase tracking-wider">Available Bench Pool</span>
            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#155EEF] flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black font-mono text-[#071A3D]">{benchEmployees.length}</span>
            <span className="text-xs font-medium text-[#155EEF]">Developers</span>
          </div>
          <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-[#071A3D]">
            <span className="text-[11px] truncate">Ready for deployment</span>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[#155EEF]">
              Open ↗
            </span>
          </div>
        </button>

        {/* Metric 4: Completed Deliveries */}
        <button
          type="button"
          onClick={() => setActiveCategory('completed')}
          className={`p-4 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
            activeCategory === 'completed'
              ? 'bg-white ring-2 ring-inset ring-[#155EEF]'
              : 'bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          }`}
          title="Click to view only Completed & Delivered projects"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#071A3D] block uppercase tracking-wider">Completed Deliveries</span>
            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#155EEF] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black font-mono text-[#071A3D]">{completedProjects.length}</span>
            <span className="text-xs font-medium text-[#155EEF]">Delivered</span>
          </div>
          <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-[#071A3D]">
            <span className="text-[11px] truncate">100% on-time signoff</span>
            {activeCategory === 'completed' && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[#155EEF]">
                Active
              </span>
            )}
          </div>
        </button>
      </SummaryStrip>

      {/* Category Section Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
        <div>
          <h2 className="text-sm font-bold text-[#071A3D] flex items-center gap-2">
            {activeCategory === 'in_progress' && (
              <span>Active In-Progress Projects ({inProgressProjects.length})</span>
            )}
            {activeCategory === 'pipeline' && (
              <span>Upcoming Pipeline Deals ({pipelineProjects.length})</span>
            )}
            {activeCategory === 'completed' && (
              <span>Delivered & Completed Projects ({completedProjects.length})</span>
            )}
            {activeCategory === 'all' && (
              <span>All Projects Registry ({projects.length})</span>
            )}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-[#071A3D] bg-white px-2.5 py-1 rounded-xl border border-slate-200">
            Showing {filteredProjects.length} of {projects.length} Projects
          </span>
        </div>
      </div>

      {/* 4. Projects Compact List Table */}
      <div className="overflow-hidden rounded-xl bg-white border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-white text-[#071A3D] font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">Project & Client</th>
                <th className="py-3.5 px-4">Classification & Priority</th>
                <th className="py-3.5 px-4">Sprint / Staffing Progress</th>
                <th className="py-3.5 px-4">Assigned Team</th>
                <th className="py-3.5 px-4">Timeline</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[#071A3D]">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[#071A3D]">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <FolderKanban className="w-8 h-8 text-[#155EEF]" />
                      <span className="font-bold text-sm text-[#071A3D]">No Projects Found</span>
                      <span className="text-xs text-[#071A3D]">Try changing your search query or filter category.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredProjects.map((project) => (
                  <tr
                    key={project.id}
                    onClick={() => {
                      setStaffingProjectId(project.id);
                      setAllocationModalTab('team');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setStaffingProjectId(project.id);
                        setAllocationModalTab('team');
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className="hover:bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF] transition cursor-pointer"
                  >
                    {/* Project & Client */}
                    <td className="py-3 px-4">
                      <div>
                        <span className="font-bold text-sm text-[#071A3D] block">{project.name}</span>
                        {/* <div className="text-[10px] text-[#071A3D] font-mono mt-0.5">
                          <span>{project.id}</span>
                          <span className="mx-1">•</span>
                          <span>Client: <strong className="text-[#071A3D]">{project.client}</strong></span>
                          {project.budget && (
                            <>
                              <span className="mx-1">•</span>
                              <span>{project.budget}</span>
                            </>
                          )}  
                        </div> */}
                      </div>
                    </td>

                    {/* Classification & Priority */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-slate-200 bg-white text-[#071A3D]">
                          {project.category === 'in_progress'
                            ? 'In-Progress'
                            : project.category === 'pipeline'
                            ? 'Upcoming Pipeline'
                            : 'Completed'}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-slate-200 bg-white text-[#071A3D]">
                          {project.priority} Priority
                        </span>
                      </div>
                    </td>

                    {/* Sprint / Staffing Progress */}
                    <td className="py-3 px-4">
                      {project.category !== 'pipeline' ? (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#071A3D]">
                            <span>Sprint Completion</span>
                            <span>{project.progressPercentage}%</span>
                          </div>
                          <div className="w-28 h-2 rounded-full bg-white border border-slate-200 overflow-hidden">
                            <div
                              className="h-full bg-[#155EEF] rounded-full"
                              style={{ width: `${project.progressPercentage}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <div>
                          <span className="text-[11px] font-bold text-[#071A3D] block">
                            Open: {project.requiredHeadcount || 3} Slots
                          </span>
                          <span className="text-[10px] text-[#071A3D] block">
                            Bench staffing ready
                          </span>
                        </div>
                      )}
                    </td>

                    {/* Assigned Team */}
                    <td className="py-3 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center -space-x-1.5">
                          {project.teamMembers.slice(0, 4).map((member) => (
                            <button
                              key={member.employeeId}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                const emp = employees.find(empItem => empItem.id === member.employeeId);
                                if (emp && onSelectEmployee) onSelectEmployee(emp);
                              }}
                              className="relative inline-block hover:scale-115 hover:z-20 transition-transform cursor-pointer"
                              title={`${member.employeeName} (${member.role})`}
                            >
                              <img
                                src={member.avatar}
                                alt={member.employeeName}
                                className="w-6 h-6 rounded-full object-cover border border-slate-200"
                              />
                            </button>
                          ))}
                          {project.teamMembers.length > 4 && (
                            <span className="w-6 h-6 rounded-full bg-white text-[#071A3D] border border-slate-200 flex items-center justify-center text-[9px] font-bold font-mono">
                              +{project.teamMembers.length - 4}
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-[#071A3D] truncate max-w-[140px]">
                          Lead: {project.projectLead.name}
                        </div>
                      </div>
                    </td>

                    {/* Timeline */}
                    <td className="py-3 px-4 font-mono text-[11px] text-[#071A3D]">
                      <span>{project.startDate}</span>
                      <span className="mx-1">→</span>
                      <span>{project.targetDate || project.completionDate || 'Ongoing'}</span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setStaffingProjectId(project.id);
                          setAllocationModalTab('team');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white hover:bg-white text-[#155EEF] hover:text-[#071A3D] border border-slate-200 hover:border-[#155EEF] text-xs font-semibold transition flex items-center gap-1.5 ml-auto cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Bench Talent Pool Modal / Drawer */}
      {showBenchDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A3D]/40 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full p-6 text-[#071A3D] space-y-4 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white text-[#155EEF] border border-slate-200 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#071A3D]">Available Bench Talent Pool ({benchEmployees.length} Free)</h3>
                </div>
              </div>
              <button
                onClick={() => setShowBenchDrawer(false)}
                className="p-1.5 rounded-lg text-[#071A3D] hover:bg-white border border-slate-200 hover:border-[#155EEF] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 space-y-3 pr-1">
              <div className="flex items-center justify-between text-xs text-[#071A3D] pb-1">
                <span className="font-bold uppercase tracking-wider text-[10px] text-[#071A3D]">
                  Unallocated Bench Roster ({benchEmployees.length})
                </span>
                <span className="text-[11px] text-[#155EEF] font-semibold">
                  100% capacity available
                </span>
              </div>

              {benchEmployees.map(({ emp, benchActivity, primarySkills }) => (
                <div
                  key={emp.id}
                  className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:border-[#155EEF] transition"
                >
                  <div className="flex items-start gap-3">
                    <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono font-bold text-[#155EEF] bg-white px-2 py-0.5 rounded border border-slate-200">{emp.id}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setShowBenchDrawer(false);
                            if (onSelectEmployee) onSelectEmployee(emp);
                          }}
                          className="font-bold text-sm text-[#071A3D] hover:text-[#155EEF] transition flex items-center gap-1 cursor-pointer"
                        >
                          <span>{emp.name}</span>
                          <ExternalLink className="w-3 h-3 text-[#155EEF]" />
                        </button>
                        <span className="text-xs text-[#071A3D] font-medium">
                          • {emp.designation} ({emp.department})
                        </span>
                        <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-white text-[#071A3D] border border-slate-200">
                          0% Allocated (Free)
                        </span>
                      </div>

                      {/* What they are doing on bench */}
                      <div className="mt-1.5 p-2 rounded-lg bg-white border border-slate-200 text-[11px] text-[#071A3D]">
                        <span className="font-bold text-[#071A3D]">What they are doing on bench: </span>
                        <span>{benchActivity}</span>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1 mt-2">
                        {primarySkills.map((s, idx) => (
                          <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-white text-[#071A3D] border border-slate-200">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 pt-2 md:pt-0">
                    <button
                      onClick={() => {
                        setShowBenchDrawer(false);
                        setStaffingProjectId(pipelineProjects[0]?.id || inProgressProjects[0]?.id || projects[0]?.id);
                        setAllocationModalTab('bench');
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-[#155EEF] hover:bg-[#071A3D] text-white text-xs font-semibold transition cursor-pointer border border-[#155EEF]"
                    >
                      + Staff to Project
                    </button>

                    <button
                      onClick={() => {
                        setShowBenchDrawer(false);
                        if (onSelectEmployee) onSelectEmployee(emp);
                      }}
                      className="text-[11px] font-semibold text-[#071A3D] hover:text-[#155EEF] transition"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 text-right">
              <button
                onClick={() => setShowBenchDrawer(false)}
                className="px-4 py-2 rounded-xl bg-white hover:bg-white text-[#071A3D] border border-slate-200 hover:border-[#155EEF] text-xs font-semibold transition cursor-pointer"
              >
                Close Bench View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Comprehensive Manage Allocation & Bench Modal */}
      {currentStaffingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A3D]/40 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full p-6 text-[#071A3D] space-y-4 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white text-[#071A3D] border border-slate-200">
                    {currentStaffingProject.id}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-slate-200 bg-white text-[#071A3D]">
                    {currentStaffingProject.category === 'in_progress' ? 'In-Progress' : 'Upcoming Pipeline'}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-[#071A3D] mt-1">{currentStaffingProject.name}</h3>
                <p className="text-xs text-[#071A3D]">
                  Client: <strong className="text-[#071A3D]">{currentStaffingProject.client}</strong> • Budget: <strong className="text-[#071A3D]">{currentStaffingProject.budget}</strong>
                </p>
              </div>

              <button
                onClick={() => {
                  setStaffingProjectId(null);
                  setModalSearchQuery('');
                }}
                className="p-1.5 rounded-lg text-[#071A3D] hover:bg-white border border-slate-200 hover:border-[#155EEF] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sub-navigation tabs inside the modal */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2 border-b border-slate-100 w-full sm:w-auto">
                <button
                  onClick={() => setAllocationModalTab('team')}
                  className={`pb-2 px-3 text-xs font-bold transition flex items-center gap-2 cursor-pointer border-b-2 ${
                    allocationModalTab === 'team'
                      ? 'border-[#155EEF] text-[#155EEF]'
                      : 'border-transparent text-[#071A3D] hover:text-[#155EEF]'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Currently Assigned Team ({currentStaffingProject.teamMembers.length})</span>
                </button>

                <button
                  onClick={() => setAllocationModalTab('bench')}
                  className={`pb-2 px-3 text-xs font-bold transition flex items-center gap-2 cursor-pointer border-b-2 ${
                    allocationModalTab === 'bench'
                      ? 'border-[#155EEF] text-[#155EEF]'
                      : 'border-transparent text-[#071A3D] hover:text-[#155EEF]'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#155EEF]" />
                  <span>Available Bench Pool ({benchEmployees.length} Free)</span>
                </button>
              </div>

              {/* Quick Search */}
              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#155EEF]" />
                <input
                  type="text"
                  value={modalSearchQuery}
                  onChange={(e) => setModalSearchQuery(e.target.value)}
                  placeholder={allocationModalTab === 'team' ? "Filter team..." : "Search bench skills..."}
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] placeholder-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                />
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="overflow-y-auto flex-1 space-y-3 pr-1">
              {allocationModalTab === 'team' ? (
                /* TAB 1: CURRENT PROJECT TEAM & WHAT THEY ARE DOING */
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#071A3D]">
                    <span className="font-bold text-[10px] uppercase tracking-wider text-[#071A3D]">
                      Active Deployed Members ({currentStaffingProject.teamMembers.length})
                    </span>
                    <span className="text-[11px] text-[#071A3D]">
                      Click any employee to open their profile
                    </span>
                  </div>

                  {currentStaffingProject.teamMembers.length === 0 ? (
                    <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-2">
                      <Users className="w-8 h-8 text-[#155EEF] mx-auto" />
                      <h4 className="text-xs font-bold text-[#071A3D]">No Developers Assigned Yet</h4>
                      <p className="text-[11px] text-[#071A3D]">
                        Switch to the "Available Bench Pool" tab above to allocate talent to this project.
                      </p>
                    </div>
                  ) : (
                    currentStaffingProject.teamMembers
                      .filter(m => {
                        if (!modalSearchQuery.trim()) return true;
                        const q = modalSearchQuery.toLowerCase();
                        return (
                          m.employeeName.toLowerCase().includes(q) ||
                          m.role.toLowerCase().includes(q) ||
                          (m.currentActivity && m.currentActivity.toLowerCase().includes(q))
                        );
                      })
                      .map((member) => (
                        <div
                          key={member.employeeId}
                          className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#155EEF] flex flex-col md:flex-row md:items-center justify-between gap-3 transition"
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={member.avatar}
                              alt={member.employeeName}
                              className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 mt-0.5"
                            />
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-mono text-[#155EEF] font-bold bg-white px-2 py-0.5 rounded border border-slate-200">{member.employeeId}</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const emp = employees.find(e => e.id === member.employeeId);
                                    if (emp && onSelectEmployee) {
                                      setStaffingProjectId(null);
                                      onSelectEmployee(emp);
                                    }
                                  }}
                                  className="font-bold text-sm text-[#071A3D] hover:text-[#155EEF] transition flex items-center gap-1 cursor-pointer"
                                  title="Click to view full project allocation profile"
                                >
                                  <span>{member.employeeName}</span>
                                  <ExternalLink className="w-3 h-3 text-[#155EEF]" />
                                </button>
                                <span className="text-xs text-[#071A3D] font-medium">
                                  • {member.role} ({member.department})
                                </span>
                                <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-white text-[#071A3D] border border-slate-200">
                                  {member.allocationPercentage}% Allocated
                                </span>
                              </div>

                              {/* What they are doing on this project */}
                              <div className="mt-1.5 p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-[#071A3D]">
                                <span className="font-bold text-[#155EEF] text-[11px] block">
                                  What they are doing on this project:
                                </span>
                                <p className="mt-0.5 text-[#071A3D] text-[11px] leading-relaxed">
                                  {member.currentActivity || 'Active development on project architecture, code reviews, and sprint deliverables.'}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 pt-2 md:pt-0">
                            <button
                              onClick={() => handleReleaseToBench(currentStaffingProject.id, member.employeeId)}
                              className="px-3 py-1.5 rounded-xl bg-white hover:bg-white text-[#071A3D] border border-slate-200 hover:border-[#155EEF] text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
                              title="Release from project to the bench pool"
                            >
                              <UserMinus className="w-3.5 h-3.5" />
                              <span>Release to Bench</span>
                            </button>

                            <button
                              onClick={() => {
                                const emp = employees.find(e => e.id === member.employeeId);
                                if (emp && onSelectEmployee) {
                                  setStaffingProjectId(null);
                                  onSelectEmployee(emp);
                                }
                              }}
                              className="text-[11px] font-semibold text-[#071A3D] hover:text-[#155EEF] transition"
                            >
                              View Profile
                            </button>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              ) : (
                /* TAB 2: AVAILABLE BENCH TALENT & WHAT THEY ARE DOING ON BENCH */
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-[#071A3D] flex items-center justify-between">
                    <div>
                      <span className="font-bold block">Available Bench Talent Pool ({benchEmployees.length} Members)</span>
                      <span className="text-[11px] text-[#071A3D]">
                        Select any bench member to allocate directly to <strong>{currentStaffingProject.name}</strong>.
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-[#071A3D] text-[11px] font-bold">
                      0% Allocated
                    </span>
                  </div>

                  {benchEmployees.length === 0 ? (
                    <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-2">
                      <Users className="w-8 h-8 text-[#155EEF] mx-auto" />
                      <h4 className="text-xs font-bold text-[#071A3D]">All Employees Are Currently Allocated!</h4>
                      <p className="text-[11px] text-[#071A3D]">
                        Release members from existing projects to populate the bench pool.
                      </p>
                    </div>
                  ) : (
                    benchEmployees
                      .filter(({ emp, benchActivity, primarySkills }) => {
                        if (!modalSearchQuery.trim()) return true;
                        const q = modalSearchQuery.toLowerCase();
                        return (
                          emp.name.toLowerCase().includes(q) ||
                          emp.designation.toLowerCase().includes(q) ||
                          emp.department.toLowerCase().includes(q) ||
                          benchActivity.toLowerCase().includes(q) ||
                          primarySkills.some(s => s.toLowerCase().includes(q))
                        );
                      })
                      .map(({ emp, benchActivity, primarySkills }) => (
                        <div
                          key={emp.id}
                          className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#155EEF] flex flex-col md:flex-row md:items-center justify-between gap-3 transition"
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={emp.avatar}
                              alt={emp.name}
                              className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 mt-0.5"
                            />
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-mono text-[#155EEF] font-bold bg-white px-2 py-0.5 rounded border border-slate-200">{emp.id}</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (onSelectEmployee) {
                                      setStaffingProjectId(null);
                                      onSelectEmployee(emp);
                                    }
                                  }}
                                  className="font-bold text-sm text-[#071A3D] hover:text-[#155EEF] transition flex items-center gap-1 cursor-pointer"
                                  title="Click to view full project allocation profile"
                                >
                                  <span>{emp.name}</span>
                                  <ExternalLink className="w-3 h-3 text-[#155EEF]" />
                                </button>
                                <span className="text-xs text-[#071A3D] font-medium">
                                  • {emp.designation} ({emp.department})
                                </span>
                                <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-white text-[#071A3D] border border-slate-200">
                                  Free on Bench
                                </span>
                              </div>

                              {/* What they are doing on bench */}
                              <div className="mt-1.5 p-2 rounded-lg bg-white border border-slate-200 text-[11px] text-[#071A3D]">
                                <span className="font-bold text-[#071A3D]">What they are doing on bench: </span>
                                <span>{benchActivity}</span>
                              </div>

                              {/* Skills */}
                              <div className="flex flex-wrap gap-1 mt-2">
                                {primarySkills.map((s, idx) => (
                                  <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-white text-[#071A3D] border border-slate-200">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Allocate Action */}
                          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 pt-2 md:pt-0">
                            <button
                              onClick={() => handleAllocateEmployee(currentStaffingProject, emp)}
                              className="px-3.5 py-1.5 rounded-xl bg-[#155EEF] hover:bg-[#071A3D] text-white text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer border border-[#155EEF]"
                            >
                              <UserPlus className="w-3.5 h-3.5" />
                              <span>+ Allocate to Project</span>
                            </button>

                            <button
                              onClick={() => {
                                if (onSelectEmployee) {
                                  setStaffingProjectId(null);
                                  onSelectEmployee(emp);
                                }
                              }}
                              className="text-[11px] font-semibold text-[#071A3D] hover:text-[#155EEF] transition"
                            >
                              View Profile
                            </button>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-[#071A3D] font-mono">
                Assigned: {currentStaffingProject.teamMembers.length} Members | Bench Pool: {benchEmployees.length} Free
              </span>

              <button
                onClick={() => {
                  setStaffingProjectId(null);
                  setModalSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-white hover:bg-white text-[#071A3D] border border-slate-200 hover:border-[#155EEF] text-xs font-semibold transition cursor-pointer"
              >
                Close Allocation Panel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Create New Project Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A3D]/40 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 text-[#071A3D] space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white text-[#155EEF] border border-slate-200 flex items-center justify-center font-bold">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#071A3D]">Create New Project</h3>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg text-[#071A3D] hover:bg-white border border-slate-200 hover:border-[#155EEF] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProjectSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-[#071A3D] block mb-1">Project Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI Logistics Fleet & Route Engine"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#071A3D] block mb-1">Client / Organization *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SwiftCargo Logistics Global"
                  value={newProjectClient}
                  onChange={(e) => setNewProjectClient(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[#071A3D] block mb-1">Category</label>
                  <select
                    value={newProjectCategory}
                    onChange={(e) => setNewProjectCategory(e.target.value as ProjectCategory)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                  >
                    <option value="pipeline">Upcoming Pipeline</option>
                    <option value="in_progress">Active In-Progress</option>
                    <option value="completed">Completed Delivery</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-[#071A3D] block mb-1">Priority</label>
                  <select
                    value={newProjectPriority}
                    onChange={(e) => setNewProjectPriority(e.target.value as ProjectPriority)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[#071A3D] block mb-1">Project Lead</label>
                  <select
                    value={newProjectLeadId}
                    onChange={(e) => setNewProjectLeadId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                  >
                    {employees.slice(0, 10).map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.id} • {emp.name} ({emp.department})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-[#071A3D] block mb-1">Budget Allocation</label>
                  <input
                    type="text"
                    value={newProjectBudget}
                    onChange={(e) => setNewProjectBudget(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[#071A3D] block mb-1">Kickoff / Start Date</label>
                  <input
                    type="date"
                    value={newProjectStartDate}
                    onChange={(e) => setNewProjectStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#071A3D] block mb-1">Target Delivery Date</label>
                  <input
                    type="date"
                    value={newProjectTargetDate}
                    onChange={(e) => setNewProjectTargetDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-[#071A3D] block mb-1">Required Skills (Comma separated)</label>
                <input
                  type="text"
                  value={newProjectSkills}
                  onChange={(e) => setNewProjectSkills(e.target.value)}
                  placeholder="e.g. React, Python, PostgreSQL, Mapbox"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-white text-[#071A3D] border border-slate-200 hover:border-[#155EEF] text-xs font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#155EEF] hover:bg-[#071A3D] text-white text-xs font-semibold transition cursor-pointer border border-[#155EEF]"
                >
                  Create & Schedule Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
