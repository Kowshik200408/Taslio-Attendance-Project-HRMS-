import { Employee, AttendanceRecord, AttendanceStatus, RegularizationRequest, PayrollRunSummary, AuditLogEntry, LeaveApplication } from '../types/hrms';

export const DEPARTMENTS = [
  "Engineering",
  "IT & Infrastructure",
  "Finance & Accounts",
  "Operations & Logistics",
  "Sales & Marketing",
  "GIS & Mapping",
  "Human Resources"
];

export const DEPARTMENT_METADATA: Record<string, { head: string; code: string; icon: string; description: string }> = {
  "Engineering": {
    "head": "Madhu Saranya (Dept Manager)",
    "code": "ENG",
    "icon": "Code2",
    "description": "Core software engineering, full-stack architecture, and mobile development."
  },
  "IT & Infrastructure": {
    "head": "Kiran Patel (DevOps Lead)",
    "code": "IT",
    "icon": "Server",
    "description": "Cloud infrastructure, internal networks, IT assets, and security operations."
  },
  "Finance & Accounts": {
    "head": "Lokesh (Accounts Controller)",
    "code": "FIN",
    "icon": "CreditCard",
    "description": "Corporate payroll, statutory compliance, audit, and accounts payable."
  },
  "Operations & Logistics": {
    "head": "Sneha Kulkarni (Operations Manager)",
    "code": "OPS",
    "icon": "Boxes",
    "description": "Workplace administration, vendor coordination, and daily operations."
  },
  "Sales & Marketing": {
    "head": "Karan Malhotra (VP Sales)",
    "code": "SAL",
    "icon": "TrendingUp",
    "description": "Enterprise client acquisition, product marketing, and brand growth."
  },
  "GIS & Mapping": {
    "head": "Manish Gupta (Lead GIS Analyst)",
    "code": "GIS",
    "icon": "MapPin",
    "description": "Spatial analytics, geo-referencing, and satellite mapping systems."
  },
  "Human Resources": {
    "head": "Bhargavi (HR Business Partner)",
    "code": "HR",
    "icon": "Users",
    "description": "Talent acquisition, employee lifecycle, KYC compliance, and policies."
  }
};

export const DESIGNATIONS = [
  'Senior Frontend Architect',
  'Software Development Engineer II',
  'Full Stack Developer',
  'Cloud & DevOps Engineer',
  'IT Systems Administrator',
  'Accounts Controller',
  'Senior Payroll Specialist',
  'Operations Associate',
  'Operations Manager',
  'Enterprise Sales Lead',
  'Marketing Specialist',
  'Lead GIS Analyst',
  'GIS Data Specialist',
  'HR Business Partner',
  'Talent Acquisition Specialist'
];

export const MOCK_EMPLOYEES: Employee[] = [
  {
    "id": "TS-ENG-001",
    "companyId": "TASLIO-CORP",
    "name": "Madhu Saranya",
    "preferredName": "Madhu",
    "email": "madhu.saranya@taslio.com",
    "phone": "+91 9876500000",
    "gender": "Female",
    "dob": "1991-01-10",
    "department": "Engineering",
    "designation": "Department Manager & Architect",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2023-01-10",
    "workMode": "Hybrid",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8000",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1000F"
    },
    "salary": {
      "basic": 72500,
      "hra": 36250,
      "specialAllowance": 36250,
      "bonus": 0,
      "gross": 145000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 11600,
      "totalDeductions": 13600,
      "netSalary": 131400
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-1",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4000",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-2",
        "type": "PAN Card",
        "documentNumber": "ABCDE1000F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-002",
    "companyId": "TASLIO-CORP",
    "name": "Kavya Nair",
    "preferredName": "Kavya",
    "email": "kavya.nair@taslio.com",
    "phone": "+91 9876500037",
    "gender": "Female",
    "dob": "1992-02-11",
    "department": "Engineering",
    "designation": "Senior Frontend Architect",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2024-02-11",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8023",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1001F"
    },
    "salary": {
      "basic": 55000,
      "hra": 27500,
      "specialAllowance": 27500,
      "bonus": 0,
      "gross": 110000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 8800,
      "totalDeductions": 10800,
      "netSalary": 99200
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-3",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4017",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-4",
        "type": "PAN Card",
        "documentNumber": "ABCDE1001F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-003",
    "companyId": "TASLIO-CORP",
    "name": "Rahul Varma",
    "preferredName": "Rahul",
    "email": "rahul.varma@taslio.com",
    "phone": "+91 9876500074",
    "gender": "Male",
    "dob": "1993-03-12",
    "department": "Engineering",
    "designation": "Staff Backend Engineer",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2025-03-12",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8046",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1002F"
    },
    "salary": {
      "basic": 62500,
      "hra": 31250,
      "specialAllowance": 31250,
      "bonus": 0,
      "gross": 125000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 10000,
      "totalDeductions": 12000,
      "netSalary": 113000
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-5",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4034",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-6",
        "type": "PAN Card",
        "documentNumber": "ABCDE1002F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-004",
    "companyId": "TASLIO-CORP",
    "name": "Priyesh Patel",
    "preferredName": "Priyesh",
    "email": "priyesh.patel@taslio.com",
    "phone": "+91 9876500111",
    "gender": "Male",
    "dob": "1994-04-13",
    "department": "Engineering",
    "designation": "Senior Full Stack Developer",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2023-04-13",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8069",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1003F"
    },
    "salary": {
      "basic": 47500,
      "hra": 23750,
      "specialAllowance": 23750,
      "bonus": 0,
      "gross": 95000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7600,
      "totalDeductions": 9600,
      "netSalary": 85400
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-7",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4051",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-8",
        "type": "PAN Card",
        "documentNumber": "ABCDE1003F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-005",
    "companyId": "TASLIO-CORP",
    "name": "Suresh Reddy",
    "preferredName": "Suresh",
    "email": "suresh.reddy@taslio.com",
    "phone": "+91 9876500148",
    "gender": "Male",
    "dob": "1995-05-14",
    "department": "Engineering",
    "designation": "QA Automation Lead",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2024-05-14",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8092",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1004F"
    },
    "salary": {
      "basic": 45000,
      "hra": 22500,
      "specialAllowance": 22500,
      "bonus": 0,
      "gross": 90000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7200,
      "totalDeductions": 9200,
      "netSalary": 80800
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-9",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4068",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-10",
        "type": "PAN Card",
        "documentNumber": "ABCDE1004F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-006",
    "companyId": "TASLIO-CORP",
    "name": "Divya Iyer",
    "preferredName": "Divya",
    "email": "divya.iyer@taslio.com",
    "phone": "+91 9876500185",
    "gender": "Female",
    "dob": "1996-06-15",
    "department": "Engineering",
    "designation": "Frontend Engineer (React)",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2025-06-15",
    "workMode": "Remote",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8115",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1005F"
    },
    "salary": {
      "basic": 41000,
      "hra": 20500,
      "specialAllowance": 20500,
      "bonus": 0,
      "gross": 82000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6560,
      "totalDeductions": 8560,
      "netSalary": 73440
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-11",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4085",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-12",
        "type": "PAN Card",
        "documentNumber": "ABCDE1005F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-007",
    "companyId": "TASLIO-CORP",
    "name": "Nikhil Chawla",
    "preferredName": "Nikhil",
    "email": "nikhil.chawla@taslio.com",
    "phone": "+91 9876500222",
    "gender": "Male",
    "dob": "1997-07-16",
    "department": "Engineering",
    "designation": "Backend Engineer (Node/Go)",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2023-07-16",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8138",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1006F"
    },
    "salary": {
      "basic": 42500,
      "hra": 21250,
      "specialAllowance": 21250,
      "bonus": 0,
      "gross": 85000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6800,
      "totalDeductions": 8800,
      "netSalary": 76200
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-13",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4102",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-14",
        "type": "PAN Card",
        "documentNumber": "ABCDE1006F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-008",
    "companyId": "TASLIO-CORP",
    "name": "Ananya Sharma",
    "preferredName": "Ananya",
    "email": "ananya.sharma@taslio.com",
    "phone": "+91 9876500259",
    "gender": "Female",
    "dob": "1998-08-17",
    "department": "Engineering",
    "designation": "Full Stack Engineer II",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2024-08-17",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8161",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1007F"
    },
    "salary": {
      "basic": 39000,
      "hra": 19500,
      "specialAllowance": 19500,
      "bonus": 0,
      "gross": 78000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6240,
      "totalDeductions": 8240,
      "netSalary": 69760
    },
    "kycStatus": "Pending",
    "kycDocuments": [
      {
        "id": "doc-15",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4119",
        "uploadDate": "2026-08-15",
        "status": "Pending",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-16",
        "type": "PAN Card",
        "documentNumber": "ABCDE1007F",
        "uploadDate": "2026-08-15",
        "status": "Pending",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-009",
    "companyId": "TASLIO-CORP",
    "name": "Aditya Kulkarni",
    "preferredName": "Aditya",
    "email": "aditya.kulkarni@taslio.com",
    "phone": "+91 9876500296",
    "gender": "Male",
    "dob": "1991-09-18",
    "department": "Engineering",
    "designation": "Android & Flutter Developer",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2025-09-18",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8184",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1008F"
    },
    "salary": {
      "basic": 44000,
      "hra": 22000,
      "specialAllowance": 22000,
      "bonus": 0,
      "gross": 88000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7040,
      "totalDeductions": 9040,
      "netSalary": 78960
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-17",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4136",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-18",
        "type": "PAN Card",
        "documentNumber": "ABCDE1008F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-010",
    "companyId": "TASLIO-CORP",
    "name": "Pooja Bhatt",
    "preferredName": "Pooja",
    "email": "pooja.bhatt@taslio.com",
    "phone": "+91 9876500333",
    "gender": "Female",
    "dob": "1992-01-19",
    "department": "Engineering",
    "designation": "iOS Mobile Developer",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2023-01-19",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8207",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1009F"
    },
    "salary": {
      "basic": 43000,
      "hra": 21500,
      "specialAllowance": 21500,
      "bonus": 0,
      "gross": 86000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6880,
      "totalDeductions": 8880,
      "netSalary": 77120
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-19",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4153",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-20",
        "type": "PAN Card",
        "documentNumber": "ABCDE1009F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-011",
    "companyId": "TASLIO-CORP",
    "name": "Tarun Saxena",
    "preferredName": "Tarun",
    "email": "tarun.saxena@taslio.com",
    "phone": "+91 9876500370",
    "gender": "Male",
    "dob": "1993-02-20",
    "department": "Engineering",
    "designation": "Software Engineer (Java/Cloud)",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2024-02-20",
    "workMode": "On-Site",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8230",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1010F"
    },
    "salary": {
      "basic": 37500,
      "hra": 18750,
      "specialAllowance": 18750,
      "bonus": 0,
      "gross": 75000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6000,
      "totalDeductions": 8000,
      "netSalary": 67000
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-21",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4170",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-22",
        "type": "PAN Card",
        "documentNumber": "ABCDE1010F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-012",
    "companyId": "TASLIO-CORP",
    "name": "Arjun Rampal",
    "preferredName": "Arjun",
    "email": "arjun.rampal@taslio.com",
    "phone": "+91 9876500407",
    "gender": "Male",
    "dob": "1994-03-21",
    "department": "Engineering",
    "designation": "DevOps & SRE Specialist",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2025-03-21",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8253",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1011F"
    },
    "salary": {
      "basic": 52500,
      "hra": 26250,
      "specialAllowance": 26250,
      "bonus": 0,
      "gross": 105000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 8400,
      "totalDeductions": 10400,
      "netSalary": 94600
    },
    "kycStatus": "Under Review",
    "kycDocuments": [
      {
        "id": "doc-23",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4187",
        "uploadDate": "2026-08-15",
        "status": "Under Review",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-24",
        "type": "PAN Card",
        "documentNumber": "ABCDE1011F",
        "uploadDate": "2026-08-15",
        "status": "Under Review",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-013",
    "companyId": "TASLIO-CORP",
    "name": "Shreya Sengupta",
    "preferredName": "Shreya",
    "email": "shreya.sengupta@taslio.com",
    "phone": "+91 9876500444",
    "gender": "Female",
    "dob": "1995-04-22",
    "department": "Engineering",
    "designation": "UI/UX Product Designer",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2023-04-22",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8276",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1012F"
    },
    "salary": {
      "basic": 46000,
      "hra": 23000,
      "specialAllowance": 23000,
      "bonus": 0,
      "gross": 92000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7360,
      "totalDeductions": 9360,
      "netSalary": 82640
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-25",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4204",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-26",
        "type": "PAN Card",
        "documentNumber": "ABCDE1012F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-014",
    "companyId": "TASLIO-CORP",
    "name": "Abhishek Roy",
    "preferredName": "Abhishek",
    "email": "abhishek.roy@taslio.com",
    "phone": "+91 9876500481",
    "gender": "Male",
    "dob": "1996-05-23",
    "department": "Engineering",
    "designation": "Data Engineer (Pipelines)",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2024-05-23",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8299",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1013F"
    },
    "salary": {
      "basic": 49000,
      "hra": 24500,
      "specialAllowance": 24500,
      "bonus": 0,
      "gross": 98000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7840,
      "totalDeductions": 9840,
      "netSalary": 88160
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-27",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4221",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-28",
        "type": "PAN Card",
        "documentNumber": "ABCDE1013F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-015",
    "companyId": "TASLIO-CORP",
    "name": "Neha Deshmukh",
    "preferredName": "Neha",
    "email": "neha.deshmukh@taslio.com",
    "phone": "+91 9876500518",
    "gender": "Female",
    "dob": "1997-06-24",
    "department": "Engineering",
    "designation": "QA Test Automation Engineer",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2025-06-24",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8322",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1014F"
    },
    "salary": {
      "basic": 34000,
      "hra": 17000,
      "specialAllowance": 17000,
      "bonus": 0,
      "gross": 68000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5440,
      "totalDeductions": 7440,
      "netSalary": 60560
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-29",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4238",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-30",
        "type": "PAN Card",
        "documentNumber": "ABCDE1014F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-016",
    "companyId": "TASLIO-CORP",
    "name": "Gaurav Yadav",
    "preferredName": "Gaurav",
    "email": "gaurav.yadav@taslio.com",
    "phone": "+91 9876500555",
    "gender": "Male",
    "dob": "1998-07-25",
    "department": "Engineering",
    "designation": "Systems & API Developer",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2023-07-10",
    "workMode": "Hybrid",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8345",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1015F"
    },
    "salary": {
      "basic": 36000,
      "hra": 18000,
      "specialAllowance": 18000,
      "bonus": 0,
      "gross": 72000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5760,
      "totalDeductions": 7760,
      "netSalary": 64240
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-31",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4255",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-32",
        "type": "PAN Card",
        "documentNumber": "ABCDE1015F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-017",
    "companyId": "TASLIO-CORP",
    "name": "Rohan Gupta",
    "preferredName": "Rohan",
    "email": "rohan.gupta@taslio.com",
    "phone": "+91 9876500592",
    "gender": "Male",
    "dob": "1991-08-26",
    "department": "Engineering",
    "designation": "Software Engineer I",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2024-08-11",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8368",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1016F"
    },
    "salary": {
      "basic": 32500,
      "hra": 16250,
      "specialAllowance": 16250,
      "bonus": 0,
      "gross": 65000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5200,
      "lopDeduction": 2097,
      "totalDeductions": 9297,
      "netSalary": 55703,
      "monthDays": 31,
      "workingDays": 22,
      "presentDays": 20,
      "paidLeaves": 1,
      "absentDays": 1,
      "lopDays": 1,
      "payableDays": 21
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-33",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4272",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-34",
        "type": "PAN Card",
        "documentNumber": "ABCDE1016F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-ENG-018",
    "companyId": "TASLIO-CORP",
    "name": "Lavanya Swaminathan",
    "preferredName": "Lavanya",
    "email": "lavanya.swaminathan@taslio.com",
    "phone": "+91 9876500629",
    "gender": "Female",
    "dob": "1992-09-27",
    "department": "Engineering",
    "designation": "Junior Frontend Developer",
    "reportingManager": "Madhu Saranya (Dept Manager)",
    "joiningDate": "2025-09-12",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8391",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1017F"
    },
    "salary": {
      "basic": 27500,
      "hra": 13750,
      "specialAllowance": 13750,
      "bonus": 0,
      "gross": 55000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4400,
      "totalDeductions": 6400,
      "netSalary": 48600
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-35",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4289",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-36",
        "type": "PAN Card",
        "documentNumber": "ABCDE1017F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-IT-001",
    "companyId": "TASLIO-CORP",
    "name": "Kiran Patel",
    "preferredName": "Kiran",
    "email": "kiran.patel@taslio.com",
    "phone": "+91 9876500666",
    "gender": "Male",
    "dob": "1993-01-10",
    "department": "IT & Infrastructure",
    "designation": "DevOps & Cloud Lead",
    "reportingManager": "Kiran Patel (DevOps Lead)",
    "joiningDate": "2023-01-13",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8414",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1018F"
    },
    "salary": {
      "basic": 60000,
      "hra": 30000,
      "specialAllowance": 30000,
      "bonus": 0,
      "gross": 120000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 9600,
      "totalDeductions": 11600,
      "netSalary": 108400
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-37",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4306",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-38",
        "type": "PAN Card",
        "documentNumber": "ABCDE1018F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-IT-002",
    "companyId": "TASLIO-CORP",
    "name": "Harish Choudhury",
    "preferredName": "Harish",
    "email": "harish.choudhury@taslio.com",
    "phone": "+91 9876500703",
    "gender": "Male",
    "dob": "1994-02-11",
    "department": "IT & Infrastructure",
    "designation": "Lead Cloud Architect (GCP/AWS)",
    "reportingManager": "Kiran Patel (DevOps Lead)",
    "joiningDate": "2024-02-14",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8437",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1019F"
    },
    "salary": {
      "basic": 67500,
      "hra": 33750,
      "specialAllowance": 33750,
      "bonus": 0,
      "gross": 135000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 10800,
      "totalDeductions": 12800,
      "netSalary": 122200
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-39",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4323",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-40",
        "type": "PAN Card",
        "documentNumber": "ABCDE1019F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-IT-003",
    "companyId": "TASLIO-CORP",
    "name": "Ritesh Agrawal",
    "preferredName": "Ritesh",
    "email": "ritesh.agrawal@taslio.com",
    "phone": "+91 9876500740",
    "gender": "Male",
    "dob": "1995-03-12",
    "department": "IT & Infrastructure",
    "designation": "Senior Systems Administrator",
    "reportingManager": "Kiran Patel (DevOps Lead)",
    "joiningDate": "2025-03-15",
    "workMode": "Remote",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8460",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1020F"
    },
    "salary": {
      "basic": 39000,
      "hra": 19500,
      "specialAllowance": 19500,
      "bonus": 0,
      "gross": 78000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6240,
      "totalDeductions": 8240,
      "netSalary": 69760
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-41",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4340",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-42",
        "type": "PAN Card",
        "documentNumber": "ABCDE1020F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-IT-004",
    "companyId": "TASLIO-CORP",
    "name": "Vikram Sethi",
    "preferredName": "Vikram",
    "email": "vikram.sethi@taslio.com",
    "phone": "+91 9876500777",
    "gender": "Male",
    "dob": "1996-04-13",
    "department": "IT & Infrastructure",
    "designation": "Network & InfoSec Engineer",
    "reportingManager": "Kiran Patel (DevOps Lead)",
    "joiningDate": "2023-04-16",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8483",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1021F"
    },
    "salary": {
      "basic": 46000,
      "hra": 23000,
      "specialAllowance": 23000,
      "bonus": 0,
      "gross": 92000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7360,
      "totalDeductions": 9360,
      "netSalary": 82640
    },
    "kycStatus": "Pending",
    "kycDocuments": [
      {
        "id": "doc-43",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4357",
        "uploadDate": "2026-08-15",
        "status": "Pending",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-44",
        "type": "PAN Card",
        "documentNumber": "ABCDE1021F",
        "uploadDate": "2026-08-15",
        "status": "Pending",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-IT-005",
    "companyId": "TASLIO-CORP",
    "name": "Shruti Menon",
    "preferredName": "Shruti",
    "email": "shruti.menon@taslio.com",
    "phone": "+91 9876500814",
    "gender": "Female",
    "dob": "1997-05-14",
    "department": "IT & Infrastructure",
    "designation": "Database Administrator (PostgreSQL)",
    "reportingManager": "Kiran Patel (DevOps Lead)",
    "joiningDate": "2024-05-17",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8506",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1022F"
    },
    "salary": {
      "basic": 44000,
      "hra": 22000,
      "specialAllowance": 22000,
      "bonus": 0,
      "gross": 88000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7040,
      "totalDeductions": 9040,
      "netSalary": 78960
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-45",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4374",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-46",
        "type": "PAN Card",
        "documentNumber": "ABCDE1022F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-IT-006",
    "companyId": "TASLIO-CORP",
    "name": "Ashwin Nair",
    "preferredName": "Ashwin",
    "email": "ashwin.nair@taslio.com",
    "phone": "+91 9876500851",
    "gender": "Male",
    "dob": "1998-06-15",
    "department": "IT & Infrastructure",
    "designation": "IT Support & Asset Specialist",
    "reportingManager": "Kiran Patel (DevOps Lead)",
    "joiningDate": "2025-06-18",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8529",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1023F"
    },
    "salary": {
      "basic": 26000,
      "hra": 13000,
      "specialAllowance": 13000,
      "bonus": 0,
      "gross": 52000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4160,
      "totalDeductions": 6160,
      "netSalary": 45840
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-47",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4391",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-48",
        "type": "PAN Card",
        "documentNumber": "ABCDE1023F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-IT-007",
    "companyId": "TASLIO-CORP",
    "name": "Praveen Kumar",
    "preferredName": "Praveen",
    "email": "praveen.kumar@taslio.com",
    "phone": "+91 9876500888",
    "gender": "Male",
    "dob": "1991-07-16",
    "department": "IT & Infrastructure",
    "designation": "Security Compliance Analyst",
    "reportingManager": "Kiran Patel (DevOps Lead)",
    "joiningDate": "2023-07-19",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8552",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1024F"
    },
    "salary": {
      "basic": 42000,
      "hra": 21000,
      "specialAllowance": 21000,
      "bonus": 0,
      "gross": 84000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6720,
      "totalDeductions": 8720,
      "netSalary": 75280
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-49",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4408",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-50",
        "type": "PAN Card",
        "documentNumber": "ABCDE1024F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-IT-008",
    "companyId": "TASLIO-CORP",
    "name": "Aakash Verma",
    "preferredName": "Aakash",
    "email": "aakash.verma@taslio.com",
    "phone": "+91 9876500925",
    "gender": "Male",
    "dob": "1992-08-17",
    "department": "IT & Infrastructure",
    "designation": "Linux Systems Engineer",
    "reportingManager": "Kiran Patel (DevOps Lead)",
    "joiningDate": "2024-08-20",
    "workMode": "On-Site",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8575",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1025F"
    },
    "salary": {
      "basic": 34000,
      "hra": 17000,
      "specialAllowance": 17000,
      "bonus": 0,
      "gross": 68000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5440,
      "totalDeductions": 7440,
      "netSalary": 60560
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-51",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4425",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-52",
        "type": "PAN Card",
        "documentNumber": "ABCDE1025F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-FIN-001",
    "companyId": "TASLIO-CORP",
    "name": "Lokesh",
    "preferredName": "Lokesh",
    "email": "lokesh@taslio.com",
    "phone": "+91 9876500962",
    "gender": "Male",
    "dob": "1993-09-18",
    "department": "Finance & Accounts",
    "designation": "Accounts Controller & Lead",
    "reportingManager": "Lokesh (Accounts Controller)",
    "joiningDate": "2025-09-21",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8598",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1026F"
    },
    "salary": {
      "basic": 69000,
      "hra": 34500,
      "specialAllowance": 34500,
      "bonus": 0,
      "gross": 138000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 11040,
      "totalDeductions": 13040,
      "netSalary": 124960
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-53",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4442",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-54",
        "type": "PAN Card",
        "documentNumber": "ABCDE1026F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-FIN-002",
    "companyId": "TASLIO-CORP",
    "name": "Ritu Sen",
    "preferredName": "Ritu",
    "email": "ritu.sen@taslio.com",
    "phone": "+91 9876500999",
    "gender": "Female",
    "dob": "1994-01-19",
    "department": "Finance & Accounts",
    "designation": "Senior Payroll Specialist",
    "reportingManager": "Lokesh (Accounts Controller)",
    "joiningDate": "2023-01-22",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8621",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1027F"
    },
    "salary": {
      "basic": 39000,
      "hra": 19500,
      "specialAllowance": 19500,
      "bonus": 0,
      "gross": 78000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6240,
      "totalDeductions": 8240,
      "netSalary": 69760
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-55",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4459",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-56",
        "type": "PAN Card",
        "documentNumber": "ABCDE1027F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-FIN-003",
    "companyId": "TASLIO-CORP",
    "name": "Sunita Rao",
    "preferredName": "Sunita",
    "email": "sunita.rao@taslio.com",
    "phone": "+91 9876501036",
    "gender": "Female",
    "dob": "1995-02-20",
    "department": "Finance & Accounts",
    "designation": "Senior Tax & Audit Manager",
    "reportingManager": "Lokesh (Accounts Controller)",
    "joiningDate": "2024-02-23",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8644",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1028F"
    },
    "salary": {
      "basic": 51000,
      "hra": 25500,
      "specialAllowance": 25500,
      "bonus": 0,
      "gross": 102000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 8160,
      "totalDeductions": 10160,
      "netSalary": 91840
    },
    "kycStatus": "Under Review",
    "kycDocuments": [
      {
        "id": "doc-57",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4476",
        "uploadDate": "2026-08-15",
        "status": "Under Review",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-58",
        "type": "PAN Card",
        "documentNumber": "ABCDE1028F",
        "uploadDate": "2026-08-15",
        "status": "Under Review",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-FIN-004",
    "companyId": "TASLIO-CORP",
    "name": "Manish Tiwari",
    "preferredName": "Manish",
    "email": "manish.tiwari@taslio.com",
    "phone": "+91 9876501073",
    "gender": "Male",
    "dob": "1996-03-21",
    "department": "Finance & Accounts",
    "designation": "Accounts Payable Specialist",
    "reportingManager": "Lokesh (Accounts Controller)",
    "joiningDate": "2025-03-24",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8667",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1029F"
    },
    "salary": {
      "basic": 31000,
      "hra": 15500,
      "specialAllowance": 15500,
      "bonus": 0,
      "gross": 62000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4960,
      "totalDeductions": 6960,
      "netSalary": 55040
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-59",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4493",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-60",
        "type": "PAN Card",
        "documentNumber": "ABCDE1029F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-FIN-005",
    "companyId": "TASLIO-CORP",
    "name": "Aarti Kulkarni",
    "preferredName": "Aarti",
    "email": "aarti.kulkarni@taslio.com",
    "phone": "+91 9876501110",
    "gender": "Female",
    "dob": "1997-04-22",
    "department": "Finance & Accounts",
    "designation": "Billing & Invoicing Lead",
    "reportingManager": "Lokesh (Accounts Controller)",
    "joiningDate": "2023-04-10",
    "workMode": "Hybrid",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8690",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1030F"
    },
    "salary": {
      "basic": 35000,
      "hra": 17500,
      "specialAllowance": 17500,
      "bonus": 0,
      "gross": 70000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5600,
      "totalDeductions": 7600,
      "netSalary": 62400
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-61",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4510",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-62",
        "type": "PAN Card",
        "documentNumber": "ABCDE1030F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-FIN-006",
    "companyId": "TASLIO-CORP",
    "name": "Vishal Pandey",
    "preferredName": "Vishal",
    "email": "vishal.pandey@taslio.com",
    "phone": "+91 9876501147",
    "gender": "Male",
    "dob": "1998-05-23",
    "department": "Finance & Accounts",
    "designation": "Financial Analyst",
    "reportingManager": "Lokesh (Accounts Controller)",
    "joiningDate": "2024-05-11",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8713",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1031F"
    },
    "salary": {
      "basic": 41000,
      "hra": 20500,
      "specialAllowance": 20500,
      "bonus": 0,
      "gross": 82000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6560,
      "totalDeductions": 8560,
      "netSalary": 73440
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-63",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4527",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-64",
        "type": "PAN Card",
        "documentNumber": "ABCDE1031F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-FIN-007",
    "companyId": "TASLIO-CORP",
    "name": "Kalyani Das",
    "preferredName": "Kalyani",
    "email": "kalyani.das@taslio.com",
    "phone": "+91 9876501184",
    "gender": "Female",
    "dob": "1991-06-24",
    "department": "Finance & Accounts",
    "designation": "Statutory Compliance Officer",
    "reportingManager": "Lokesh (Accounts Controller)",
    "joiningDate": "2025-06-12",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8736",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1032F"
    },
    "salary": {
      "basic": 37000,
      "hra": 18500,
      "specialAllowance": 18500,
      "bonus": 0,
      "gross": 74000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5920,
      "totalDeductions": 7920,
      "netSalary": 66080
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-65",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4544",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-66",
        "type": "PAN Card",
        "documentNumber": "ABCDE1032F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-FIN-008",
    "companyId": "TASLIO-CORP",
    "name": "Sanjay Hegde",
    "preferredName": "Sanjay",
    "email": "sanjay.hegde@taslio.com",
    "phone": "+91 9876501221",
    "gender": "Male",
    "dob": "1992-07-25",
    "department": "Finance & Accounts",
    "designation": "Treasury & Accounts Associate",
    "reportingManager": "Lokesh (Accounts Controller)",
    "joiningDate": "2023-07-13",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8759",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1033F"
    },
    "salary": {
      "basic": 29000,
      "hra": 14500,
      "specialAllowance": 14500,
      "bonus": 0,
      "gross": 58000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4640,
      "totalDeductions": 6640,
      "netSalary": 51360
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-67",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4561",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-68",
        "type": "PAN Card",
        "documentNumber": "ABCDE1033F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-OPS-001",
    "companyId": "TASLIO-CORP",
    "name": "Sneha Kulkarni",
    "preferredName": "Sneha",
    "email": "sneha.kulkarni@taslio.com",
    "phone": "+91 9876501258",
    "gender": "Female",
    "dob": "1993-08-26",
    "department": "Operations & Logistics",
    "designation": "Senior Operations Manager",
    "reportingManager": "Sneha Kulkarni (Operations Manager)",
    "joiningDate": "2024-08-14",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8782",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1034F"
    },
    "salary": {
      "basic": 52500,
      "hra": 26250,
      "specialAllowance": 26250,
      "bonus": 0,
      "gross": 105000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 8400,
      "totalDeductions": 10400,
      "netSalary": 94600
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-69",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4578",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-70",
        "type": "PAN Card",
        "documentNumber": "ABCDE1034F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-OPS-002",
    "companyId": "TASLIO-CORP",
    "name": "Karthik Rao",
    "preferredName": "Karthik",
    "email": "karthik.rao@taslio.com",
    "phone": "+91 9876501295",
    "gender": "Male",
    "dob": "1994-09-27",
    "department": "Operations & Logistics",
    "designation": "Workplace & Facilities Lead",
    "reportingManager": "Sneha Kulkarni (Operations Manager)",
    "joiningDate": "2025-09-15",
    "workMode": "Remote",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8805",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1035F"
    },
    "salary": {
      "basic": 32500,
      "hra": 16250,
      "specialAllowance": 16250,
      "bonus": 0,
      "gross": 65000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5200,
      "totalDeductions": 7200,
      "netSalary": 57800
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-71",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4595",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-72",
        "type": "PAN Card",
        "documentNumber": "ABCDE1035F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-OPS-003",
    "companyId": "TASLIO-CORP",
    "name": "Deepika Mistry",
    "preferredName": "Deepika",
    "email": "deepika.mistry@taslio.com",
    "phone": "+91 9876501332",
    "gender": "Female",
    "dob": "1995-01-10",
    "department": "Operations & Logistics",
    "designation": "Vendor Management Executive",
    "reportingManager": "Sneha Kulkarni (Operations Manager)",
    "joiningDate": "2023-01-16",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8828",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1036F"
    },
    "salary": {
      "basic": 29000,
      "hra": 14500,
      "specialAllowance": 14500,
      "bonus": 0,
      "gross": 58000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4640,
      "totalDeductions": 6640,
      "netSalary": 51360
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-73",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4612",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-74",
        "type": "PAN Card",
        "documentNumber": "ABCDE1036F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-OPS-004",
    "companyId": "TASLIO-CORP",
    "name": "Pooja Desai",
    "preferredName": "Pooja",
    "email": "pooja.desai@taslio.com",
    "phone": "+91 9876501369",
    "gender": "Female",
    "dob": "1996-02-11",
    "department": "Operations & Logistics",
    "designation": "Logistics Operations Coordinator",
    "reportingManager": "Sneha Kulkarni (Operations Manager)",
    "joiningDate": "2024-02-17",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8851",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1037F"
    },
    "salary": {
      "basic": 26000,
      "hra": 13000,
      "specialAllowance": 13000,
      "bonus": 0,
      "gross": 52000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4160,
      "totalDeductions": 6160,
      "netSalary": 45840
    },
    "kycStatus": "Pending",
    "kycDocuments": [
      {
        "id": "doc-75",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4629",
        "uploadDate": "2026-08-15",
        "status": "Pending",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-76",
        "type": "PAN Card",
        "documentNumber": "ABCDE1037F",
        "uploadDate": "2026-08-15",
        "status": "Pending",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-OPS-005",
    "companyId": "TASLIO-CORP",
    "name": "Rajesh Subramanian",
    "preferredName": "Rajesh",
    "email": "rajesh.subramanian@taslio.com",
    "phone": "+91 9876501406",
    "gender": "Male",
    "dob": "1997-03-12",
    "department": "Operations & Logistics",
    "designation": "Procurement Specialist",
    "reportingManager": "Sneha Kulkarni (Operations Manager)",
    "joiningDate": "2025-03-18",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8874",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1038F"
    },
    "salary": {
      "basic": 31000,
      "hra": 15500,
      "specialAllowance": 15500,
      "bonus": 0,
      "gross": 62000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4960,
      "totalDeductions": 6960,
      "netSalary": 55040
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-77",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4646",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-78",
        "type": "PAN Card",
        "documentNumber": "ABCDE1038F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-OPS-006",
    "companyId": "TASLIO-CORP",
    "name": "Venkat Reddy",
    "preferredName": "Venkat",
    "email": "venkat.reddy@taslio.com",
    "phone": "+91 9876501443",
    "gender": "Male",
    "dob": "1998-04-13",
    "department": "Operations & Logistics",
    "designation": "Admin & Dispatch Associate",
    "reportingManager": "Sneha Kulkarni (Operations Manager)",
    "joiningDate": "2023-04-19",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8897",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1039F"
    },
    "salary": {
      "basic": 22000,
      "hra": 11000,
      "specialAllowance": 11000,
      "bonus": 0,
      "gross": 44000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 3520,
      "totalDeductions": 5520,
      "netSalary": 38480
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-79",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4663",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-80",
        "type": "PAN Card",
        "documentNumber": "ABCDE1039F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-001",
    "companyId": "TASLIO-CORP",
    "name": "Karan Malhotra",
    "preferredName": "Karan",
    "email": "karan.malhotra@taslio.com",
    "phone": "+91 9876501480",
    "gender": "Male",
    "dob": "1991-05-14",
    "department": "Sales & Marketing",
    "designation": "Vice President of Enterprise Sales",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2024-05-20",
    "workMode": "On-Site",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8920",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1040F"
    },
    "salary": {
      "basic": 77500,
      "hra": 38750,
      "specialAllowance": 38750,
      "bonus": 0,
      "gross": 155000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 12400,
      "totalDeductions": 14400,
      "netSalary": 140600
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-81",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4680",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-82",
        "type": "PAN Card",
        "documentNumber": "ABCDE1040F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-002",
    "companyId": "TASLIO-CORP",
    "name": "Pooja Hegde",
    "preferredName": "Pooja",
    "email": "pooja.hegde@taslio.com",
    "phone": "+91 9876501517",
    "gender": "Female",
    "dob": "1992-06-15",
    "department": "Sales & Marketing",
    "designation": "Enterprise Account Executive",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2025-06-21",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8943",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1041F"
    },
    "salary": {
      "basic": 44000,
      "hra": 22000,
      "specialAllowance": 22000,
      "bonus": 0,
      "gross": 88000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7040,
      "totalDeductions": 9040,
      "netSalary": 78960
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-83",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4697",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-84",
        "type": "PAN Card",
        "documentNumber": "ABCDE1041F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-003",
    "companyId": "TASLIO-CORP",
    "name": "Sameer Qureshi",
    "preferredName": "Sameer",
    "email": "sameer.qureshi@taslio.com",
    "phone": "+91 9876501554",
    "gender": "Male",
    "dob": "1993-07-16",
    "department": "Sales & Marketing",
    "designation": "Senior Growth & Product Marketer",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2023-07-22",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8966",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1042F"
    },
    "salary": {
      "basic": 46000,
      "hra": 23000,
      "specialAllowance": 23000,
      "bonus": 0,
      "gross": 92000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7360,
      "totalDeductions": 9360,
      "netSalary": 82640
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-85",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4714",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-86",
        "type": "PAN Card",
        "documentNumber": "ABCDE1042F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-004",
    "companyId": "TASLIO-CORP",
    "name": "Varun Joshi",
    "preferredName": "Varun",
    "email": "varun.joshi@taslio.com",
    "phone": "+91 9876501591",
    "gender": "Male",
    "dob": "1994-08-17",
    "department": "Sales & Marketing",
    "designation": "Strategic Partnerships Lead",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2024-08-23",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 8989",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1043F"
    },
    "salary": {
      "basic": 55000,
      "hra": 27500,
      "specialAllowance": 27500,
      "bonus": 0,
      "gross": 110000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 8800,
      "totalDeductions": 10800,
      "netSalary": 99200
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-87",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4731",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-88",
        "type": "PAN Card",
        "documentNumber": "ABCDE1043F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-005",
    "companyId": "TASLIO-CORP",
    "name": "Deepak Verma",
    "preferredName": "Deepak",
    "email": "deepak.verma@taslio.com",
    "phone": "+91 9876501628",
    "gender": "Male",
    "dob": "1995-09-18",
    "department": "Sales & Marketing",
    "designation": "Enterprise Sales Manager",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2025-09-24",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9012",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1044F"
    },
    "salary": {
      "basic": 47500,
      "hra": 23750,
      "specialAllowance": 23750,
      "bonus": 0,
      "gross": 95000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 7600,
      "totalDeductions": 9600,
      "netSalary": 85400
    },
    "kycStatus": "Pending",
    "kycDocuments": [
      {
        "id": "doc-89",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4748",
        "uploadDate": "2026-08-15",
        "status": "Pending",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-90",
        "type": "PAN Card",
        "documentNumber": "ABCDE1044F",
        "uploadDate": "2026-08-15",
        "status": "Pending",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-006",
    "companyId": "TASLIO-CORP",
    "name": "Nandini Saxena",
    "preferredName": "Nandini",
    "email": "nandini.saxena@taslio.com",
    "phone": "+91 9876501665",
    "gender": "Female",
    "dob": "1996-01-19",
    "department": "Sales & Marketing",
    "designation": "Content & Brand Strategist",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2023-01-10",
    "workMode": "Hybrid",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9035",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1045F"
    },
    "salary": {
      "basic": 34000,
      "hra": 17000,
      "specialAllowance": 17000,
      "bonus": 0,
      "gross": 68000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5440,
      "totalDeductions": 7440,
      "netSalary": 60560
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-91",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4765",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-92",
        "type": "PAN Card",
        "documentNumber": "ABCDE1045F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-007",
    "companyId": "TASLIO-CORP",
    "name": "Mohit Bhasin",
    "preferredName": "Mohit",
    "email": "mohit.bhasin@taslio.com",
    "phone": "+91 9876501702",
    "gender": "Male",
    "dob": "1997-02-20",
    "department": "Sales & Marketing",
    "designation": "Senior BDR (Business Development)",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2024-02-11",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9058",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1046F"
    },
    "salary": {
      "basic": 30000,
      "hra": 15000,
      "specialAllowance": 15000,
      "bonus": 0,
      "gross": 60000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4800,
      "totalDeductions": 6800,
      "netSalary": 53200
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-93",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4782",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-94",
        "type": "PAN Card",
        "documentNumber": "ABCDE1046F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-008",
    "companyId": "TASLIO-CORP",
    "name": "Swati Pillai",
    "preferredName": "Swati",
    "email": "swati.pillai@taslio.com",
    "phone": "+91 9876501739",
    "gender": "Female",
    "dob": "1998-03-21",
    "department": "Sales & Marketing",
    "designation": "Digital Campaign Manager",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2025-03-12",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9081",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1047F"
    },
    "salary": {
      "basic": 36000,
      "hra": 18000,
      "specialAllowance": 18000,
      "bonus": 0,
      "gross": 72000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5760,
      "totalDeductions": 7760,
      "netSalary": 64240
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-95",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4799",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-96",
        "type": "PAN Card",
        "documentNumber": "ABCDE1047F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-SAL-009",
    "companyId": "TASLIO-CORP",
    "name": "Pranav Kothari",
    "preferredName": "Pranav",
    "email": "pranav.kothari@taslio.com",
    "phone": "+91 9876501776",
    "gender": "Male",
    "dob": "1991-04-22",
    "department": "Sales & Marketing",
    "designation": "Client Success Executive",
    "reportingManager": "Karan Malhotra (VP Sales)",
    "joiningDate": "2023-04-13",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9104",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1048F"
    },
    "salary": {
      "basic": 28000,
      "hra": 14000,
      "specialAllowance": 14000,
      "bonus": 0,
      "gross": 56000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4480,
      "totalDeductions": 6480,
      "netSalary": 49520
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-97",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4816",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-98",
        "type": "PAN Card",
        "documentNumber": "ABCDE1048F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-GIS-001",
    "companyId": "TASLIO-CORP",
    "name": "Siddharth Verma",
    "preferredName": "Siddharth",
    "email": "siddharth.verma@taslio.com",
    "phone": "+91 9876501813",
    "gender": "Male",
    "dob": "1992-05-23",
    "department": "GIS & Mapping",
    "designation": "Lead GIS Spatial Analyst",
    "reportingManager": "Manish Gupta (Lead GIS Analyst)",
    "joiningDate": "2024-05-14",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9127",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1049F"
    },
    "salary": {
      "basic": 57500,
      "hra": 28750,
      "specialAllowance": 28750,
      "bonus": 0,
      "gross": 115000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 9200,
      "totalDeductions": 11200,
      "netSalary": 103800
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-99",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4833",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-100",
        "type": "PAN Card",
        "documentNumber": "ABCDE1049F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-GIS-002",
    "companyId": "TASLIO-CORP",
    "name": "Ankita Joshi",
    "preferredName": "Ankita",
    "email": "ankita.joshi@taslio.com",
    "phone": "+91 9876501850",
    "gender": "Female",
    "dob": "1993-06-24",
    "department": "GIS & Mapping",
    "designation": "Senior GIS Data Specialist",
    "reportingManager": "Manish Gupta (Lead GIS Analyst)",
    "joiningDate": "2025-06-15",
    "workMode": "Remote",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9150",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1050F"
    },
    "salary": {
      "basic": 42000,
      "hra": 21000,
      "specialAllowance": 21000,
      "bonus": 0,
      "gross": 84000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6720,
      "totalDeductions": 8720,
      "netSalary": 75280
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-101",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4850",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-102",
        "type": "PAN Card",
        "documentNumber": "ABCDE1050F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-GIS-003",
    "companyId": "TASLIO-CORP",
    "name": "Manish Gupta",
    "preferredName": "Manish",
    "email": "manish.gupta@taslio.com",
    "phone": "+91 9876501887",
    "gender": "Male",
    "dob": "1994-07-25",
    "department": "GIS & Mapping",
    "designation": "Principal Geospatial Architect",
    "reportingManager": "Manish Gupta (Lead GIS Analyst)",
    "joiningDate": "2023-07-16",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9173",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1051F"
    },
    "salary": {
      "basic": 70000,
      "hra": 35000,
      "specialAllowance": 35000,
      "bonus": 0,
      "gross": 140000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 11200,
      "totalDeductions": 13200,
      "netSalary": 126800
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-103",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4867",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-104",
        "type": "PAN Card",
        "documentNumber": "ABCDE1051F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-GIS-004",
    "companyId": "TASLIO-CORP",
    "name": "Manoj Kumar",
    "preferredName": "Manoj",
    "email": "manoj.kumar@taslio.com",
    "phone": "+91 9876501924",
    "gender": "Male",
    "dob": "1995-08-26",
    "department": "GIS & Mapping",
    "designation": "Satellite Imagery Specialist",
    "reportingManager": "Manish Gupta (Lead GIS Analyst)",
    "joiningDate": "2024-08-17",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9196",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1052F"
    },
    "salary": {
      "basic": 38000,
      "hra": 19000,
      "specialAllowance": 19000,
      "bonus": 0,
      "gross": 76000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6080,
      "totalDeductions": 8080,
      "netSalary": 67920
    },
    "kycStatus": "Under Review",
    "kycDocuments": [
      {
        "id": "doc-105",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4884",
        "uploadDate": "2026-08-15",
        "status": "Under Review",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-106",
        "type": "PAN Card",
        "documentNumber": "ABCDE1052F",
        "uploadDate": "2026-08-15",
        "status": "Under Review",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-GIS-005",
    "companyId": "TASLIO-CORP",
    "name": "Shalini Tripathi",
    "preferredName": "Shalini",
    "email": "shalini.tripathi@taslio.com",
    "phone": "+91 9876501961",
    "gender": "Female",
    "dob": "1996-09-27",
    "department": "GIS & Mapping",
    "designation": "Photogrammetry & Drone Analyst",
    "reportingManager": "Manish Gupta (Lead GIS Analyst)",
    "joiningDate": "2025-09-18",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9219",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1053F"
    },
    "salary": {
      "basic": 40000,
      "hra": 20000,
      "specialAllowance": 20000,
      "bonus": 0,
      "gross": 80000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6400,
      "totalDeductions": 8400,
      "netSalary": 71600
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-107",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4901",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-108",
        "type": "PAN Card",
        "documentNumber": "ABCDE1053F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-GIS-006",
    "companyId": "TASLIO-CORP",
    "name": "Virendra Rathore",
    "preferredName": "Virendra",
    "email": "virendra.rathore@taslio.com",
    "phone": "+91 9876501998",
    "gender": "Male",
    "dob": "1997-01-10",
    "department": "GIS & Mapping",
    "designation": "LiDAR Data Processing Engineer",
    "reportingManager": "Manish Gupta (Lead GIS Analyst)",
    "joiningDate": "2023-01-19",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9242",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1054F"
    },
    "salary": {
      "basic": 37500,
      "hra": 18750,
      "specialAllowance": 18750,
      "bonus": 0,
      "gross": 75000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6000,
      "totalDeductions": 8000,
      "netSalary": 67000
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-109",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4918",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-110",
        "type": "PAN Card",
        "documentNumber": "ABCDE1054F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-GIS-007",
    "companyId": "TASLIO-CORP",
    "name": "Pallavi Rao",
    "preferredName": "Pallavi",
    "email": "pallavi.rao@taslio.com",
    "phone": "+91 9876502035",
    "gender": "Female",
    "dob": "1998-02-11",
    "department": "GIS & Mapping",
    "designation": "Spatial Cartographer & GIS Tech",
    "reportingManager": "Manish Gupta (Lead GIS Analyst)",
    "joiningDate": "2024-02-20",
    "workMode": "On-Site",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9265",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1055F"
    },
    "salary": {
      "basic": 29000,
      "hra": 14500,
      "specialAllowance": 14500,
      "bonus": 0,
      "gross": 58000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4640,
      "totalDeductions": 6640,
      "netSalary": 51360
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-111",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4935",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-112",
        "type": "PAN Card",
        "documentNumber": "ABCDE1055F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-HR-001",
    "companyId": "TASLIO-CORP",
    "name": "Bhargavi",
    "preferredName": "Bhargavi",
    "email": "bhargavi@taslio.com",
    "phone": "+91 9876502072",
    "gender": "Female",
    "dob": "1991-03-12",
    "department": "Human Resources",
    "designation": "HR Business Partner (Lead)",
    "reportingManager": "Bhargavi (HR Business Partner)",
    "joiningDate": "2025-03-21",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9288",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1056F"
    },
    "salary": {
      "basic": 65000,
      "hra": 32500,
      "specialAllowance": 32500,
      "bonus": 0,
      "gross": 130000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 10400,
      "totalDeductions": 12400,
      "netSalary": 117600
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-113",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4952",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-114",
        "type": "PAN Card",
        "documentNumber": "ABCDE1056F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-HR-002",
    "companyId": "TASLIO-CORP",
    "name": "Meera Nambiar",
    "preferredName": "Meera",
    "email": "meera.nambiar@taslio.com",
    "phone": "+91 9876502109",
    "gender": "Female",
    "dob": "1992-04-13",
    "department": "Human Resources",
    "designation": "HR Operations Executive",
    "reportingManager": "Bhargavi (HR Business Partner)",
    "joiningDate": "2023-04-22",
    "workMode": "Hybrid",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9311",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1057F"
    },
    "salary": {
      "basic": 36000,
      "hra": 18000,
      "specialAllowance": 18000,
      "bonus": 0,
      "gross": 72000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5760,
      "totalDeductions": 7760,
      "netSalary": 64240
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-115",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4969",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-116",
        "type": "PAN Card",
        "documentNumber": "ABCDE1057F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-HR-003",
    "companyId": "TASLIO-CORP",
    "name": "Harpreet Singh",
    "preferredName": "Harpreet",
    "email": "harpreet.singh@taslio.com",
    "phone": "+91 9876502146",
    "gender": "Male",
    "dob": "1993-05-14",
    "department": "Human Resources",
    "designation": "Senior Talent Acquisition Specialist",
    "reportingManager": "Bhargavi (HR Business Partner)",
    "joiningDate": "2024-05-23",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9334",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1058F"
    },
    "salary": {
      "basic": 42000,
      "hra": 21000,
      "specialAllowance": 21000,
      "bonus": 0,
      "gross": 84000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6720,
      "totalDeductions": 8720,
      "netSalary": 75280
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-117",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-4986",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-118",
        "type": "PAN Card",
        "documentNumber": "ABCDE1058F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-HR-004",
    "companyId": "TASLIO-CORP",
    "name": "Preeti Chandra",
    "preferredName": "Preeti",
    "email": "preeti.chandra@taslio.com",
    "phone": "+91 9876502183",
    "gender": "Female",
    "dob": "1994-06-15",
    "department": "Human Resources",
    "designation": "People Experience & Culture Lead",
    "reportingManager": "Bhargavi (HR Business Partner)",
    "joiningDate": "2025-06-24",
    "workMode": "Remote",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9357",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1059F"
    },
    "salary": {
      "basic": 39000,
      "hra": 19500,
      "specialAllowance": 19500,
      "bonus": 0,
      "gross": 78000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 6240,
      "totalDeductions": 8240,
      "netSalary": 69760
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-119",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-5003",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-120",
        "type": "PAN Card",
        "documentNumber": "ABCDE1059F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-HR-005",
    "companyId": "TASLIO-CORP",
    "name": "Gautam Nair",
    "preferredName": "Gautam",
    "email": "gautam.nair@taslio.com",
    "phone": "+91 9876502220",
    "gender": "Male",
    "dob": "1995-07-16",
    "department": "Human Resources",
    "designation": "HR Systems & Payroll Specialist",
    "reportingManager": "Bhargavi (HR Business Partner)",
    "joiningDate": "2023-07-10",
    "workMode": "Hybrid",
    "location": "Hyderabad Head Quarters",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9380",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1060F"
    },
    "salary": {
      "basic": 33000,
      "hra": 16500,
      "specialAllowance": 16500,
      "bonus": 0,
      "gross": 66000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 5280,
      "totalDeductions": 7280,
      "netSalary": 58720
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-121",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-5020",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-122",
        "type": "PAN Card",
        "documentNumber": "ABCDE1060F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  {
    "id": "TS-HR-006",
    "companyId": "TASLIO-CORP",
    "name": "Aparna Murthy",
    "preferredName": "Aparna",
    "email": "aparna.murthy@taslio.com",
    "phone": "+91 9876502257",
    "gender": "Female",
    "dob": "1996-08-17",
    "department": "Human Resources",
    "designation": "Recruitment & Onboarding Associate",
    "reportingManager": "Bhargavi (HR Business Partner)",
    "joiningDate": "2024-08-11",
    "workMode": "On-Site",
    "location": "Hyderabad HQ (Madhapur)",
    "status": "Active",
    "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    "bankDetails": {
      "accountNumber": "•••• •••• 9403",
      "ifsc": "HDFC0001245",
      "bankName": "HDFC Bank - Hitec City",
      "pan": "ABCDE1061F"
    },
    "salary": {
      "basic": 26000,
      "hra": 13000,
      "specialAllowance": 13000,
      "bonus": 0,
      "gross": 52000,
      "pf": 1800,
      "esi": 0,
      "professionalTax": 200,
      "tds": 4160,
      "totalDeductions": 6160,
      "netSalary": 45840
    },
    "kycStatus": "Verified",
    "kycDocuments": [
      {
        "id": "doc-123",
        "type": "Aadhaar Card",
        "documentNumber": "XXXX-XXXX-5037",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
      },
      {
        "id": "doc-124",
        "type": "PAN Card",
        "documentNumber": "ABCDE1061F",
        "uploadDate": "2026-08-15",
        "status": "Verified",
        "previewUrl": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80"
      }
    ]
  }
];

// ==========================================
// STABLE DEMO PAYROLL ATTENDANCE & LOP DATA
// As specified in Part 4:
// Employee 1 → LOP 0
// Employee 2 → LOP 1
// Employee 3 → LOP 2
// Employee 4 → LOP 0
// Employee 5 → LOP 3
// Employee 6 → LOP 1
// Employee 7 → LOP 0
// ==========================================
export const STABLE_DEMO_LOP_VALUES = [
  0, 1, 2, 0, 3, 1, 0, // Employees 1 to 7
  2, 1, 0, 4, 1, 0, 2, 3, 1, 0, 1, 2, 4, 0, 1, 2, 0, 3, 1, 0, 2, 1, 0, 3, 1
];

MOCK_EMPLOYEES.forEach((emp, index) => {
  const lop = STABLE_DEMO_LOP_VALUES[index % STABLE_DEMO_LOP_VALUES.length];
  const paid = Math.max(0, 22 - lop);
  const leave = (index === 1 || index === 19) ? 2 : 0;
  
  emp.payrollAttendance = {
    totalCalendarDays: 31,
    effectiveWorkingDays: 22,
    paidDays: paid,
    lopDays: lop,
    leaveAvailed: leave
  };
  emp.salary.payrollAttendance = emp.payrollAttendance;
  emp.salary.lopDays = lop;
  emp.salary.paidLeaves = leave;
  emp.salary.payableDays = paid;
  emp.salary.monthDays = 31;
  emp.salary.workingDays = 22;
  emp.salary.presentDays = Math.max(0, 22 - lop - leave);
});

export const MOCK_LEAVE_APPLICATIONS: LeaveApplication[] = [
  {
    id: 'leave-001',
    employeeId: 'TS-ENG-002',
    employeeName: 'Kavya Nair',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    department: 'Engineering',
    designation: 'Senior Frontend Architect',
    leaveType: 'Annual Privilege Leave',
    fromDate: '2026-09-24',
    toDate: '2026-09-28',
    durationDays: 4,
    reason: 'Family wedding ceremony and traditional functions in hometown (Kerala).',
    appliedDate: '2026-09-21',
    status: 'Accepted',
    approvedBy: 'Bhargavi (HR Lead)',
    approvedDate: '2026-09-22'
  },
  {
    id: 'leave-002',
    employeeId: 'TS-IT-001',
    employeeName: 'Kiran Patel',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    department: 'IT & Infrastructure',
    designation: 'DevOps & Cloud Lead',
    leaveType: 'Sick Leave',
    fromDate: '2026-09-25',
    toDate: '2026-09-26',
    durationDays: 2,
    reason: 'Physician-recommended rest following severe seasonal viral flu.',
    appliedDate: '2026-09-22',
    status: 'Accepted',
    approvedBy: 'Ashok (Superior / MD)',
    approvedDate: '2026-09-22'
  },
  {
    id: 'leave-003',
    employeeId: 'TS-FIN-002',
    employeeName: 'Ritu Sen',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
    department: 'Finance & Accounts',
    designation: 'Senior Payroll Specialist',
    leaveType: 'Casual Leave',
    fromDate: '2026-09-29',
    toDate: '2026-09-30',
    durationDays: 2,
    reason: 'Personal banking legal documentation & sub-registrar office registration.',
    appliedDate: '2026-09-21',
    status: 'Accepted',
    approvedBy: 'Bhargavi (HR Lead)',
    approvedDate: '2026-09-22'
  },
  {
    id: 'leave-004',
    employeeId: 'TS-SAL-001',
    employeeName: 'Karan Malhotra',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    department: 'Sales & Marketing',
    designation: 'Vice President of Enterprise Sales',
    leaveType: 'Emergency Leave',
    fromDate: '2026-09-23',
    toDate: '2026-09-23',
    durationDays: 1,
    reason: 'Clashing with critical prospective Fortune 500 client demo and Q3 sales review.',
    appliedDate: '2026-09-22',
    status: 'Rejected',
    approvedBy: 'Ashok (Superior / MD)',
    approvedDate: '2026-09-22'
  },
  {
    id: 'leave-005',
    employeeId: 'TS-ENG-005',
    employeeName: 'Suresh Reddy',
    avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80',
    department: 'Engineering',
    designation: 'QA Automation Lead',
    leaveType: 'Annual Privilege Leave',
    fromDate: '2026-10-01',
    toDate: '2026-10-05',
    durationDays: 5,
    reason: 'Requested leave conflicts with scheduled sprint release regression freeze.',
    appliedDate: '2026-09-21',
    status: 'Rejected',
    approvedBy: 'Bhargavi (HR Lead)',
    approvedDate: '2026-09-22'
  },
  {
    id: 'leave-006',
    employeeId: 'TS-GIS-001',
    employeeName: 'Siddharth Verma',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    department: 'GIS & Mapping',
    designation: 'Lead GIS Spatial Analyst',
    leaveType: 'Casual Leave',
    fromDate: '2026-09-26',
    toDate: '2026-09-27',
    durationDays: 2,
    reason: 'Attending family religious ceremony and cousin engagement in Vijayawada.',
    appliedDate: '2026-09-22',
    status: 'Pending'
  },
  {
    id: 'leave-007',
    employeeId: 'TS-HR-002',
    employeeName: 'Meera Nambiar',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    department: 'Human Resources',
    designation: 'HR Operations Executive',
    leaveType: 'Annual Privilege Leave',
    fromDate: '2026-09-28',
    toDate: '2026-09-30',
    durationDays: 3,
    reason: 'Planned out-of-station vacation planned 2 months in advance.',
    appliedDate: '2026-09-22',
    status: 'Pending'
  }
];

export const MOCK_REGULARIZATION_REQUESTS: RegularizationRequest[] = [
  {
    id: 'req-01',
    employeeId: 'TS-ENG-002',
    employeeName: 'Kavya Nair',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    department: 'Engineering',
    type: 'WFH Request',
    date: '2026-09-22',
    details: 'Full Day Work From Home',
    reason: 'Apartment complex scheduled fiber broadband maintenance; home 5G cellular hotspot backup active.',
    submittedAt: 'Today, 11:20 AM',
    status: 'Pending'
  },
  {
    id: 'req-02',
    employeeId: 'TS-GIS-001',
    employeeName: 'Siddharth Verma',
    avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80',
    department: 'GIS & Mapping',
    type: 'Attendance Correction',
    date: '2026-09-21',
    details: 'Biometric ESSL missed punch at 06:35 PM',
    reason: 'Field survey equipment handover meeting ran late; missed the exit biometric fingerprint scan.',
    submittedAt: 'Yesterday, 04:15 PM',
    status: 'Pending'
  }
];

export const MOCK_PAYROLL_RUN: PayrollRunSummary = {
  id: 'PR-2026-09',
  month: 'September',
  year: 2026,
  totalHeadcount: 62,
  totalWorkingDays: 22,
  totalGrossPay: 5482000,
  totalDeductions: 524000,
  totalNetPayout: 4958000,
  stage: 'HR Review',
  updatedAt: '2026-09-22 10:00',
  approvedBy: 'Bhargavi (HR Admin)'
};

export const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'audit-001',
    timestamp: '2026-09-22 10:32:10',
    actor: 'Bhargavi',
    role: 'HR_ADMIN',
    action: 'VERIFIED_KYC_DOCUMENT',
    entity: 'Employee KYC',
    entityId: 'TS-ENG-001',
    changeSummary: 'Verified Aadhaar & PAN Card for Madhu Saranya'
  },
  {
    id: 'audit-002',
    timestamp: '2026-09-22 09:15:44',
    actor: 'Lokesh',
    role: 'FINANCE',
    action: 'ADVANCED_PAYROLL_STAGE',
    entity: 'Payroll Run',
    entityId: 'PR-2026-09',
    changeSummary: 'Advanced September 2026 Payroll to HR Review'
  },
  {
    id: 'audit-003',
    timestamp: '2026-09-22 08:30:12',
    actor: 'Ashok',
    role: 'SUPER_ADMIN',
    action: 'GEOFENCE_VALIDATION_ACTIVE',
    entity: 'Office Configuration',
    entityId: 'LOC-HYD-01',
    changeSummary: 'Confirmed Hyderabad 100m geofence active for 62 employees'
  }
];

export const ATTENDANCE_CHART_DATA = [
  { day: 'Wed 16', present: 57, late: 3, wfh: 2, absent: 0 },
  { day: 'Thu 17', present: 56, late: 2, wfh: 4, absent: 0 },
  { day: 'Fri 18', present: 58, late: 1, wfh: 3, absent: 0 },
  { day: 'Mon 21', present: 55, late: 4, wfh: 3, absent: 0 },
  { day: 'Tue 22', present: 54, late: 4, wfh: 4, absent: 0 } // Today
];

export const DEPARTMENT_STATS = [
  { name: 'Engineering', count: 18, color: '#6366f1' },
  { name: 'IT & Infra', count: 8, color: '#3b82f6' },
  { name: 'Accounts', count: 8, color: '#10b981' },
  { name: 'Operations', count: 6, color: '#f59e0b' },
  { name: 'Sales & Mktg', count: 9, color: '#ec4899' },
  { name: 'GIS Mapping', count: 7, color: '#06b6d4' },
  { name: 'HR Team', count: 6, color: '#8b5cf6' }
];

export const MOCK_ATTENDANCE_RECORDS: AttendanceRecord[] = MOCK_EMPLOYEES.map((emp, idx) => {
  const isLeave = idx === 1 || idx === 19; // on approved leave
  const isAbsent = idx === 11 || idx === 27; // single day absent
  const isExited = !isLeave && !isAbsent && (idx % 7 === 0); // early shift completed
  const isWfh = !isLeave && !isAbsent && !isExited && (idx % 11 === 3);
  const isLate = !isLeave && !isAbsent && !isExited && !isWfh && (idx % 9 === 7);

  let status: AttendanceStatus = 'Present';
  let workStatus: 'Still Working' | 'Exited' | 'Absent' | 'On Leave' = 'Still Working';
  let checkIn = `09:0${idx % 9} AM`;
  let checkOut = 'Still Working';
  let duration = `${5 + (idx % 3)}h ${10 + ((idx * 7) % 45)}m`;
  let punchLocation = `Office Geofence - Madhapur (${12 + (idx % 25)}m inside)`;
  let geofenceVerified = true;
  let distanceFromOfficeMeters = 12 + (idx % 25);

  if (isLeave) {
    status = idx === 19 ? 'Long Leave' : 'Leave';
    workStatus = 'On Leave';
    checkIn = '--';
    checkOut = '--';
    duration = '0h 0m';
    punchLocation = 'Approved Leave Record';
    geofenceVerified = false;
    distanceFromOfficeMeters = 0;
  } else if (isAbsent) {
    status = 'Absent';
    workStatus = 'Absent';
    checkIn = '--';
    checkOut = '--';
    duration = '0h 0m';
    punchLocation = 'Not Punched In Today';
    geofenceVerified = false;
    distanceFromOfficeMeters = 0;
  } else if (isExited) {
    status = 'Present';
    workStatus = 'Exited';
    checkIn = '08:30 AM';
    checkOut = '05:30 PM';
    duration = '9h 00m (Shift Done)';
    punchLocation = 'Office Geofence - Madhapur (Exited)';
    geofenceVerified = true;
    distanceFromOfficeMeters = 15;
  } else if (isWfh) {
    status = 'WFH';
    workStatus = 'Still Working';
    checkIn = `09:1${idx % 5} AM`;
    checkOut = 'Still Working';
    duration = `${5 + (idx % 3)}h ${15 + ((idx * 4) % 35)}m`;
    punchLocation = 'WFH - Kondapur / Gachibowli (Mobile GPS)';
    geofenceVerified = false;
    distanceFromOfficeMeters = 7200;
  } else if (isLate) {
    status = 'Late';
    workStatus = 'Still Working';
    checkIn = '09:44 AM';
    checkOut = 'Still Working';
    duration = '4h 50m';
    punchLocation = `Office Geofence - Madhapur (${18 + (idx % 20)}m inside)`;
    geofenceVerified = true;
    distanceFromOfficeMeters = 18 + (idx % 20);
  }

  return {
    id: `att-${idx + 1}`,
    employeeId: emp.id,
    employeeName: emp.name,
    avatar: emp.avatar,
    department: emp.department,
    date: '2026-09-22',
    checkIn,
    checkOut,
    duration,
    status,
    workStatus,
    punchLocation,
    officeName: emp.location,
    geofenceVerified,
    distanceFromOfficeMeters,
    device: idx % 2 === 0 ? 'Mobile App (Android v2.1)' : 'Mobile App (iOS v2.1)',
    leaveType: isLeave ? 'Annual Privilege Leave' : undefined,
    leaveFrom: isLeave ? '2026-09-24' : undefined,
    leaveTo: isLeave ? '2026-09-28' : undefined,
    leaveDurationDays: isLeave ? 4 : undefined,
    leaveReason: isLeave ? 'Family wedding ceremony' : undefined,
    isLongLeave: idx === 19
  };
});

export const MOCK_ATTENDANCE_STREAM = MOCK_ATTENDANCE_RECORDS;

