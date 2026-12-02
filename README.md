# Taslio HRMS – Enterprise Workforce Operating System

## Project Overview

Taslio HRMS is a modern Human Resource Management System designed to simplify and manage an organization's workforce operations through a centralized platform. It provides dedicated dashboards and management tools for administrators, HR teams, finance teams, managers, and employees.

The application brings together employee management, attendance tracking, payroll processing, shift scheduling, document management, and project allocation in one user-friendly interface.

## Key Features

### 1. Role-Based Dashboards
- Super Admin Dashboard
- HR Admin Dashboard
- Finance Dashboard
- Manager Dashboard
- Employee Dashboard

### 2. Employee Management
- Employee directory and profiles
- Add and manage employee records
- Department and designation management
- Employee lifecycle tracking
- Employee project allocation

### 3. Attendance Management
- Daily attendance tracking
- Check-in and check-out records
- Attendance status monitoring
- Attendance correction requests
- Attendance approval workflow
- Geofence configuration

### 4. Payroll Management
- Salary structure management
- Payroll calculations
- Salary deductions
- Payslip generation
- Payroll approval workflow

### 5. Roster and Shift Management
- Employee shift scheduling
- Monthly roster management
- Holiday calendar
- Leave and weekly-off tracking

### 6. Document and KYC Management
- Employee KYC verification
- Official document management
- Appointment letter generation
- Offer letter generation
- Confirmation letter generation

### 7. Project Management
- Project directory
- Employee resource allocation
- Project staffing
- Project progress tracking

### 8. Audit and Governance
- Audit log management
- Activity tracking
- Role-based navigation and access

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| TypeScript | Type-safe development |
| Vite | Development server and build tool |
| Tailwind CSS | UI styling |
| Lucide React | Icons |
| Recharts | Charts and data visualization |
| jsPDF | PDF generation |
| LocalStorage | Browser-side data persistence |
| Vercel | Deployment |

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code
- Modern web browser

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project

```bash
cd Taslio-Attendance-Project
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### Step 5: Build for Production

```bash
npm run build
```

### Step 6: Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
Taslio-Attendance-Project/
│
├── public/
│   ├── logos
│   └── images
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── attendance/
│   │   ├── audit/
│   │   ├── auth/
│   │   ├── common/
│   │   ├── core-hr/
│   │   ├── dashboard/
│   │   ├── employee/
│   │   ├── layout/
│   │   ├── payroll/
│   │   ├── projects/
│   │   └── roster/
│   │
│   ├── data/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json
└── README.md
```

## Deployment

The application is configured for deployment on Vercel.

1. Push the project to GitHub.
2. Open Vercel.
3. Import the GitHub repository.
4. Configure the build command as `npm run build`.
5. Set the output directory to `dist`.
6. Deploy the application.

## Data and Security Note

The current application includes browser LocalStorage persistence and predefined sample data. Authentication and role-based navigation are implemented in the frontend. A production deployment should integrate secure backend authentication, database storage, server-side authorization, and appropriate protection for employee and payroll information.

## Future Enhancements

- Backend API integration
- Secure database connectivity
- Real-time attendance integration
- Biometric device integration
- Email and notification services
- Advanced HR analytics
- Mobile-friendly employee self-service
- Cloud document storage

## Conclusion

Taslio HRMS aims to provide a centralized and efficient workforce management solution. By combining HR operations, attendance, payroll, employee records, and project management, the platform helps organizations simplify their daily administrative activities and improve workforce visibility.

---

**Developed as:** Taslio HRMS – Enterprise Workforce Operating System

**Project Category:** Human Resource Management System (HRMS)

**Deployment Platform and Live server:** [https://taslio-attendance-project-hrms.vercel.app/]
