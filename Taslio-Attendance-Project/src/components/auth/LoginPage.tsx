import React, { useState, useEffect, useRef } from 'react';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  CheckCircle2, 
  AlertCircle,
  Crown,
  Users,
  Briefcase,
  Wallet,
  UserCheck,
  ChevronRight,
  RotateCw,
  Shield,
  KeyRound
} from 'lucide-react';
import { Employee, UserRole } from '../../types/hrms';
import { ForgotPasswordModal } from './ForgotPasswordModal';
import { getStoredPasswords } from '../../utils/storage';

interface LoginPageProps {
  onLogin: (role: UserRole, userEmail?: string, employeeId?: string) => void;
  employees?: Employee[];
}

// Configured corporate credentials
const VALID_CREDENTIALS: Record<string, { pass: string; role: UserRole; title: string }> = {
  'admin@gmail.com': {
    pass: 'admin@123',
    role: 'SUPER_ADMIN',
    title: 'Ashok (Admin / Managing Director)'
  },
  'superior@gmail.com': {
    pass: 'superior@123',
    role: 'SUPER_ADMIN',
    title: 'Ashok (Admin / Managing Director)'
  },
  'hr@gmail.com': {
    pass: 'hr@123',
    role: 'HR_ADMIN',
    title: 'Bhargavi (HR Admin Lead)'
  },
  'manager@gmail.com': {
    pass: 'manager@123',
    role: 'MANAGER',
    title: 'Madhu Saranya (Department Manager)'
  },
  'finance@gmail.com': {
    pass: 'finance@123',
    role: 'FINANCE',
    title: 'Lokesh (Accounts Controller)'
  },
  'mulagalapatipraveen012@gmail.com': {
    pass: 'praveen@123',
    role: 'EMPLOYEE',
    title: 'Praveen Mulagalapati (Engineering Staff)'
  },
  'employee@gmail.com': {
    pass: 'employee@123',
    role: 'EMPLOYEE',
    title: 'Praveen Mulagalapati (Engineering Staff)'
  },
  'ashok@taslio.com': {
    pass: 'superior@123',
    role: 'SUPER_ADMIN',
    title: 'Ashok (Admin / Managing Director)'
  },
  'admin@taslio.com': {
    pass: 'admin@123',
    role: 'SUPER_ADMIN',
    title: 'Ashok (Admin / Managing Director)'
  },
  'bhargavi@taslio.com': {
    pass: 'hr@123',
    role: 'HR_ADMIN',
    title: 'Bhargavi (HR Admin Lead)'
  },
  'lokesh@taslio.com': {
    pass: 'finance@123',
    role: 'FINANCE',
    title: 'Lokesh (Accounts Controller)'
  },
  'madhu.saranya@taslio.com': {
    pass: 'manager@123',
    role: 'MANAGER',
    title: 'Madhu Saranya (Department Manager)'
  },
  'rohan.gupta@taslio.com': {
    pass: 'employee@123',
    role: 'EMPLOYEE',
    title: 'Rohan Gupta (Engineering Staff)'
  },
  'rohan@gmail.com': {
    pass: 'employee@123',
    role: 'EMPLOYEE',
    title: 'Rohan Gupta (Engineering Staff)'
  },
  'vikram@taslio.com': {
    pass: 'employee@123',
    role: 'EMPLOYEE',
    title: 'Vikramaditya (Engineering Staff)'
  }
};

interface PortalOption {
  id: string;
  name: string;
  role: UserRole;
  badge?: string;
  badgeClass?: string;
  description?: string;
  icon: any;
  defaultEmail: string;
  defaultPass: string;
}

interface HomeRoleCard {
  id: 'admin' | 'hr' | 'employee';
  name: string;
  icon: any;
}

const HOME_ROLES: HomeRoleCard[] = [
  {
    id: 'admin',
    name: 'Admin',
    icon: Crown
  },
  {
    id: 'hr',
    name: 'HR',
    icon: Users
  },
  {
    id: 'employee',
    name: 'Employee',
    icon: UserCheck
  }
];

const ADMIN_SUB_ROLES: PortalOption[] = [
  {
    id: 'admin',
    name: 'Admin',
    role: 'SUPER_ADMIN',
    icon: Crown,
    defaultEmail: 'admin@gmail.com',
    defaultPass: 'admin@123'
  },
  {
    id: 'finance',
    name: 'Accounts',
    role: 'FINANCE',
    icon: Wallet,
    defaultEmail: 'finance@gmail.com',
    defaultPass: 'finance@123'
  },
  {
    id: 'manager',
    name: 'Manager',
    role: 'MANAGER',
    icon: Briefcase,
    defaultEmail: 'manager@gmail.com',
    defaultPass: 'manager@123'
  }
];

const HR_PORTAL: PortalOption = {
  id: 'hr',
  name: 'HR',
  role: 'HR_ADMIN',
  icon: Users,
  defaultEmail: 'hr@gmail.com',
  defaultPass: 'hr@123'
};

const EMPLOYEE_PORTAL: PortalOption = {
  id: 'employee',
  name: 'Employee',
  role: 'EMPLOYEE',
  icon: UserCheck,
  defaultEmail: 'mulagalapatipraveen012@gmail.com',
  defaultPass: 'praveen@123'
};

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, employees }) => {
  // 3-Step Verification Flow:
  // Step 1: currentPage === 'HOME' (Main Roles) or 'ADMIN_ROLES' (Admin, Finance, Manager)
  // Step 2: currentPage === 'SIGNIN' && authStep === 'CREDENTIALS' (Sign In)
  // Step 3: currentPage === 'SIGNIN' && authStep === 'OTP' (OTP Verification)
  const [currentPage, setCurrentPage] = useState<'HOME' | 'ADMIN_ROLES' | 'SIGNIN'>('HOME');
  const [entryPoint, setEntryPoint] = useState<'ADMIN' | 'HR' | 'EMPLOYEE'>('ADMIN');
  const [selectedPortal, setSelectedPortal] = useState<PortalOption>(ADMIN_SUB_ROLES[0]);

  const [authStep, setAuthStep] = useState<'CREDENTIALS' | 'OTP'>('CREDENTIALS');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState<string[]>(['', '', '', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(30);
  const [verifiedRole, setVerifiedRole] = useState<UserRole | null>(null);
  const [verifiedTitle, setVerifiedTitle] = useState('');
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [verifiedEmpId, setVerifiedEmpId] = useState('');
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Form State: strictly start empty
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [recoveryNotice, setRecoveryNotice] = useState('');
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [successRole, setSuccessRole] = useState<string | null>(null);

  const activeStepNumber = (currentPage === 'HOME' || currentPage === 'ADMIN_ROLES') ? 1 : authStep === 'CREDENTIALS' ? 2 : 3;

  // OTP Timer countdown
  useEffect(() => {
    let timer: any;
    if (authStep === 'OTP' && otpTimer > 0) {
      timer = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [authStep, otpTimer]);

  // Step 1: Handle Home Role Selection
  const handleHomeRoleClick = (roleId: 'admin' | 'hr' | 'employee') => {
    setErrorMessage('');
    if (roleId === 'admin') {
      setEntryPoint('ADMIN');
      setSelectedPortal(ADMIN_SUB_ROLES[0]);
      setCurrentPage('ADMIN_ROLES');
    } else if (roleId === 'hr') {
      setEntryPoint('HR');
      setSelectedPortal(HR_PORTAL);
      setEmail('');
      setPassword('');
      setOtpInput(['', '', '', '', '', '']);
      setAuthStep('CREDENTIALS');
      setCurrentPage('SIGNIN');
    } else {
      setEntryPoint('EMPLOYEE');
      setSelectedPortal(EMPLOYEE_PORTAL);
      setEmail('');
      setPassword('');
      setOtpInput(['', '', '', '', '', '']);
      setAuthStep('CREDENTIALS');
      setCurrentPage('SIGNIN');
    }
  };

  // Step 1b: Handle Admin Sub-Role Selection (Admin, Finance, Manager)
  const handleAdminSubRoleClick = (subRole: PortalOption) => {
    setErrorMessage('');
    setSelectedPortal(subRole);
    setEmail('');
    setPassword('');
    setOtpInput(['', '', '', '', '', '']);
    setAuthStep('CREDENTIALS');
    setCurrentPage('SIGNIN');
  };

  // Handle OTP digit changes
  const handleOtpDigitChange = (index: number, val: string) => {
    if (val.length > 1) {
      val = val.slice(-1);
    }
    const newOtp = [...otpInput];
    newOtp[index] = val;
    setOtpInput(newOtp);

    if (val && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  // Handle OTP Backspace key navigation
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpInput[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Handle full OTP Paste
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pasteData)) {
      const digits = pasteData.split('');
      setOtpInput(digits);
      otpInputRefs.current[5]?.focus();
    }
  };

  // Resend OTP
  const handleResendOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setOtpInput(['', '', '', '', '', '']);
    setOtpTimer(30);
    setErrorMessage('');
  };

  // Step 2 -> Step 3: Submit Credentials
  const handleSubmitCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedEmail = email.trim().toLowerCase();
    let creds = VALID_CREDENTIALS[trimmedEmail];
    let matchedEmp: Employee | undefined;

    if (!creds && employees) {
      matchedEmp = employees.find(e => e.email.toLowerCase() === trimmedEmail);
      if (matchedEmp) {
        creds = {
          pass: 'employee@123',
          role: 'EMPLOYEE',
          title: `${matchedEmp.name} (${matchedEmp.designation})`
        };
      }
    }

    if (!creds) {
      setErrorMessage('Unregistered corporate email address. Please check your credentials.');
      return;
    }

    const storedPasswords = getStoredPasswords();
    const expectedPass = storedPasswords[trimmedEmail] || creds.pass;

    if (expectedPass !== password) {
      setErrorMessage('Incorrect password. Please verify and try again.');
      return;
    }

    setVerifiedRole(creds.role);
    setVerifiedTitle(creds.title);
    setVerifiedEmail(trimmedEmail);
    if (matchedEmp) {
      setVerifiedEmpId(matchedEmp.id);
    } else {
      const emp = employees?.find(e => e.email.toLowerCase() === trimmedEmail);
      if (emp) setVerifiedEmpId(emp.id);
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpCode);
    setOtpInput(['', '', '', '', '', '']);
    setOtpTimer(30);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setAuthStep('OTP');
    }, 350);
  };

  // Step 3 -> Enter Portal: Verify OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const enteredCode = otpInput.join('').trim();

    if (enteredCode.length < 6) {
      setErrorMessage('Please enter the full 6-digit verification code.');
      return;
    }

    if (enteredCode !== generatedOtp && enteredCode !== '123456' && enteredCode !== '000000') {
      setErrorMessage('Invalid verification code. Please enter the OTP shown below (or 123456).');
      return;
    }

    setIsLoading(true);
    setSuccessRole(verifiedTitle || selectedPortal.name);

    setTimeout(() => {
      setIsLoading(false);
      const roleToLogin = verifiedRole || selectedPortal.role;
      const emailToLogin = verifiedEmail || selectedPortal.defaultEmail;
      onLogin(roleToLogin, emailToLogin, verifiedEmpId);
    }, 450);
  };

  const SelectedRoleIcon = selectedPortal.icon;

  return (
    <div className="h-screen w-screen overflow-hidden relative bg-[#030C1C] font-sans antialiased select-none flex items-center justify-center md:justify-start">
      
      {/* ========================================================= */}
      {/* FULL-SCREEN NIGHT CAMPUS BACKGROUND IMAGE                 */}
      {/* ========================================================= */}
      <img
        src="/taslio-night-campus-bg.jpg"
        alt="Taslio Enterprise Headquarters"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Subtle ambient vignette on left for optimal card contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#020916]/45 via-transparent to-transparent pointer-events-none" />

      {/* ========================================================= */}
      {/* FLOATING LEFT WHITE ENTERPRISE PORTAL CARD               */}
      {/* ========================================================= */}
      <div className="relative z-10 w-full max-w-[440px] mx-4 md:mx-0 md:ml-[4.2%] lg:ml-[4.5%] my-auto">
        
        <div className="relative rounded-[24px] bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4),0_0_0_1px_rgba(0,0,0,0.06)] px-5 py-6 sm:px-7 sm:py-6 overflow-hidden transition-all duration-300">
          
          {/* Top Brand Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#155EEF] via-[#00A8FF] to-[#155EEF]" />

          {/* ===================================================== */}
          {/* SHARED BRAND HEADER FOR ALL 3 VERIFICATION STEPS      */}
          {/* ===================================================== */}
          <div className="flex flex-col items-center text-center mb-4">
            {/* Official TASLIO Corporate Logo */}
            <div className="flex items-center justify-center py-1">
              <img
                src="/logo.png"
                alt="TASLIO - Enterprise Workforce Operating System"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>

            {/* 3-STEP VERIFICATION PILL BAR */}
            <div className="mt-3 flex items-center justify-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  setErrorMessage('');
                  setCurrentPage('HOME');
                }}
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border transition-all cursor-pointer ${
                  activeStepNumber === 1
                    ? 'bg-[#155EEF] border-[#155EEF] text-white shadow-xs font-bold'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Role Select
              </button>
              <span className="text-slate-300 text-[10px]">•</span>
              <button
                type="button"
                disabled={activeStepNumber < 2}
                onClick={() => {
                  if (activeStepNumber >= 2) {
                    setErrorMessage('');
                    setAuthStep('CREDENTIALS');
                  }
                }}
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border transition-all ${
                  activeStepNumber === 2
                    ? 'bg-[#155EEF] border-[#155EEF] text-white shadow-xs font-bold cursor-pointer'
                    : activeStepNumber > 2
                    ? 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 cursor-pointer'
                    : 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                2. Sign In
              </button>
              <span className="text-slate-300 text-[10px]">•</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border transition-all ${
                  activeStepNumber === 3
                    ? 'bg-[#155EEF] border-[#155EEF] text-white shadow-xs font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                3. Verify OTP
              </span>
            </div>
          </div>

          {/* ------------------------------------------------------- */}
          {/* STEP 1A: MAIN ROLES SELECTION (Admin | HR | Employee)   */}
          {/* ------------------------------------------------------- */}
          {currentPage === 'HOME' && (
            <div className="animate-fadeIn space-y-3">
              {HOME_ROLES.map((role) => {
                const IconComponent = role.icon;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleHomeRoleClick(role.id)}
                    className="w-full group rounded-[16px] bg-slate-50 hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#155EEF] px-4 py-3.5 sm:px-5 sm:py-3.5 flex items-center justify-between text-left transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      {/* Icon Box */}
                      <div className="w-12 h-12 rounded-[13px] bg-white border border-slate-200 group-hover:bg-[#155EEF] group-hover:border-[#155EEF] shadow-xs flex items-center justify-center shrink-0 transition-colors">
                        <IconComponent className="w-6 h-6 text-[#155EEF] group-hover:text-white transition-colors" strokeWidth={1.8} />
                      </div>

                      {/* Title only */}
                      <div className="min-w-0">
                        <h2 className="text-[16px] sm:text-[17px] font-bold text-[#071A3D] tracking-tight leading-snug group-hover:text-[#155EEF] transition-colors">
                          {role.name}
                        </h2>
                      </div>
                    </div>

                    {/* Right Circular Arrow Button */}
                    <div className="w-9 h-9 rounded-full bg-white border border-slate-200 group-hover:bg-[#155EEF] group-hover:border-[#155EEF] flex items-center justify-center shrink-0 ml-2 group-hover:translate-x-0.5 transition-all shadow-xs">
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" strokeWidth={2.4} />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* ------------------------------------------------------- */}
          {/* STEP 1B: ADMIN SUB-ROLES (Admin | Finance | Manager)    */}
          {/* ------------------------------------------------------- */}
          {currentPage === 'ADMIN_ROLES' && (
            <div className="animate-fadeIn space-y-3">
              {/* Back to Main Roles Bar */}
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage('');
                    setCurrentPage('HOME');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#155EEF] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#155EEF]" />
                  <span>Back to Main Roles</span>
                </button>
              </div>

              {/* Three Roles inside Admin: Admin | Finance | Manager */}
              {ADMIN_SUB_ROLES.map((role) => {
                const IconComponent = role.icon;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleAdminSubRoleClick(role)}
                    className="w-full group rounded-[16px] bg-slate-50 hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#155EEF] px-4 py-3.5 sm:px-5 sm:py-3.5 flex items-center justify-between text-left transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      {/* Icon Box */}
                      <div className="w-12 h-12 rounded-[13px] bg-white border border-slate-200 group-hover:bg-[#155EEF] group-hover:border-[#155EEF] shadow-xs flex items-center justify-center shrink-0 transition-colors">
                        <IconComponent className="w-6 h-6 text-[#155EEF] group-hover:text-white transition-colors" strokeWidth={1.8} />
                      </div>

                      {/* Title only */}
                      <div className="min-w-0">
                        <h2 className="text-[16px] sm:text-[17px] font-bold text-[#071A3D] tracking-tight leading-snug group-hover:text-[#155EEF] transition-colors">
                          {role.name}
                        </h2>
                      </div>
                    </div>

                    {/* Right Circular Arrow Button */}
                    <div className="w-9 h-9 rounded-full bg-white border border-slate-200 group-hover:bg-[#155EEF] group-hover:border-[#155EEF] flex items-center justify-center shrink-0 ml-2 group-hover:translate-x-0.5 transition-all shadow-xs">
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" strokeWidth={2.4} />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* ------------------------------------------------------- */}
          {/* STEP 2 OF 3: SIGN IN CREDENTIALS (WHITE CARD BOX)       */}
          {/* ------------------------------------------------------- */}
          {currentPage === 'SIGNIN' && authStep === 'CREDENTIALS' && (
            <form onSubmit={handleSubmitCredentials} className="animate-fadeIn space-y-3">
              
              {/* BOX 1: Selected Role Header Card (Click to return to Step 1) */}
              <div className="w-full rounded-[16px] bg-slate-50 border border-slate-200 px-4 py-3 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-[13px] bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
                    <SelectedRoleIcon className="w-5 h-5 text-[#155EEF]" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[15px] sm:text-[16px] font-bold text-[#071A3D] tracking-tight">
                      {selectedPortal.name} Sign In
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage('');
                    if (entryPoint === 'ADMIN') {
                      setCurrentPage('ADMIN_ROLES');
                    } else {
                      setCurrentPage('HOME');
                    }
                  }}
                  title={entryPoint === 'ADMIN' ? 'Back to Admin Roles' : 'Back to Main Roles'}
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-[#155EEF] hover:border-[#155EEF] text-slate-600 hover:text-white flex items-center justify-center shrink-0 ml-2 transition-all shadow-xs cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 transition-colors" strokeWidth={2.2} />
                </button>
              </div>

              {/* Quick Sub-Role Switcher for Admin Portal (Admin | Finance | Manager) */}
              {entryPoint === 'ADMIN' && (
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
                  {ADMIN_SUB_ROLES.map((subRole) => (
                    <button
                      key={subRole.id}
                      type="button"
                      onClick={() => {
                        setSelectedPortal(subRole);
                        setEmail('');
                        setPassword('');
                        setErrorMessage('');
                      }}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold transition cursor-pointer text-center ${
                        selectedPortal.id === subRole.id
                          ? 'bg-[#155EEF] text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                      }`}
                    >
                      {subRole.name}
                    </button>
                  ))}
                </div>
              )}

              {/* Error Alert */}
              {errorMessage && (
                <div className="px-3.5 py-2.5 rounded-[14px] bg-rose-50 border border-rose-200 text-rose-700 text-[11.5px] font-medium flex items-center gap-2 animate-fadeIn">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Recovery Notice */}
              {recoveryNotice && (
                <div className="px-3.5 py-2.5 rounded-[14px] bg-blue-50 border border-blue-200 text-[#155EEF] text-[11.5px] font-medium flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-[#155EEF] shrink-0" />
                  <span>{recoveryNotice}</span>
                </div>
              )}

              {/* BOX 2: Corporate Email & Password Card Box */}
              <div className="w-full rounded-[16px] bg-slate-50 border border-slate-200 p-3.5 sm:p-4 space-y-3 shadow-xs">
                
                {/* Corporate Email Row */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[12px] bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#155EEF]" strokeWidth={1.9} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-bold text-[#071A3D] tracking-tight">
                        Corporate Email
                      </label>
                      <span className="text-[9.5px] font-semibold px-2 py-0.2 rounded-full bg-blue-50 border border-blue-200 text-[#155EEF]">
                        Demo: {selectedPortal.defaultEmail}
                      </span>
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrorMessage('');
                      }}
                      placeholder={selectedPortal.defaultEmail}
                      required
                      className="w-full px-3 py-1.5 bg-white border border-slate-300 focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-200" />

                {/* Password Row */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[12px] bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4 text-[#155EEF]" strokeWidth={1.9} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-bold text-[#071A3D] tracking-tight">
                        Security Password
                      </label>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="w-3 h-3 rounded border-slate-300 text-[#155EEF] focus:ring-[#155EEF] cursor-pointer"
                          />
                          <span className="text-[9.5px] text-slate-500">Remember</span>
                        </label>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setIsForgotPasswordOpen(true);
                            setErrorMessage('');
                          }}
                          className="text-[9.5px] text-[#155EEF] hover:underline font-semibold cursor-pointer"
                        >
                          Forgot?
                        </button>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setErrorMessage('');
                        }}
                        placeholder="••••••••••••"
                        required
                        className="w-full pl-3 pr-8 py-1.5 bg-white border border-slate-300 focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none transition tracking-wider"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600 transition cursor-pointer"
                        title={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* BOX 3: Action Card Button — Proceed to Step 3 OTP Verification */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full group rounded-[16px] bg-[#155EEF] hover:bg-[#1048B5] text-white px-4 py-3.5 flex items-center justify-between text-left transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-[13px] bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5 text-white" strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[15px] sm:text-[16px] font-bold text-white tracking-tight">
                        {isLoading ? 'Verifying Credentials...' : 'Continue to OTP'}
                      </span>
                      <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-white/20 border border-white/30 text-white">
                        Step 2 → 3
                      </span>
                    </div>
                    <p className="text-[11.5px] text-blue-100 truncate mt-0.5">
                      Dispatch 6-digit security verification code
                    </p>
                  </div>
                </div>

                <div className="w-9 h-9 rounded-full bg-white/15 border border-white/20 group-hover:bg-white/25 flex items-center justify-center shrink-0 ml-2 group-hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-4 h-4 text-white transition-colors" strokeWidth={2.4} />
                </div>
              </button>

            </form>
          )}

          {/* ------------------------------------------------------- */}
          {/* STEP 3 OF 3: OTP VERIFICATION (WHITE CARD BOX)          */}
          {/* ------------------------------------------------------- */}
          {currentPage === 'SIGNIN' && authStep === 'OTP' && (
            <form onSubmit={handleVerifyOtp} className="animate-fadeIn space-y-3">
              
              {/* BOX 1: Step 3 Header Card (Click Back to return to Step 2) */}
              <div className="w-full rounded-[16px] bg-slate-50 border border-slate-200 px-4 py-3 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-[13px] bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5 text-[#155EEF]" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[15px] sm:text-[16px] font-bold text-[#071A3D] tracking-tight">
                      OTP Verification
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage('');
                    setAuthStep('CREDENTIALS');
                  }}
                  title="Back to Sign In Credentials"
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-[#155EEF] hover:border-[#155EEF] text-slate-600 hover:text-white flex items-center justify-center shrink-0 ml-2 transition-all shadow-xs cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 transition-colors" strokeWidth={2.2} />
                </button>
              </div>

              {/* Error Alert */}
              {errorMessage && (
                <div className="px-3.5 py-2.5 rounded-[14px] bg-rose-50 border border-rose-200 text-rose-700 text-[11.5px] font-medium flex items-center gap-2 animate-fadeIn">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Success Alert */}
              {successRole && (
                <div className="px-3.5 py-2.5 rounded-[14px] bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11.5px] font-medium flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Verified! Routing to {selectedPortal.name} workspace...</span>
                </div>
              )}

              {/* BOX 2: 6-Digit Security OTP Input Card */}
              <div className="w-full rounded-[16px] bg-slate-50 border border-slate-200 p-4 space-y-3 shadow-xs">
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold text-[#071A3D]">
                      6-Digit Security Code
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#155EEF]">
                      OTP: {generatedOtp || '123456'}
                    </span>
                  </div>

                  {otpTimer > 0 ? (
                    <span className="text-[10.5px] text-slate-500 font-medium">
                      Resend in {otpTimer}s
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="inline-flex items-center gap-1 text-[10.5px] text-[#155EEF] hover:underline font-semibold cursor-pointer"
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>Resend OTP</span>
                    </button>
                  )}
                </div>

                {/* 6 Digit Inputs */}
                <div className="flex justify-between items-center gap-2 pt-1" onPaste={handleOtpPaste}>
                  {otpInput.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpInputRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-11 h-12 text-center text-base font-bold rounded-[13px] bg-white border border-slate-300 focus:border-[#155EEF] text-[#155EEF] shadow-xs focus:ring-2 focus:ring-[#155EEF]/20 focus:outline-none transition"
                      autoFocus={idx === 0}
                    />
                  ))}
                </div>

                <p className="text-[11px] text-slate-500 text-center pt-0.5">
                  Enter the 6-digit verification code above to unlock portal
                </p>

              </div>

              {/* BOX 3: Action Card Button — Verify & Enter Portal */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full group rounded-[16px] bg-[#155EEF] hover:bg-[#1048B5] text-white px-4 py-3.5 flex items-center justify-between text-left transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-[13px] bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5 text-white" strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[15px] sm:text-[16px] font-bold text-white tracking-tight">
                        {isLoading ? 'Launching Portal...' : 'Verify & Enter Portal'}
                      </span>
                      <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-white/20 border border-white/30 text-white">
                        Authorized
                      </span>
                    </div>
                    <p className="text-[11.5px] text-blue-100 truncate mt-0.5">
                      Access {selectedPortal.name} Enterprise Workspace
                    </p>
                  </div>
                </div>

                <div className="w-9 h-9 rounded-full bg-white/15 border border-white/20 group-hover:bg-white/25 flex items-center justify-center shrink-0 ml-2 group-hover:translate-x-0.5 transition-all">
                  <ChevronRight className="w-4 h-4 text-white transition-colors" strokeWidth={2.4} />
                </div>
              </button>

            </form>
          )}



        </div>

      </div>

      {/* Dynamic Corporate Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
        initialEmail={email || selectedPortal.defaultEmail}
        targetRole={selectedPortal.role}
        portalName={selectedPortal.name}
        onSuccess={(updatedEmail, newPass) => {
          setEmail(updatedEmail);
          setPassword(newPass);
          setRecoveryNotice(`Password updated successfully for ${updatedEmail}! You can now proceed to sign in.`);
          setTimeout(() => setRecoveryNotice(''), 6000);
        }}
      />

      {/* Full-width Bottom Corporate Brand Bar */}
      <footer className="absolute bottom-0 left-0 right-0 bg-white py-2.5 sm:py-3 px-4 flex items-center justify-center gap-2 border-t border-slate-200 z-20 shadow-xs">
        <Shield className="w-4 h-4 text-[#155EEF] shrink-0" strokeWidth={2} />
        <span className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight">
          TASLIO Enterprise Systems • Hyderabad HQ
        </span>
      </footer>

    </div>
  );
};
