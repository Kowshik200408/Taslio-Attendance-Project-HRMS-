import React, { useState } from 'react';
import { Eye, EyeOff, Shield, Lock, Mail, CheckCircle, Sparkles, Building, ArrowRight } from 'lucide-react';
import { UserRole } from '../../types/hrms';
import { TaslioLogo } from '../common/TaslioLogo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  onRoleChange
}) => {
  const [email, setEmail] = useState('superior@gmail.com');
  const [password, setPassword] = useState('superior@123');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentRole);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  if (!isOpen) return null;

  const rolePresets: { role: UserRole; title: string; email: string; pass: string; desc: string }[] = [
    { role: 'SUPER_ADMIN', title: 'Superior (MD)', email: 'superior@gmail.com', pass: 'superior@123', desc: 'Master Command & Governance' },
    { role: 'HR_ADMIN', title: 'HR Admin Lead', email: 'hr@gmail.com', pass: 'hr@123', desc: 'Core HR, KYC & Lifecycle' },
    { role: 'MANAGER', title: 'Department Manager', email: 'manager@gmail.com', pass: 'manager@123', desc: 'Team Attendance & Approvals' },
    { role: 'FINANCE', title: 'Accounts Lead', email: 'finance@gmail.com', pass: 'finance@123', desc: 'Salary & Payroll Processing' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onRoleChange(selectedRole);
      setSuccessMessage(true);
      setTimeout(() => {
        setSuccessMessage(false);
        onClose();
      }, 1000);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A3D] animate-fadeIn">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border-2 border-[#00A8FF] bg-white text-[#071A3D]">
        
        {/* Accent Bar */}
        <div className="h-1.5 w-full bg-[#155EEF]" />
        
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#00A8FF]">
            <div className="flex items-center">
              <TaslioLogo size="lg" className="h-12 sm:h-14 w-auto" />
            </div>
            <button
              onClick={onClose}
              className="text-[#071A3D] hover:text-[#155EEF] p-1.5 rounded-lg border border-[#00A8FF] transition cursor-pointer"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          {/* Quick Persona Selector for Testing RBAC */}
          <div className="mt-6 mb-6">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#071A3D] mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#155EEF]" />
              Quick Demo Personas (Select a Role)
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {rolePresets.map((preset) => (
                <button
                  key={preset.role}
                  type="button"
                  onClick={() => {
                    setSelectedRole(preset.role);
                    setEmail(preset.email);
                    setPassword(preset.pass);
                  }}
                  className={`flex flex-col text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                    selectedRole === preset.role
                      ? 'border-[#155EEF] bg-white text-[#071A3D] ring-2 ring-[#00A8FF]'
                      : 'border-[#00A8FF] bg-white hover:border-[#155EEF] text-[#071A3D]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#071A3D]">{preset.title}</span>
                    {selectedRole === preset.role && (
                      <CheckCircle className="w-3.5 h-3.5 text-[#155EEF]" />
                    )}
                  </div>
                  <span className="text-[11px] text-[#071A3D] mt-0.5 truncate">{preset.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#071A3D] mb-1.5">
                Corporate Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#155EEF]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="name@taslio.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#00A8FF] rounded-xl text-xs text-[#071A3D] placeholder-[#071A3D] focus:outline-none focus:border-[#155EEF] transition"
                />
              </div>
            </div>

            {/* Password input with eye toggle */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-[#071A3D]">
                  Password
                </label>
                <a 
                  href="#forgot" 
                  onClick={(e) => { 
                    e.preventDefault(); 
                    setResetSent(true); 
                    setTimeout(() => setResetSent(false), 4000); 
                  }} 
                  className="text-xs text-[#155EEF] hover:underline transition font-medium"
                >
                  {resetSent ? '✓ Reset link sent to registered email' : 'Forgot password?'}
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#155EEF]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your secure password"
                  className="w-full pl-10 pr-11 py-2.5 bg-white border border-[#00A8FF] rounded-xl text-xs text-[#071A3D] placeholder-[#071A3D] focus:outline-none focus:border-[#155EEF] transition tracking-wider"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#155EEF] transition focus:outline-none cursor-pointer"
                  title={showPassword ? 'Hide password' : 'Show password'}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-[#155EEF]" />
                  ) : (
                    <Eye className="w-4 h-4 text-[#155EEF]" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#00A8FF] bg-white text-[#155EEF] cursor-pointer"
                />
                <span className="text-xs text-[#071A3D]">Remember this device</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 flex items-center justify-center gap-2 py-3 px-4 bg-[#155EEF] hover:bg-[#071A3D] text-white font-semibold text-xs rounded-xl border border-[#155EEF] transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-[#00A8FF] rounded-full animate-spin" />
              ) : successMessage ? (
                <>
                  <CheckCircle className="w-4 h-4 text-white" />
                  <span>Authenticated Successfully!</span>
                </>
              ) : (
                <>
                  <span>Sign In as {selectedRole.replace('_', ' ')}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer badge */}
          <div className="mt-6 pt-4 border-t border-[#00A8FF] flex items-center justify-between text-[11px] text-[#071A3D]">
            <span>Enterprise Edition v1.0 • Multi-tenant Ready</span>
            <span>256-bit TLS Encrypted</span>
          </div>

        </div>
      </div>
    </div>
  );
};
