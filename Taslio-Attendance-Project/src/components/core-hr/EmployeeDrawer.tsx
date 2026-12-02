import React, { useState } from 'react';
import { 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Building, 
  FileText, 
  CreditCard, 
  ShieldCheck, 
  User, 
  Download, 
  Sparkles 
} from 'lucide-react';
import { Employee } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';

interface EmployeeDrawerProps {
  employee: Employee | null;
  onClose: () => void;
  onGenerateLetter: (emp: Employee) => void;
}

export const EmployeeDrawer: React.FC<EmployeeDrawerProps> = ({
  employee,
  onClose,
  onGenerateLetter
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'salary' | 'kyc'>('profile');

  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-xl bg-white border-l border-slate-200 shadow-2xl flex flex-col text-slate-900">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-start justify-between">
            <div className="flex items-center gap-4">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-200 shadow-sm"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-indigo-50 text-[#155EEF] border border-indigo-200 font-bold">
                    {employee.id}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">{employee.name}</h2>
                  <span className="text-xs text-slate-500">• {employee.designation}</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <StatusBadge status={employee.status} />
                  <span className="text-[11px] text-slate-500">• {employee.department} • Joined {employee.joiningDate}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-slate-200 px-6 bg-slate-50/50 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-3 px-4 border-b-2 transition ${
                activeTab === 'profile'
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Job & Personal Info
            </button>
            <button
              onClick={() => setActiveTab('salary')}
              className={`py-3 px-4 border-b-2 transition ${
                activeTab === 'salary'
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Salary & Statutory
            </button>
            <button
              onClick={() => setActiveTab('kyc')}
              className={`py-3 px-4 border-b-2 transition flex items-center gap-1.5 ${
                activeTab === 'kyc'
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              KYC Documents
            </button>
          </div>

          {/* Drawer Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeTab === 'profile' && (
              <div className="space-y-5">
                {/* Employment info */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-indigo-600" />
                    Organization & Employment
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-500 block">Department</span>
                      <span className="font-medium text-slate-800">{employee.department}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Reporting Manager</span>
                      <span className="font-medium text-slate-800">{employee.reportingManager}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Work Mode</span>
                      <span className="font-medium text-slate-800">{employee.workMode}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Location</span>
                      <span className="font-medium text-slate-800">{employee.location}</span>
                    </div>
                  </div>
                </div>

                {/* Contact info */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-indigo-600" />
                    Contact & Identification
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-700">{employee.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-700">{employee.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-700">DOB: {employee.dob} ({employee.gender})</span>
                    </div>
                  </div>
                </div>

                {/* Generate Letter Button */}
                <div className="pt-2">
                  <button
                    onClick={() => onGenerateLetter(employee)}
                    className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Generate Official Appointment / Offer Letter</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'salary' && (
              <div className="space-y-4 text-xs">
                {/* Salary summary card */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Monthly Net Payout</span>
                    <span className="text-lg font-mono font-bold text-emerald-700">
                      ₹{employee.salary.netSalary.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-200 pt-2">
                    <span>Monthly Gross: ₹{employee.salary.gross.toLocaleString('en-IN')}</span>
                    <span>Total Deductions: ₹{employee.salary.totalDeductions.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Earnings & Deductions Breakdown */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Earnings */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="font-semibold text-emerald-700 block text-[11px] uppercase tracking-wider">Earnings</span>
                    <div className="flex justify-between text-slate-600">
                      <span>Basic Pay:</span>
                      <span className="font-mono text-slate-900 font-medium">₹{employee.salary.basic.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>HRA:</span>
                      <span className="font-mono text-slate-900 font-medium">₹{employee.salary.hra.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Special Allow.:</span>
                      <span className="font-mono text-slate-900 font-medium">₹{employee.salary.specialAllowance.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Deductions */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="font-semibold text-rose-700 block text-[11px] uppercase tracking-wider">Deductions</span>
                    <div className="flex justify-between text-slate-600">
                      <span>PF (Employee):</span>
                      <span className="font-mono text-rose-600 font-medium">₹{employee.salary.pf.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Prof. Tax (PT):</span>
                      <span className="font-mono text-rose-600 font-medium">₹{employee.salary.professionalTax.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>TDS:</span>
                      <span className="font-mono text-rose-600 font-medium">₹{employee.salary.tds.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Bank Details */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="font-semibold text-slate-700 block text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
                    Bank Account Information
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-slate-500 text-xs">
                    <div>Bank: <span className="text-slate-800 font-medium">{employee.bankDetails.bankName}</span></div>
                    <div>A/C: <span className="text-slate-800 font-mono font-medium">{employee.bankDetails.accountNumber}</span></div>
                    <div>IFSC: <span className="text-slate-800 font-mono font-medium">{employee.bankDetails.ifsc}</span></div>
                    <div>PAN: <span className="text-slate-800 font-mono font-medium">{employee.bankDetails.pan}</span></div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'kyc' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Uploaded Verification Documents
                  </span>
                  <StatusBadge status={employee.kycStatus} />
                </div>

                <div className="space-y-3">
                  {employee.kycDocuments.map((doc) => (
                    <div key={doc.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-slate-900 block">{doc.type}</span>
                          <span className="text-[10px] text-slate-500 font-mono">Doc #{doc.documentNumber} • Uploaded {doc.uploadDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <StatusBadge status={doc.status} />
                        <a
                          href={doc.previewUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
                          title="View Document"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
            <span>Company ID: {employee.companyId}</span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-sm font-medium transition"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
