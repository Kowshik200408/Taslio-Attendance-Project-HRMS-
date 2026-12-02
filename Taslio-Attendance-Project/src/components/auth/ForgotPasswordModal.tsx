import React, { useState, useEffect } from 'react';
import { 
  X, 
  KeyRound, 
  Mail, 
  ShieldCheck, 
  Lock, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  ArrowRight,
  ShieldAlert,
  UserCheck,
  Building,
  Crown,
  Users,
  Wallet,
  Briefcase
} from 'lucide-react';
import { UserRole } from '../../types/hrms';
import { updateStoredPassword } from '../../utils/storage';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string, newPass: string) => void;
  initialEmail?: string;
  targetRole?: UserRole;
  portalName?: string;
}

export interface RoleAccountConfig {
  role: UserRole;
  portalTitle: string;
  badgeLabel: string;
  badgeClass: string;
  borderClass: string;
  icon: any;
  description: string;
  authorizedAccounts: {
    email: string;
    name: string;
    designation: string;
  }[];
}

const ROLE_CONFIGS: Record<UserRole, RoleAccountConfig> = {
  HR_ADMIN: {
    role: 'HR_ADMIN',
    portalTitle: 'HR Administration Portal',
    badgeLabel: 'HR Operations Access',
    badgeClass: 'bg-sky-50 border-sky-200 text-[#0284C7]',
    borderClass: 'border-sky-500',
    icon: Users,
    description: 'People Operations, KYC Verification & Employment Lifecycle',
    authorizedAccounts: [
      { email: 'hr@gmail.com', name: 'Bhargavi', designation: 'HR Admin Lead' },
      { email: 'bhargavi@taslio.com', name: 'Bhargavi (Corporate)', designation: 'Lead HRBP' }
    ]
  },
  HR_EXECUTIVE: {
    role: 'HR_EXECUTIVE',
    portalTitle: 'HR Operations Portal',
    badgeLabel: 'HR Operations Access',
    badgeClass: 'bg-sky-50 border-sky-200 text-[#0284C7]',
    borderClass: 'border-sky-500',
    icon: Users,
    description: 'People Operations & Employment Lifecycle',
    authorizedAccounts: [
      { email: 'hr@gmail.com', name: 'Bhargavi', designation: 'HR Admin Lead' }
    ]
  },
  SUPER_ADMIN: {
    role: 'SUPER_ADMIN',
    portalTitle: 'Executive Administration (MD)',
    badgeLabel: 'Executive Access',
    badgeClass: 'bg-blue-50 border-blue-200 text-[#155EEF]',
    borderClass: 'border-blue-600',
    icon: Crown,
    description: 'Enterprise Governance, System Architecture & Executive Command',
    authorizedAccounts: [
      { email: 'superior@gmail.com', name: 'Ashok', designation: 'Managing Director (MD)' },
      { email: 'admin@gmail.com', name: 'System Admin', designation: 'IT Operations Lead' },
      { email: 'ashok@taslio.com', name: 'Ashok (Corporate)', designation: 'Executive Managing Director' },
      { email: 'admin@taslio.com', name: 'Security Admin', designation: 'Corporate System Admin' }
    ]
  },
  FINANCE: {
    role: 'FINANCE',
    portalTitle: 'Accounts & Payroll Portal',
    badgeLabel: 'Accounts Operations',
    badgeClass: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    borderClass: 'border-emerald-600',
    icon: Wallet,
    description: 'Corporate Accounts, Payroll Disbursement & Statutory Tax',
    authorizedAccounts: [
      { email: 'finance@gmail.com', name: 'Lokesh', designation: 'Accounts Controller' },
      { email: 'lokesh@taslio.com', name: 'Lokesh (Corporate)', designation: 'Senior Accounts Manager' }
    ]
  },
  MANAGER: {
    role: 'MANAGER',
    portalTitle: 'Department Management Portal',
    badgeLabel: 'Department Management',
    badgeClass: 'bg-amber-50 border-amber-200 text-amber-700',
    borderClass: 'border-amber-600',
    icon: Briefcase,
    description: 'Engineering Rostering, Shift Approvals & Team Governance',
    authorizedAccounts: [
      { email: 'manager@gmail.com', name: 'Madhu Saranya', designation: 'Department Manager' },
      { email: 'madhu.saranya@taslio.com', name: 'Madhu (Corporate)', designation: 'Engineering Lead' }
    ]
  },
  EMPLOYEE: {
    role: 'EMPLOYEE',
    portalTitle: 'Employee Self-Service Portal',
    badgeLabel: 'Staff Self-Service',
    badgeClass: 'bg-indigo-50 border-indigo-200 text-[#4F46E5]',
    borderClass: 'border-indigo-600',
    icon: UserCheck,
    description: 'Attendance Telemetry, Leave Requests & Official Payslips',
    authorizedAccounts: [
      { email: 'mulagalapatipraveen012@gmail.com', name: 'Praveen Mulagalapati', designation: 'Engineering Staff' },
      { email: 'employee@gmail.com', name: 'Staff Account', designation: 'Engineering Staff' },
      { email: 'rohan.gupta@taslio.com', name: 'Rohan Gupta', designation: 'Frontend Engineer' },
      { email: 'rohan@gmail.com', name: 'Rohan (Alternate)', designation: 'Frontend Engineer' },
      { email: 'vikram@taslio.com', name: 'Vikramaditya', designation: 'Cloud Infrastructure Engineer' }
    ]
  }
};

export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialEmail = '',
  targetRole = 'HR_ADMIN',
  portalName = 'HR'
}) => {
  const roleConfig = ROLE_CONFIGS[targetRole] || ROLE_CONFIGS.HR_ADMIN;
  const RoleIcon = roleConfig.icon || KeyRound;

  // Initialize email strictly from target role accounts
  const resolveDefaultEmail = () => {
    const trimmed = (initialEmail || '').trim().toLowerCase();
    const isAuthorized = roleConfig.authorizedAccounts.some(acc => acc.email.toLowerCase() === trimmed);
    if (isAuthorized) return trimmed;
    return roleConfig.authorizedAccounts[0]?.email || 'hr@gmail.com';
  };

  const [email, setEmail] = useState(resolveDefaultEmail);
  const [step, setStep] = useState<'VERIFY' | 'NEW_PASSWORD' | 'SUCCESS'>('VERIFY');
  const [generatedCode, setGeneratedCode] = useState(() => Math.floor(100000 + Math.random() * 900000).toString());
  const [enteredCode, setEnteredCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync state whenever modal opens or targetRole changes
  useEffect(() => {
    if (isOpen) {
      const defaultEmail = resolveDefaultEmail();
      setEmail(defaultEmail);
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedCode(code);
      setEnteredCode(code);
      setStep('VERIFY');
      setNewPassword('');
      setConfirmPassword('');
      setErrorMsg('');
      setIsSubmitting(false);
    }
  }, [isOpen, targetRole, initialEmail]);

  if (!isOpen) return null;

  const handleSendCode = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setEnteredCode(code); // Pre-fill for friction-free verification
    setErrorMsg('');
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !trimmed.includes('@')) {
      setErrorMsg('Please enter a valid corporate email address.');
      return;
    }

    // STRICT ROLE ISOLATION VALIDATION:
    // User can ONLY recover passwords for accounts registered under the CURRENT ACTIVE ROLE
    const isAuthorizedForRole = roleConfig.authorizedAccounts.some(
      acc => acc.email.toLowerCase() === trimmed
    );

    if (!isAuthorizedForRole) {
      setErrorMsg(
        `Access Denied: '${email}' is not an authorized ${roleConfig.portalTitle} account. Cross-role password modification is strictly blocked by corporate security policy.`
      );
      return;
    }

    if (enteredCode.trim() !== generatedCode.trim()) {
      setErrorMsg('Invalid verification token. Please verify the 6-digit code.');
      return;
    }

    setStep('NEW_PASSWORD');
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (newPassword.length < 6) {
      setErrorMsg('Password must contain at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter carefully.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      updateStoredPassword(email.trim(), newPassword);
      setIsSubmitting(false);
      setStep('SUCCESS');
    }, 600);
  };

  const handleFinish = () => {
    onSuccess(email.trim(), newPassword);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800">
        
        {/* Top Role-Themed Accent Bar */}
        <div className={`h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500`} />

        {/* Modal Header with Role Identity */}
        <div className="p-5 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100 text-[#155EEF]">
              <RoleIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">Reset Corporate Password</h3>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">

          {step === 'VERIFY' && (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              
              {/* Role Isolation Enforced Banner */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 text-xs flex items-start gap-2.5">
                <div className="p-1 rounded-md bg-blue-100 text-blue-700 mt-0.5 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="font-semibold text-slate-900 block text-[11.5px]">
                    Role Isolation Enforced: {roleConfig.portalTitle}
                  </span>
                  <span className="text-slate-500 text-[10.5px] leading-relaxed block mt-0.5">
                    You can only reset credentials for verified accounts in this portal. Modifying passwords of other corporate roles is strictly prohibited.
                  </span>
                </div>
              </div>

              {/* Authorized Accounts for this Role Only */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Authorized {portalName || roleConfig.badgeLabel} Accounts
                </label>
                <div className="flex flex-col gap-1.5">
                  {roleConfig.authorizedAccounts.map((acc) => {
                    const isSelected = email.toLowerCase() === acc.email.toLowerCase();
                    return (
                      <button
                        key={acc.email}
                        type="button"
                        onClick={() => {
                          setEmail(acc.email);
                          setErrorMsg('');
                        }}
                        className={`w-full p-2.5 rounded-xl text-left text-xs font-medium transition cursor-pointer border flex items-center justify-between ${
                          isSelected
                            ? 'bg-blue-50/80 border-blue-500 text-blue-900 shadow-2xs ring-1 ring-blue-500'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900">{acc.name}</span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-normal">
                              {acc.designation}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-500 font-mono mt-0.5 block">
                            {acc.email}
                          </span>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'
                        }`}>
                          {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Corporate Email Address Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Corporate Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder={`e.g. ${roleConfig.authorizedAccounts[0]?.email}`}
                    className="w-full pl-9 pr-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-slate-900 font-mono"
                  />
                </div>
              </div>

              {/* Security Verification Token Simulation */}
              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-[11px] text-blue-900 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span>One-Time Security Token</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSendCode}
                    className="text-[10px] text-blue-600 hover:underline flex items-center gap-1 font-medium cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Regenerate</span>
                  </button>
                </div>
                <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-blue-200">
                  <span className="text-xs text-slate-500">Security Token:</span>
                  <span className="font-mono text-sm font-bold tracking-widest text-blue-700">{generatedCode}</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">
                  Token auto-filled for instant verification. In production, this token is dispatched to the corporate mailbox via SMTP.
                </p>
              </div>

              {/* Verification Code Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Enter 6-Digit Token
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={enteredCode}
                  onChange={(e) => setEnteredCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="6-digit token"
                  className="w-full px-3.5 py-2 text-center text-sm font-mono tracking-widest font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-slate-900"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-red-700 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="leading-snug">{errorMsg}</span>
                </div>
              )}

              <div className="pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2 px-3 text-xs font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                >
                  <span>Verify Identity</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {step === 'NEW_PASSWORD' && (
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Resetting credentials for:</span>
                  <span className={`px-2 py-0.2 rounded-full font-semibold border ${roleConfig.badgeClass}`}>
                    {roleConfig.badgeLabel}
                  </span>
                </div>
                <span className="font-semibold text-slate-900 truncate block font-mono">{email}</span>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  New Corporate Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-9 pr-9 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat new password"
                    className="w-full pl-9 pr-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-slate-900"
                  />
                </div>
              </div>

              {/* Password Match Status */}
              {newPassword && confirmPassword && (
                <div className={`p-2 rounded-lg text-[11px] flex items-center gap-1.5 ${
                  newPassword === confirmPassword 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}>
                  {newPassword === confirmPassword ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Passwords match securely</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      <span>Passwords do not match</span>
                    </>
                  )}
                </div>
              )}

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-red-700 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('VERIFY')}
                  className="flex-1 py-2 px-3 text-xs font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 active:scale-98"
                >
                  {isSubmitting ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  <span>{isSubmitting ? 'Updating...' : `Update ${portalName || 'Role'} Password`}</span>
                </button>
              </div>
            </form>
          )}

          {step === 'SUCCESS' && (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-300 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900">Password Updated Successfully!</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Credentials for <span className="font-semibold text-blue-600 font-mono">{email}</span> have been securely updated for <span className="font-semibold text-slate-800">{roleConfig.portalTitle}</span>.
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-left text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Corporate Portal:</span>
                  <span className="font-semibold text-slate-800">{roleConfig.portalTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Account:</span>
                  <span className="font-semibold text-slate-800 font-mono">{email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Updated Password:</span>
                  <span className="font-mono font-semibold text-emerald-600">{newPassword}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleFinish}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <span>Continue to {portalName || 'Portal'} Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

        {/* Modal Footer Security Note */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-500">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-slate-400" />
            Role Isolation Enforced
          </span>
          <span>{roleConfig.portalTitle}</span>
        </div>

      </div>
    </div>
  );
};
