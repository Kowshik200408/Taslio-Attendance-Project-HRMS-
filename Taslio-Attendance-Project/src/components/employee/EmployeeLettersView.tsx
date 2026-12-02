import React, { useState } from 'react';
import { FileText, Eye, ArrowRight } from 'lucide-react';
import { Employee, LeaveApplication } from '../../types/hrms';
import { LetterGeneratorModal } from '../core-hr/LetterGeneratorModal';

interface EmployeeLettersViewProps {
  employee?: Employee;
  leaveApplications?: LeaveApplication[];
}

export const EmployeeLettersView: React.FC<EmployeeLettersViewProps> = ({ 
  employee,
  leaveApplications = []
}) => {
  const [selectedLetterModalType, setSelectedLetterModalType] = useState<'confirmation' | 'appointment' | 'offer' | null>(null);

  // Fallback to Praveen Mulagalapati if not provided
  const currentEmployee: Employee = employee || {
    id: 'TS-ENG-017',
    companyId: 'TASLIO-CORP',
    name: 'Praveen Mulagalapati',
    preferredName: 'Praveen',
    email: 'mulagalapatipraveen012@gmail.com',
    phone: '+91 9876500592',
    gender: 'Male',
    dob: '1991-08-26',
    department: 'Engineering',
    designation: 'Software Engineer I',
    reportingManager: 'Madhu Saranya (Dept Manager)',
    joiningDate: '2021-07-01',
    workMode: 'On-Site',
    location: 'Hyderabad HQ (Madhapur)',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    bankDetails: {
      accountNumber: '•••• •••• 8368',
      ifsc: 'HDFC0001245',
      bankName: 'HDFC Bank - Hitec City',
      pan: 'ABCDE1016F'
    },
    salary: {
      basic: 32500,
      hra: 16250,
      specialAllowance: 16250,
      bonus: 0,
      gross: 65000,
      pf: 1800,
      esi: 0,
      professionalTax: 200,
      tds: 5200,
      totalDeductions: 7200,
      netSalary: 57800
    },
    kycStatus: 'Verified',
    kycDocuments: []
  };

  const letters = [
    {
      type: 'confirmation' as const,
      title: 'Employment Confirmation Letter',
      issueDate: '2026-10-15',
      authorizedBy: 'Bhargavi (Lead HRBP)',
      status: 'Official Confirmation'
    },
    {
      type: 'offer' as const,
      title: 'Offer of Employment',
      issueDate: '2021-06-02',
      authorizedBy: 'Bhargavi (Lead HRBP)',
      status: 'Official Offer Record'
    },
    {
      type: 'appointment' as const,
      title: 'Appointment Letter',
      issueDate: '2021-07-01',
      authorizedBy: 'Bhargavi (Lead HRBP)',
      status: 'Signed & Executed'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-[#155EEF]" />
          <h1 className="text-2xl font-bold text-[#071A3D] tracking-tight">
            My Letters & Documentation
          </h1>
        </div>
      </div>

      {/* Compact Horizontal Rows Table */}
      <div className="overflow-hidden rounded-xl bg-white border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-white text-[#071A3D] font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Document Title</th>
                <th className="py-3 px-4">Issue Date & Sign-off</th>
                <th className="py-3 px-4">Classification</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[#071A3D]">
              {letters.map((letter) => (
                <tr
                  key={letter.type}
                  onClick={() => setSelectedLetterModalType(letter.type)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedLetterModalType(letter.type);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  className="hover:bg-white transition cursor-pointer group focus:outline-none focus:bg-white"
                >
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg border border-slate-200 bg-white text-[#155EEF] shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-[#071A3D] group-hover:text-[#155EEF] transition-colors">
                        {letter.title}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-medium text-[#071A3D]">
                    <span>Issued {letter.issueDate} by {letter.authorizedBy}</span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-semibold border border-slate-200 bg-white text-[#071A3D]">
                      {letter.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedLetterModalType(letter.type);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#155EEF] hover:bg-[#155EEF] hover:text-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF] transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Document</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Letter Preview Modal */}
      {selectedLetterModalType && (
        <LetterGeneratorModal
          isOpen={!!selectedLetterModalType}
          onClose={() => setSelectedLetterModalType(null)}
          employees={[currentEmployee]}
          initialEmployee={currentEmployee}
          currentRole="EMPLOYEE"
          initialLetterType={selectedLetterModalType}
          leaveApplications={leaveApplications}
        />
      )}
    </div>
  );
};
