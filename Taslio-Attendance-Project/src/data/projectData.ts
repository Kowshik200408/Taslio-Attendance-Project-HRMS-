import { Project, EmployeeProjectProfile, PastProject, CurrentProjectAssignment, Employee } from '../types/hrms';

// =======================================================================
// EXACT CORPORATE ALLOCATION BREAKDOWN (Total: 62 Employees)
// - 52 Employees Allocated across 7 Active Corporate Projects
// - 10 Employees in the Available Bench Pool (Ready for immediate assignment)
// =======================================================================

export const BENCH_EMPLOYEE_IDS = new Set<string>([
  'TS-ENG-011', // Tarun Saxena (Software Engineer - Java/Cloud)
  'TS-ENG-018', // Lavanya Swaminathan (Junior Frontend Developer)
  'TS-ENG-015', // Neha Deshmukh (QA Test Automation Engineer)
  'TS-IT-006',  // Ashwin Nair (IT Support & Asset Specialist)
  'TS-FIN-008', // Sanjay Hegde (Treasury & Accounts Associate)
  'TS-OPS-006', // Venkat Reddy (Admin & Dispatch Associate)
  'TS-SAL-009', // Pranav Kothari (Client Success Executive)
  'TS-GIS-007', // Pallavi Rao (Spatial Cartographer & GIS Tech)
  'TS-HR-006',  // Aparna Murthy (Recruitment & Onboarding Associate)
  'TS-ENG-016'  // Gaurav Yadav (Systems & API Developer)
]);

export const INITIAL_PROJECTS: Project[] = [
  // =====================================================================
  // 1. IN-PROGRESS / ACTIVE PROJECTS (7 Projects • 52 Allocated Members)
  // =====================================================================
  {
    id: 'PRJ-2026-001',
    name: 'Taslio Mobile Banking Suite',
    client: 'Apex Global Financial Corp',
    description: 'Next-generation corporate mobile banking platform featuring biometric authentication, multi-currency treasury wallets, and instant RTGS/NEFT payment rail integration.',
    category: 'in_progress',
    priority: 'Critical',
    projectLead: {
      id: 'TS-ENG-001',
      name: 'Madhu Saranya',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      role: 'Engineering Delivery Manager & Architect'
    },
    startDate: '2026-03-15',
    targetDate: '2026-11-30',
    progressPercentage: 72,
    requiredSkills: ['React Native', 'TypeScript', 'Node.js', 'FinTech APIs', 'PostgreSQL'],
    techStack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    budget: '₹45,00,000',
    deliverables: [
      'Biometric Multi-Factor Auth SDK',
      'Corporate Multi-Currency Treasury Rails',
      'Compliance & Audit Reporting Engine',
      'Production iOS & Android Release'
    ],
    teamMembers: [
      {
        employeeId: 'TS-ENG-001',
        employeeName: 'Madhu Saranya',
        role: 'Delivery Manager & System Architect',
        currentActivity: 'System architecture review and payment gateway security compliance',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Department Manager & Architect',
        joinedDate: '2026-03-15'
      },
      {
        employeeId: 'TS-ENG-002',
        employeeName: 'Kavya Nair',
        role: 'Senior Frontend Architect',
        currentActivity: 'Developing biometric auth SDK and React Native design tokens',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Senior Frontend Architect',
        joinedDate: '2026-03-15'
      },
      {
        employeeId: 'TS-ENG-003',
        employeeName: 'Rahul Varma',
        role: 'Staff Backend Engineer',
        currentActivity: 'High-throughput transaction processing engine on Node.js/Go',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Staff Backend Engineer',
        joinedDate: '2026-03-15'
      },
      {
        employeeId: 'TS-ENG-004',
        employeeName: 'Priyesh Patel',
        role: 'Senior Full Stack Developer',
        currentActivity: 'Multi-currency treasury wallet and instant payment APIs',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Senior Full Stack Developer',
        joinedDate: '2026-04-01'
      },
      {
        employeeId: 'TS-ENG-005',
        employeeName: 'Suresh Reddy',
        role: 'QA Automation Lead',
        currentActivity: 'End-to-end payment transaction automation testing suites',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'QA Automation Lead',
        joinedDate: '2026-04-01'
      },
      {
        employeeId: 'TS-ENG-006',
        employeeName: 'Divya Iyer',
        role: 'Frontend Engineer (React)',
        currentActivity: 'Building customer account dashboard & biometric transaction screens',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Frontend Engineer (React)',
        joinedDate: '2026-04-10'
      },
      {
        employeeId: 'TS-ENG-007',
        employeeName: 'Nikhil Chawla',
        role: 'Backend Engineer (Node/Go)',
        currentActivity: 'Developing microservices for NEFT/RTGS transaction settlement',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Backend Engineer (Node/Go)',
        joinedDate: '2026-04-10'
      },
      {
        employeeId: 'TS-ENG-008',
        employeeName: 'Ananya Sharma',
        role: 'Full Stack Engineer II',
        currentActivity: 'Integration of real-time push notification & audit log services',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Full Stack Engineer II',
        joinedDate: '2026-04-15'
      },
      {
        employeeId: 'TS-ENG-009',
        employeeName: 'Aditya Kulkarni',
        role: 'Android & Flutter Developer',
        currentActivity: 'Native Android biometric crypto-hardware security module integration',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Android & Flutter Developer',
        joinedDate: '2026-04-15'
      },
      {
        employeeId: 'TS-ENG-017',
        employeeName: 'Rohan Gupta',
        role: 'Senior Full-Stack Engineer',
        currentActivity: 'Building corporate payroll integration & statement reconciliation engine',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Software Engineer I',
        joinedDate: '2026-04-15'
      }
    ]
  },
  {
    id: 'PRJ-2026-002',
    name: 'GeoSpatial Land & Water Resource Mapping',
    client: 'Telangana State Irrigation & GIS Dept',
    description: 'High-resolution satellite mapping portal and watershed analytics engine tracking reservoir water levels across 32 districts with real-time geo-fencing sensors.',
    category: 'in_progress',
    priority: 'High',
    projectLead: {
      id: 'TS-GIS-001',
      name: 'Siddharth Verma',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      role: 'Lead GIS Spatial Analyst'
    },
    startDate: '2026-04-01',
    targetDate: '2026-12-15',
    progressPercentage: 60,
    requiredSkills: ['Python GIS', 'PostGIS', 'QGIS', 'React', 'Mapbox GL'],
    techStack: ['Python', 'QGIS', 'GeoServer', 'PostGIS', 'React', 'Mapbox GL'],
    budget: '₹38,00,000',
    deliverables: [
      'Satellite Geo-Tiff Raster Ingestion Pipeline',
      'Reservoir Watershed Boundary Modeling',
      'Interactive District Heatmap Dashboard'
    ],
    teamMembers: [
      {
        employeeId: 'TS-GIS-001',
        employeeName: 'Siddharth Verma',
        role: 'Lead Spatial Architect',
        currentActivity: 'Satellite imagery classification & watershed spatial modeling',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
        department: 'GIS & Mapping',
        designation: 'Lead GIS Spatial Analyst'
      },
      {
        employeeId: 'TS-GIS-002',
        employeeName: 'Ankita Joshi',
        role: 'Senior GIS Data Specialist',
        currentActivity: 'PostGIS spatial database indexing & reservoir telemetry APIs',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        department: 'GIS & Mapping',
        designation: 'Senior GIS Data Specialist'
      },
      {
        employeeId: 'TS-GIS-003',
        employeeName: 'Manish Gupta',
        role: 'Principal Geospatial Architect',
        currentActivity: 'GeoServer vector tiles distribution architecture',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        department: 'GIS & Mapping',
        designation: 'Principal Geospatial Architect'
      },
      {
        employeeId: 'TS-GIS-004',
        employeeName: 'Manoj Kumar',
        role: 'Satellite Imagery Specialist',
        currentActivity: 'Multi-spectral Sentinel-2 satellite data ingestion pipeline',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        department: 'GIS & Mapping',
        designation: 'Satellite Imagery Specialist'
      },
      {
        employeeId: 'TS-GIS-005',
        employeeName: 'Shalini Tripathi',
        role: 'Photogrammetry & Drone Analyst',
        currentActivity: 'Processing high-res drone survey point clouds for district reservoirs',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        department: 'GIS & Mapping',
        designation: 'Photogrammetry & Drone Analyst'
      },
      {
        employeeId: 'TS-GIS-006',
        employeeName: 'Virendra Rathore',
        role: 'LiDAR Data Processing Engineer',
        currentActivity: 'Topographical terrain elevation modeling & flood risk contour analysis',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        department: 'GIS & Mapping',
        designation: 'LiDAR Data Processing Engineer'
      },
      {
        employeeId: 'TS-ENG-010',
        employeeName: 'Pooja Bhatt',
        role: 'iOS Mobile GIS Specialist',
        currentActivity: 'Field inspection mobile GIS application with offline map tile caching',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'iOS Mobile Developer'
      },
      {
        employeeId: 'TS-ENG-014',
        employeeName: 'Abhishek Roy',
        role: 'Spatial Data Pipeline Engineer',
        currentActivity: 'Apache Kafka real-time ingestion pipeline for sensor telemetry data',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Data Engineer (Pipelines)'
      }
    ]
  },
  {
    id: 'PRJ-2026-003',
    name: 'Cloud Infrastructure & Zero-Trust DevOps Automation',
    client: 'Taslio Internal Core Engineering',
    description: 'Multi-region hybrid cloud migration and automated zero-downtime deployment pipelines for internal enterprise microservices and compliance audits.',
    category: 'in_progress',
    priority: 'High',
    projectLead: {
      id: 'TS-IT-001',
      name: 'Kiran Patel',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      role: 'DevOps & Cloud Lead'
    },
    startDate: '2026-05-10',
    targetDate: '2026-10-25',
    progressPercentage: 85,
    requiredSkills: ['Kubernetes', 'Terraform', 'AWS', 'GitHub Actions', 'Prometheus'],
    techStack: ['Kubernetes', 'Terraform', 'AWS', 'GitHub Actions', 'Prometheus', 'ArgoCD'],
    budget: '₹22,00,000',
    deliverables: [
      'Multi-cluster Kubernetes Orchestration',
      'Automated Terraform Infrastructure As Code',
      'Real-time Observability & PagerDuty Alerting'
    ],
    teamMembers: [
      {
        employeeId: 'TS-IT-001',
        employeeName: 'Kiran Patel',
        role: 'DevOps & Cloud Lead',
        currentActivity: 'Multi-cluster Kubernetes management and zero-trust mesh routing',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        department: 'IT & Infrastructure',
        designation: 'DevOps & Cloud Lead'
      },
      {
        employeeId: 'TS-IT-002',
        employeeName: 'Harish Choudhury',
        role: 'Lead Cloud Architect (GCP/AWS)',
        currentActivity: 'Terraform infrastructure-as-code for AWS & GCP hybrid landing zones',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        department: 'IT & Infrastructure',
        designation: 'Lead Cloud Architect (GCP/AWS)'
      },
      {
        employeeId: 'TS-IT-003',
        employeeName: 'Ritesh Agrawal',
        role: 'Senior Systems Administrator',
        currentActivity: 'Automating zero-downtime rolling upgrades and kernel security patches',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        department: 'IT & Infrastructure',
        designation: 'Senior Systems Administrator'
      },
      {
        employeeId: 'TS-IT-004',
        employeeName: 'Vikram Sethi',
        role: 'Network & InfoSec Engineer',
        currentActivity: 'SOC-2 compliance automated auditing and firewall intrusion prevention',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        department: 'IT & Infrastructure',
        designation: 'Network & InfoSec Engineer'
      },
      {
        employeeId: 'TS-IT-005',
        employeeName: 'Shruti Menon',
        role: 'Database Administrator (PostgreSQL)',
        currentActivity: 'PostgreSQL high-availability cluster failover and query optimization',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        department: 'IT & Infrastructure',
        designation: 'Database Administrator (PostgreSQL)'
      },
      {
        employeeId: 'TS-IT-007',
        employeeName: 'Praveen Kumar',
        role: 'Security Compliance Analyst',
        currentActivity: 'Vulnerability scanning and container image cryptographic signing',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        department: 'IT & Infrastructure',
        designation: 'Security Compliance Analyst'
      },
      {
        employeeId: 'TS-IT-008',
        employeeName: 'Aakash Verma',
        role: 'Linux Systems Engineer',
        currentActivity: 'Prometheus observability metrics collector and PagerDuty alert rules',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
        department: 'IT & Infrastructure',
        designation: 'Linux Systems Engineer'
      }
    ]
  },
  {
    id: 'PRJ-2026-004',
    name: 'Enterprise Supply Chain & Logistics Dispatch ERP',
    client: 'Reliance Retail & Logistics',
    description: 'Centralized warehouse dispatch ERP coordinating multi-depot replenishment, automated packing slips, and carrier invoice reconciliation.',
    category: 'in_progress',
    priority: 'High',
    projectLead: {
      id: 'TS-OPS-001',
      name: 'Sneha Kulkarni',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      role: 'Senior Operations Manager'
    },
    startDate: '2026-02-15',
    targetDate: '2026-11-15',
    progressPercentage: 68,
    requiredSkills: ['Operations Architecture', 'Supply Chain ERP', 'Kafka', 'React'],
    techStack: ['Node.js', 'PostgreSQL', 'React', 'Tailwind', 'Redis'],
    budget: '₹34,00,000',
    deliverables: [
      'Multi-Depot Inventory Sync Engine',
      'Automated Carrier Rate Shopping API',
      'Real-time Vehicle Loading Manifest'
    ],
    teamMembers: [
      {
        employeeId: 'TS-OPS-001',
        employeeName: 'Sneha Kulkarni',
        role: 'Operations Delivery Lead',
        currentActivity: 'Logistics workflow modeling and SLA monitoring console',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
        department: 'Operations & Logistics',
        designation: 'Senior Operations Manager'
      },
      {
        employeeId: 'TS-OPS-002',
        employeeName: 'Karthik Rao',
        role: 'Workplace & Facilities Lead',
        currentActivity: 'Warehouse dispatch scheduling and route efficiency telemetry',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        department: 'Operations & Logistics',
        designation: 'Workplace & Facilities Lead'
      },
      {
        employeeId: 'TS-OPS-003',
        employeeName: 'Deepika Mistry',
        role: 'Vendor Management Executive',
        currentActivity: 'Automated vendor invoice validation and supplier compliance portal',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        department: 'Operations & Logistics',
        designation: 'Vendor Management Executive'
      },
      {
        employeeId: 'TS-OPS-004',
        employeeName: 'Pooja Desai',
        role: 'Logistics Operations Coordinator',
        currentActivity: 'Real-time dispatch tracking and delivery exception handling',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        department: 'Operations & Logistics',
        designation: 'Logistics Operations Coordinator'
      },
      {
        employeeId: 'TS-OPS-005',
        employeeName: 'Rajesh Subramanian',
        role: 'Procurement Specialist',
        currentActivity: 'Inventory automated replenishment trigger algorithms',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        department: 'Operations & Logistics',
        designation: 'Procurement Specialist'
      },
      {
        employeeId: 'TS-ENG-012',
        employeeName: 'Arjun Rampal',
        role: 'DevOps & SRE Specialist',
        currentActivity: 'Setting up resilient dispatch API gateways and Redis caching layer',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'DevOps & SRE Specialist'
      }
    ]
  },
  {
    id: 'PRJ-2026-005',
    name: 'Corporate HRMS & Statutory Payroll Automation v2.0',
    client: 'Taslio Technologies Corporate (Internal)',
    description: 'Next-gen enterprise HRMS platform with geofenced biometric muster roll, automated LOP salary calculations, and Indian tax compliance.',
    category: 'in_progress',
    priority: 'Critical',
    projectLead: {
      id: 'TS-HR-001',
      name: 'Bhargavi',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      role: 'HR Business Partner (Lead)'
    },
    startDate: '2026-03-01',
    targetDate: '2026-10-31',
    progressPercentage: 88,
    requiredSkills: ['React', 'TypeScript', 'HRMS Payroll Rules', 'Statutory Compliance'],
    techStack: ['React', 'TypeScript', 'Tailwind', 'Vite', 'Web Workers'],
    budget: '₹28,00,000',
    deliverables: [
      'Automated LOP & Paid Days Calculation Engine',
      'Official Payslip PDF Generator with Stamp & Seal',
      'Audit Trail Logging & Role-Based Permissions'
    ],
    teamMembers: [
      {
        employeeId: 'TS-HR-001',
        employeeName: 'Bhargavi',
        role: 'Product Owner & HRBP Lead',
        currentActivity: 'Statutory leave policy rules, KYC compliance, and audit sign-off',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        department: 'Human Resources',
        designation: 'HR Business Partner (Lead)'
      },
      {
        employeeId: 'TS-HR-002',
        employeeName: 'Meera Nambiar',
        role: 'HR Operations Lead',
        currentActivity: 'Employee lifecycle onboarding workflows and digital dossier validation',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        department: 'Human Resources',
        designation: 'HR Operations Executive'
      },
      {
        employeeId: 'TS-HR-003',
        employeeName: 'Harpreet Singh',
        role: 'Talent Pipeline Architect',
        currentActivity: 'Technical staffing roadmap and bench allocation coordination',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        department: 'Human Resources',
        designation: 'Senior Talent Acquisition Specialist'
      },
      {
        employeeId: 'TS-HR-004',
        employeeName: 'Preeti Chandra',
        role: 'Culture & Onboarding Lead',
        currentActivity: 'Employee performance appraisal rubric and 360-degree feedback module',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
        department: 'Human Resources',
        designation: 'People Experience & Culture Lead'
      },
      {
        employeeId: 'TS-HR-005',
        employeeName: 'Gautam Nair',
        role: 'HR Systems & Payroll Specialist',
        currentActivity: 'Configuring Indian IT Act Section 115BAC tax regime withholding rules',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        department: 'Human Resources',
        designation: 'HR Systems & Payroll Specialist'
      },
      {
        employeeId: 'TS-FIN-001',
        employeeName: 'Lokesh',
        role: 'Finance Lead & Compliance Controller',
        currentActivity: 'Statutory EPF, ESI, Professional Tax, and TDS ledger sign-off',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
        department: 'Finance & Accounts',
        designation: 'Finance Controller & Lead'
      },
      {
        employeeId: 'TS-FIN-002',
        employeeName: 'Ritu Sen',
        role: 'Senior Payroll Specialist',
        currentActivity: 'Bank NEFT salary disbursement advice file generation & reconciliation',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        department: 'Finance & Accounts',
        designation: 'Senior Payroll Specialist'
      }
    ]
  },
  {
    id: 'PRJ-2026-006',
    name: 'FinTech Corporate Treasury & Card Settlement Rails',
    client: 'BharatPay Network',
    description: 'High-speed payment settlement switch handling automated merchant disbursement, chargeback auditing, and T+0 UPI reconciliation.',
    category: 'in_progress',
    priority: 'Critical',
    projectLead: {
      id: 'TS-FIN-003',
      name: 'Sunita Rao',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      role: 'Senior Tax & Audit Manager'
    },
    startDate: '2026-01-15',
    targetDate: '2026-10-15',
    progressPercentage: 80,
    requiredSkills: ['Finance Settlement', 'Java', 'PostgreSQL', 'PCI-DSS', 'UI/UX'],
    techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'React'],
    budget: '₹42,00,000',
    deliverables: [
      'Instant UPI Payment Switch V2',
      'Automated Merchant Settlement Ledger',
      'Audit-proof Chargeback Processing'
    ],
    teamMembers: [
      {
        employeeId: 'TS-FIN-003',
        employeeName: 'Sunita Rao',
        role: 'Tax & Audit Lead',
        currentActivity: 'Corporate quarterly GST and advance tax reconciliation audit',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        department: 'Finance & Accounts',
        designation: 'Senior Tax & Audit Manager'
      },
      {
        employeeId: 'TS-FIN-004',
        employeeName: 'Manish Tiwari',
        role: 'Accounts Payable Specialist',
        currentActivity: 'Vendor invoice reconciliation and automated 3-way PO matching',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        department: 'Finance & Accounts',
        designation: 'Accounts Payable Specialist'
      },
      {
        employeeId: 'TS-FIN-005',
        employeeName: 'Aarti Kulkarni',
        role: 'Billing & Invoicing Lead',
        currentActivity: 'Enterprise recurring billing engine and subscription invoice generation',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        department: 'Finance & Accounts',
        designation: 'Billing & Invoicing Lead'
      },
      {
        employeeId: 'TS-FIN-006',
        employeeName: 'Vishal Pandey',
        role: 'Financial Risk Analyst',
        currentActivity: 'Gross margin forecasting and customer burn rate predictive models',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        department: 'Finance & Accounts',
        designation: 'Financial Analyst'
      },
      {
        employeeId: 'TS-FIN-007',
        employeeName: 'Kalyani Das',
        role: 'Statutory Compliance Officer',
        currentActivity: 'Form 16 generation and quarterly TDS return filing validation',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        department: 'Finance & Accounts',
        designation: 'Statutory Compliance Officer'
      },
      {
        employeeId: 'TS-ENG-013',
        employeeName: 'Shreya Sengupta',
        role: 'UI/UX Product Designer',
        currentActivity: 'Designing institutional treasury analytics charts and settlement UX',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'UI/UX Product Designer'
      }
    ]
  },
  {
    id: 'PRJ-2026-007',
    name: 'AI Enterprise B2B Sales & Dynamic Lead Engine',
    client: 'Airtel Enterprise Global',
    description: 'AI-assisted sales qualification engine matching telecom product offerings with enterprise RFP requirements and automated proposal generation.',
    category: 'in_progress',
    priority: 'High',
    projectLead: {
      id: 'TS-SAL-001',
      name: 'Karan Malhotra',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      role: 'Vice President of Enterprise Sales'
    },
    startDate: '2026-03-10',
    targetDate: '2026-11-20',
    progressPercentage: 65,
    requiredSkills: ['Sales AI', 'Enterprise B2B', 'CRM Automation', 'Growth Strategy'],
    techStack: ['Python', 'LangChain', 'FastAPI', 'React', 'PostgreSQL'],
    budget: '₹48,00,000',
    deliverables: [
      'Automated RFP Bid Document Generator',
      'AI Lead Intent Score Dashboard',
      'Enterprise Deal Velocity Pipeline'
    ],
    teamMembers: [
      {
        employeeId: 'TS-SAL-001',
        employeeName: 'Karan Malhotra',
        role: 'VP & Executive Deal Sponsor',
        currentActivity: 'Executive sponsor for Fortune 500 telecom client deployments',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        department: 'Sales & Marketing',
        designation: 'Vice President of Enterprise Sales'
      },
      {
        employeeId: 'TS-SAL-002',
        employeeName: 'Pooja Hegde',
        role: 'Enterprise Account Executive',
        currentActivity: 'Managing enterprise telecom pilot accounts and RFP responses',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        department: 'Sales & Marketing',
        designation: 'Enterprise Account Executive'
      },
      {
        employeeId: 'TS-SAL-003',
        employeeName: 'Sameer Qureshi',
        role: 'Senior Growth & Product Marketer',
        currentActivity: 'Designing product demo sandbox environments and buyer journey tracking',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        department: 'Sales & Marketing',
        designation: 'Senior Growth & Product Marketer'
      },
      {
        employeeId: 'TS-SAL-004',
        employeeName: 'Varun Joshi',
        role: 'Strategic Partnerships Lead',
        currentActivity: 'Global cloud ecosystem partnerships and reseller agreement negotiations',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        department: 'Sales & Marketing',
        designation: 'Strategic Partnerships Lead'
      },
      {
        employeeId: 'TS-SAL-005',
        employeeName: 'Deepak Verma',
        role: 'Enterprise Sales Manager',
        currentActivity: 'Mid-market deal structuring and customer pilot POC tracking',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        department: 'Sales & Marketing',
        designation: 'Enterprise Sales Manager'
      },
      {
        employeeId: 'TS-SAL-006',
        employeeName: 'Nandini Saxena',
        role: 'Content & Brand Strategist',
        currentActivity: 'Authoring enterprise customer case studies and ROI whitepapers',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        department: 'Sales & Marketing',
        designation: 'Content & Brand Strategist'
      },
      {
        employeeId: 'TS-SAL-007',
        employeeName: 'Mohit Bhasin',
        role: 'Senior BDR (Business Development)',
        currentActivity: 'Automated AI lead qualification and outbound outreach pipeline tuning',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        department: 'Sales & Marketing',
        designation: 'Senior BDR (Business Development)'
      },
      {
        employeeId: 'TS-SAL-008',
        employeeName: 'Swati Pillai',
        role: 'Digital Campaign Manager',
        currentActivity: 'Omnichannel B2B campaign analytics and attribution telemetry',
        allocationPercentage: 100,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        department: 'Sales & Marketing',
        designation: 'Digital Campaign Manager'
      }
    ]
  },

  // =====================================================================
  // 2. UPCOMING PIPELINE PROJECTS (Company ki vasthunnavi)
  // =====================================================================
  {
    id: 'PRJ-2026-008',
    name: 'AI Logistics Fleet & Dynamic Route Optimizer',
    client: 'SwiftCargo International Logistics',
    description: 'Real-time automated vehicle tracking and AI-driven load optimization engine saving up to 18% fuel cost per delivery run with predictive vehicle maintenance.',
    category: 'pipeline',
    priority: 'Critical',
    projectLead: {
      id: 'TS-ENG-001',
      name: 'Madhu Saranya',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      role: 'Engineering Delivery Manager & Architect'
    },
    startDate: '2026-10-15',
    targetDate: '2027-04-30',
    progressPercentage: 15,
    requiredHeadcount: 3,
    requiredSkills: ['React', 'Python', 'FastAPI', 'Mapbox GL', 'Routing Algorithms'],
    techStack: ['Python', 'FastAPI', 'React', 'PostGIS', 'Redis', 'Kafka'],
    budget: '₹52,00,000',
    deliverables: [
      'Telematics IoT Gateway Ingestion',
      'Dynamic Genetic Routing Algorithm',
      'Fleet Dispatcher Web Portal',
      'Driver Mobile App'
    ],
    teamMembers: [] // Open for staffing from the 10 Bench Members!
  },
  {
    id: 'PRJ-2026-009',
    name: 'Telemedicine & Remote Patient Vitals Monitoring',
    client: 'Apollo Health Ventures',
    description: 'End-to-end encrypted video consultation platform integrating real-time Bluetooth health device feeds, e-prescriptions, and EHR compliance.',
    category: 'pipeline',
    priority: 'Medium',
    projectLead: {
      id: 'TS-IT-001',
      name: 'Kiran Patel',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      role: 'DevOps & Cloud Lead'
    },
    startDate: '2026-11-01',
    targetDate: '2027-05-31',
    progressPercentage: 5,
    requiredHeadcount: 2,
    requiredSkills: ['WebRTC', 'React Native', 'HIPAA Compliance', 'Node.js'],
    techStack: ['WebRTC', 'React Native', 'Node.js', 'MongoDB', 'Socket.io'],
    budget: '₹35,00,000',
    deliverables: [
      'HIPAA-Compliant WebRTC Video Stream',
      'Bluetooth IoT Vitals Monitor Link',
      'Digital Doctor Prescription Vault'
    ],
    teamMembers: []
  },

  // =====================================================================
  // 3. COMPLETED / DELIVERED PROJECTS (Finished Deliveries)
  // =====================================================================
  {
    id: 'PRJ-2025-001',
    name: 'Taslio Core HRMS Platform v1.0',
    client: 'Taslio Technologies Corporate (Internal)',
    description: 'Comprehensive enterprise human resource management suite with GPS geofenced attendance, biometric payroll reconciliation, and statutory KYC vault.',
    category: 'completed',
    priority: 'High',
    projectLead: {
      id: 'TS-ENG-001',
      name: 'Madhu Saranya',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      role: 'Engineering Delivery Manager & Architect'
    },
    startDate: '2025-10-01',
    completionDate: '2026-08-31',
    progressPercentage: 100,
    requiredSkills: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Payroll Rules'],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Web Workers'],
    budget: '₹30,00,000',
    deliverables: [
      'Geo-fenced Mobile Attendance Engine',
      'Indian IT Act Compliant Payroll & Payslip PDF',
      'Role-based Access Control (7 Corporate Roles)'
    ],
    teamMembers: [
      {
        employeeId: 'TS-ENG-017',
        employeeName: 'Rohan Gupta',
        role: 'Lead Full-Stack Developer',
        allocationPercentage: 0,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Software Engineer I'
      },
      {
        employeeId: 'TS-ENG-002',
        employeeName: 'Kavya Nair',
        role: 'Lead UI/UX Architect',
        allocationPercentage: 0,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Senior Frontend Architect'
      }
    ]
  },
  {
    id: 'PRJ-2025-002',
    name: 'FinTech Payment Gateway & Instant Settlement Switch',
    client: 'BharatPay Network',
    description: 'High-throughput UPI and card processing switch handling 1,200 TPS with automated T+0 settlement cycles and banking reconciliation.',
    category: 'completed',
    priority: 'Critical',
    projectLead: {
      id: 'TS-FIN-001',
      name: 'Lokesh',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      role: 'Finance Controller & Lead'
    },
    startDate: '2025-08-15',
    completionDate: '2026-06-30',
    progressPercentage: 100,
    requiredSkills: ['Java Spring Boot', 'Kafka', 'PostgreSQL', 'PCI-DSS'],
    techStack: ['Java Spring Boot', 'PostgreSQL', 'Kafka', 'Redis', 'PCI-DSS'],
    budget: '₹60,00,000',
    deliverables: [
      'High-throughput UPI Payment Switch',
      'Automated Bank Dispute Resolution API',
      'PCI-DSS Compliance Certification'
    ],
    teamMembers: [
      {
        employeeId: 'TS-ENG-003',
        employeeName: 'Rahul Varma',
        role: 'Payment Switch Architect',
        allocationPercentage: 0,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        department: 'Engineering',
        designation: 'Staff Backend Engineer'
      }
    ]
  }
];

// =======================================================================
// BENCH TALENT POOL DETAILS (The 10 Available Employees)
// =======================================================================
export const BENCH_PROFILES_MAP: Record<string, { benchActivity: string; primarySkills: string[] }> = {
  'TS-ENG-011': {
    benchActivity: 'Internal Java/Cloud Architecture R&D & Certifications • Ready for immediate deployment',
    primarySkills: ['Java 21', 'Spring Boot', 'AWS Cloud', 'Docker', 'REST APIs']
  },
  'TS-ENG-018': {
    benchActivity: 'Upskilling on React Native Mobile & UI Design Systems • Ready for deployment',
    primarySkills: ['React Native', 'Mobile UI', 'JavaScript', 'CSS3/Tailwind', 'Expo']
  },
  'TS-ENG-015': {
    benchActivity: 'Cypress / Playwright Framework Modernization & Test Suite Refactoring',
    primarySkills: ['Cypress', 'Playwright', 'Selenium', 'API Automation', 'Jest']
  },
  'TS-IT-006': {
    benchActivity: 'Internal Enterprise Asset Audit & Device Fleet Maintenance Telemetry',
    primarySkills: ['Hardware Ops', 'MDM Deployment', 'Network Config', 'Linux Helpdesk']
  },
  'TS-FIN-008': {
    benchActivity: 'Reconciling Annual Financial Statements & Available for Project Staffing',
    primarySkills: ['Treasury Accounts', 'Excel Financial Models', 'Tally Prime', 'Statutory Audit']
  },
  'TS-OPS-006': {
    benchActivity: 'Workplace Operations Modernization & Logistics Vendor RFP Evaluations',
    primarySkills: ['Operations Dispatch', 'Vendor Management', 'Fleet Coordination', 'Facilities']
  },
  'TS-SAL-009': {
    benchActivity: 'Q4 Customer Success Playbook & Client Onboarding Research',
    primarySkills: ['Customer Success', 'Account Retention', 'CRM Telemetry', 'B2B Client Engagement']
  },
  'TS-GIS-007': {
    benchActivity: 'Satellite Lidar Benchmark Study & Advanced Spatial Cartography Training',
    primarySkills: ['Spatial Cartography', 'QGIS', 'ArcGIS Pro', 'Map Styling', 'GeoTIFF']
  },
  'TS-HR-006': {
    benchActivity: 'Campus Recruitment Drive Planning & Technical Talent Pipeline Sourcing',
    primarySkills: ['Talent Sourcing', 'ATS Systems', 'Candidate Screening', 'Employee Engagement']
  },
  'TS-ENG-016': {
    benchActivity: 'Bench R&D: gRPC & High-Throughput Distributed Cache Benchmarking',
    primarySkills: ['Systems Programming', 'gRPC', 'Golang', 'Redis Caching', 'Linux Kernels']
  }
};

// =======================================================================
// HELPER: Resolve Individual Employee Project Profile
// =======================================================================
export function getEmployeeProjectProfile(emp: Employee): EmployeeProjectProfile {
  // Check if explicitly on the 10 Bench Members
  if (BENCH_EMPLOYEE_IDS.has(emp.id)) {
    const benchInfo = BENCH_PROFILES_MAP[emp.id] || {
      benchActivity: 'Available on Bench Pool for immediate client project allocation',
      primarySkills: [emp.department, 'Technical Architecture', 'Quality Assurance']
    };

    return {
      capacityStatus: 'Available on Bench',
      allocationPercentage: 0,
      canTakeAnotherProject: true,
      benchActivity: benchInfo.benchActivity,
      primarySkills: benchInfo.primarySkills,
      pastProjects: [
        {
          id: 'PRJ-2025-001',
          name: 'Taslio Core HRMS Platform v1.0',
          client: 'Taslio Technologies Corporate',
          role: emp.designation,
          duration: 'Oct 2025 – Aug 2026',
          completedDate: '31-Aug-2026',
          techStack: benchInfo.primarySkills.slice(0, 3),
          description: `Delivered module enhancements and quality assurance for ${emp.department}.`,
          outcome: 'Successfully handed over to production operations with 100% signoff.'
        }
      ]
    };
  }

  // Otherwise, the employee is allocated to an active project!
  // Find which active project this employee belongs to
  let assignedProject = INITIAL_PROJECTS.find(p =>
    p.category === 'in_progress' && p.teamMembers.some(m => m.employeeId === emp.id)
  );

  // Fallback to Project 1 if not explicitly found in team list
  if (!assignedProject) {
    assignedProject = INITIAL_PROJECTS[0];
  }

  const memberInfo = assignedProject.teamMembers.find(m => m.employeeId === emp.id);
  const role = memberInfo ? memberInfo.role : emp.designation;
  const activity = memberInfo?.currentActivity || `Core contribution to ${assignedProject.name} deliverables and architecture`;
  const allocation = memberInfo?.allocationPercentage || 100;

  return {
    capacityStatus: allocation === 100 ? '100% Fully Allocated' : '50% Partially Allocated',
    allocationPercentage: allocation,
    canTakeAnotherProject: allocation < 100,
    rollOffDate: assignedProject.targetDate || '30-Nov-2026',
    primarySkills: assignedProject.requiredSkills,
    currentProject: {
      projectId: assignedProject.id,
      projectName: assignedProject.name,
      client: assignedProject.client,
      role: role,
      currentActivity: activity,
      allocationPercentage: allocation,
      startDate: assignedProject.startDate,
      rollOffDate: assignedProject.targetDate,
      projectManager: assignedProject.projectLead.name,
      canTakeAnotherProject: allocation < 100
    },
    pastProjects: [
      {
        id: 'PRJ-2025-001',
        name: 'Taslio Core HRMS Platform v1.0',
        client: 'Taslio Technologies Corporate',
        role: `${emp.designation}`,
        duration: 'Nov 2025 – Jul 2026',
        completedDate: '31-Jul-2026',
        techStack: assignedProject.techStack.slice(0, 3),
        description: `Delivered core modules and statutory compliance features for ${emp.department}.`,
        outcome: 'Deployed to production across corporate teams with zero critical regressions.'
      }
    ]
  };
}
