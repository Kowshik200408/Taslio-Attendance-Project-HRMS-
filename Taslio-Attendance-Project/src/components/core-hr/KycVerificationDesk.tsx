import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Check, 
  X, 
  FileText, 
  ExternalLink, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  ShieldAlert, 
  ArrowLeft,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { Employee, KycDocument } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';
import { SummaryStrip } from '../common/SummaryStrip';

interface KycVerificationDeskProps {
  employees: Employee[];
  onVerifyDocument: (empId: string, docId: string, status: 'Verified' | 'Rejected') => void;
  onSelectEmployee?: (emp: Employee) => void;
}

type KycStatusFilter = 'Action Required' | 'All' | 'Verified' | 'Under Review' | 'Pending' | 'Rejected';

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
};

export const KycVerificationDesk: React.FC<KycVerificationDeskProps> = ({
  employees,
  onVerifyDocument,
  onSelectEmployee
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  // Default to 'Action Required' so all 7 pending/under-review employees are immediately visible and actionable
  const [statusFilter, setStatusFilter] = useState<KycStatusFilter>('Action Required');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [reviewingDoc, setReviewingDoc] = useState<KycDocument | null>(null);
  const [reviewingEmp, setReviewingEmp] = useState<Employee | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Flatten all documents with their employee context, sorting Pending / Under Review first
  const allRows: { employee: Employee; document: KycDocument }[] = [];
  employees.forEach(emp => {
    (emp.kycDocuments || []).forEach((doc: KycDocument) => {
      allRows.push({ employee: emp, document: doc });
    });
  });

  const statusPriority: Record<string, number> = {
    'Under Review': 1,
    'Pending': 2,
    'Rejected': 3,
    'Verified': 4
  };

  const sortedRows = [...allRows].sort((a, b) => {
    const pA = statusPriority[a.document.status] || 99;
    const pB = statusPriority[b.document.status] || 99;
    return pA - pB;
  });

  // Calculate live employee & document compliance metrics
  const totalDocs = allRows.length;
  const verifiedDocsCount = allRows.filter(r => r.document.status === 'Verified').length;
  const underReviewDocsCount = allRows.filter(r => r.document.status === 'Under Review').length;
  const pendingDocsCount = allRows.filter(r => r.document.status === 'Pending').length;
  const rejectedDocsCount = allRows.filter(r => r.document.status === 'Rejected').length;

  const verifiedEmpCount = employees.filter(e => e.kycStatus === 'Verified').length;
  const underReviewEmpCount = employees.filter(e => e.kycStatus === 'Under Review').length;
  const pendingEmpCount = employees.filter(e => e.kycStatus === 'Pending').length;
  const actionRequiredEmpCount = underReviewEmpCount + pendingEmpCount;
  const rejectedEmpCount = employees.filter(e => e.kycStatus === 'Rejected').length;

  const complianceRate = employees.length > 0 ? Math.round((verifiedEmpCount / employees.length) * 100) : 0;

  // Filter rows
  const filteredRows = sortedRows.filter(({ employee, document }) => {
    const matchesSearch = 
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      document.documentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'All'
        ? true
        : statusFilter === 'Action Required'
          ? (document.status === 'Under Review' || document.status === 'Pending' || employee.kycStatus === 'Under Review' || employee.kycStatus === 'Pending')
          : document.status === statusFilter;

    const matchesType = typeFilter === 'All' || document.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const handleOpenReview = (emp: Employee, doc: KycDocument) => {
    setReviewingEmp(emp);
    setReviewingDoc(doc);
  };

  const handleDirectAction = (emp: Employee, doc: KycDocument, status: 'Verified' | 'Rejected', e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onVerifyDocument(emp.id, doc.id, status);
    setNotification(
      status === 'Verified'
        ? `✓ Verified KYC for ${emp.id} • ${emp.name} (${doc.type}). Pending KYC count updated.`
        : `✕ Rejected KYC for ${emp.id} • ${emp.name} (${doc.type}).`
    );
    setTimeout(() => setNotification(null), 3500);
  };

  const handleAction = (status: 'Verified' | 'Rejected') => {
    if (!reviewingEmp || !reviewingDoc) return;
    onVerifyDocument(reviewingEmp.id, reviewingDoc.id, status);
    setNotification(
      status === 'Verified'
        ? `✓ Verified KYC for ${reviewingEmp.id} • ${reviewingEmp.name} (${reviewingDoc.type}).`
        : `✕ Rejected KYC for ${reviewingEmp.id} • ${reviewingEmp.name} (${reviewingDoc.type}).`
    );
    setReviewingEmp(null);
    setReviewingDoc(null);
    setTimeout(() => setNotification(null), 3500);
  };

  // Navigate to previous/next row inside the Review Modal
  const currentModalIndex = reviewingEmp && reviewingDoc
    ? filteredRows.findIndex(r => r.employee.id === reviewingEmp.id && r.document.id === reviewingDoc.id)
    : -1;

  const handleNavigateModal = (direction: 'prev' | 'next') => {
    if (currentModalIndex === -1) return;
    const targetIdx = direction === 'prev' ? currentModalIndex - 1 : currentModalIndex + 1;
    if (targetIdx >= 0 && targetIdx < filteredRows.length) {
      setReviewingEmp(filteredRows[targetIdx].employee);
      setReviewingDoc(filteredRows[targetIdx].document);
    }
  };

  const exportKycReport = () => {
    const headers = ['Employee ID', 'Employee Name', 'Department', 'Document Type', 'Document ID', 'Submission Date', 'Status'];
    const rows = filteredRows.map(r => [
      r.employee.id,
      r.employee.name,
      r.employee.department,
      r.document.type,
      r.document.documentNumber,
      r.document.uploadDate,
      r.document.status
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Taslio_KYC_Compliance_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#071A3D] flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#155EEF]" />
            Statutory KYC & Identity Verification
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={exportKycReport}
            className="px-3.5 py-2 rounded-xl bg-white hover:border-[#155EEF] text-[#071A3D] border border-slate-200 text-xs font-semibold transition flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#155EEF]" />
            <span>Export Status</span>
          </button>
        </div>
      </div>

      {/* Notification Toast */}
      {notification && (
        <div className="p-3.5 rounded-xl bg-white border-2 border-[#155EEF] text-[#071A3D] text-xs font-semibold flex items-center justify-between gap-2 animate-fadeIn shadow-md">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#155EEF] shrink-0" />
            <span>{notification}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-[#071A3D] hover:text-[#155EEF] text-xs font-bold px-1.5 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* 5 Top Stat Cards in a Horizontal Summary Strip */}
      <SummaryStrip cols={5}>
        {/* 1. Action Required (Matches Sidebar Badge 7!) */}
        <div 
          onClick={() => setStatusFilter('Action Required')}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setStatusFilter('Action Required'); } }}
          role="button"
          tabIndex={0}
          className={`p-4 transition-all cursor-pointer flex flex-col justify-between ${
            statusFilter === 'Action Required'
              ? 'bg-white ring-2 ring-inset ring-[#155EEF]'
              : 'bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#071A3D]">Pending KYC Queue</span>
            <div className="w-7 h-7 rounded-lg bg-white text-[#155EEF] border border-slate-200 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#155EEF] mt-2 font-mono">{actionRequiredEmpCount}</p>
          <span className="text-[10px] text-[#071A3D] block mt-1">
            {underReviewDocsCount + pendingDocsCount} Proofs Awaiting Verification
          </span>
        </div>

        {/* 2. Under Review */}
        <div 
          onClick={() => setStatusFilter('Under Review')}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setStatusFilter('Under Review'); } }}
          role="button"
          tabIndex={0}
          className={`p-4 transition-all cursor-pointer flex flex-col justify-between ${
            statusFilter === 'Under Review'
              ? 'bg-white ring-2 ring-inset ring-[#155EEF]'
              : 'bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#071A3D]">Under Review</span>
            <div className="w-7 h-7 rounded-lg bg-white text-[#155EEF] border border-slate-200 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#071A3D] mt-2 font-mono">{underReviewEmpCount}</p>
          <span className="text-[10px] text-[#071A3D] block mt-1">{underReviewDocsCount} Proofs In Processing</span>
        </div>

        {/* 3. Pending Submission */}
        <div 
          onClick={() => setStatusFilter('Pending')}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setStatusFilter('Pending'); } }}
          role="button"
          tabIndex={0}
          className={`p-4 transition-all cursor-pointer flex flex-col justify-between ${
            statusFilter === 'Pending'
              ? 'bg-white ring-2 ring-inset ring-[#155EEF]'
              : 'bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#071A3D]">Pending Verification</span>
            <div className="w-7 h-7 rounded-lg bg-white text-[#155EEF] border border-slate-200 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#071A3D] mt-2 font-mono">{pendingEmpCount}</p>
          <span className="text-[10px] text-[#071A3D] block mt-1">{pendingDocsCount} Proofs Action Required</span>
        </div>

        {/* 4. Verified */}
        <div 
          onClick={() => setStatusFilter('Verified')}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setStatusFilter('Verified'); } }}
          role="button"
          tabIndex={0}
          className={`p-4 transition-all cursor-pointer flex flex-col justify-between ${
            statusFilter === 'Verified'
              ? 'bg-white ring-2 ring-inset ring-[#155EEF]'
              : 'bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#071A3D]">Verified Employees</span>
            <div className="w-7 h-7 rounded-lg bg-white text-[#155EEF] border border-slate-200 flex items-center justify-center">
              <Check className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#071A3D] mt-2 font-mono">{verifiedEmpCount}</p>
          <span className="text-[10px] text-[#071A3D] block mt-1">{verifiedDocsCount} Proofs Authenticated</span>
        </div>

        {/* 5. Statutory Compliance Ratio */}
        <div 
          onClick={() => setStatusFilter('All')}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setStatusFilter('All'); } }}
          role="button"
          tabIndex={0}
          className={`p-4 transition-all cursor-pointer flex flex-col justify-between ${
            statusFilter === 'All'
              ? 'bg-white ring-2 ring-inset ring-[#155EEF]'
              : 'bg-white hover:ring-1 hover:ring-inset hover:ring-[#155EEF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#071A3D]">Compliance Rate</span>
            <div className="w-7 h-7 rounded-lg bg-white text-[#155EEF] border border-slate-200 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#071A3D] mt-2 font-mono">{complianceRate}%</p>
          <span className="text-[10px] text-[#071A3D] block mt-1">
            {employees.length} Staff ({totalDocs} Proofs • {rejectedEmpCount} Rejected)
          </span>
        </div>
      </SummaryStrip>

      {/* Main Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        
        {/* Table Search & Doc Type Filters Bar */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#155EEF]" />
              <input
                type="text"
                placeholder="Search by Employee ID, Name, Department, or Doc Number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-[#071A3D] placeholder-[#071A3D]/70 focus:outline-none focus:border-[#155EEF]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs text-[#071A3D]">
              <Filter className="w-3.5 h-3.5 text-[#155EEF]" />
              <span className="hidden sm:inline">Doc Type:</span>
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
            >
              <option value="All">All Types</option>
              <option value="Aadhaar Card">Aadhaar Card</option>
              <option value="PAN Card">PAN Card</option>
              <option value="Degree Certificate">Degree Certificate</option>
              <option value="Previous Relieving Letter">Previous Relieving Letter</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as KycStatusFilter)}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-[#071A3D] focus:outline-none focus:border-[#155EEF]"
            >
              <option value="Action Required">Needs Verification ({actionRequiredEmpCount})</option>
              <option value="All">All Statuses</option>
              <option value="Under Review">Under Review</option>
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Verification Rows Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-white border-b border-slate-100 text-[11px] font-semibold text-[#071A3D] uppercase tracking-wider">
                <th className="py-3.5 px-4">Employee ID</th>
                <th className="py-3.5 px-4">Employee Name</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Document Type</th>
                <th className="py-3.5 px-4">Identifier / Number</th>
                <th className="py-3.5 px-4">Submission Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Verification & Navigation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[#071A3D]">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#071A3D]">
                    <div className="space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-[#155EEF] mx-auto" />
                      <p className="font-bold text-sm text-[#071A3D]">No pending documents in this view!</p>
                      <button
                        type="button"
                        onClick={() => setStatusFilter('All')}
                        className="px-3.5 py-1.5 rounded-xl bg-[#155EEF] text-white text-xs font-semibold cursor-pointer"
                      >
                        View All {totalDocs} Proofs
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const emp = row.employee;
                  const doc = row.document;
                  const initials = getInitials(emp.name);
                  const isVerified = doc.status === 'Verified';

                  return (
                    <tr
                      key={`${emp.id}-${doc.id}`}
                      onClick={() => handleOpenReview(emp, doc)}
                      className="hover:bg-slate-50/70 transition cursor-pointer"
                    >
                      {/* 1. Employee ID (Clickable to open Employee Profile KYC tab) */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onSelectEmployee) {
                              onSelectEmployee(emp);
                            } else {
                              handleOpenReview(emp, doc);
                            }
                          }}
                          title="Click to open Employee KYC Profile"
                          className="font-mono text-xs font-bold text-[#155EEF] hover:bg-[#155EEF] hover:text-white bg-white px-2.5 py-1 rounded-lg border border-slate-200 transition cursor-pointer"
                        >
                          {emp.id}
                        </button>
                      </td>

                      {/* 2. Employee Name (Clickable to open Employee Profile KYC tab) */}
                      <td className="py-3.5 px-4">
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onSelectEmployee) {
                              onSelectEmployee(emp);
                            } else {
                              handleOpenReview(emp, doc);
                            }
                          }}
                          className="flex items-center gap-2.5 group cursor-pointer"
                          title="Click to open Employee KYC Profile"
                        >
                          <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-[#155EEF] font-black text-xs flex items-center justify-center shrink-0">
                            {initials}
                          </div>
                          <div>
                            <div className="font-bold text-[#071A3D] group-hover:text-[#155EEF] transition text-xs flex items-center gap-1">
                              <span>{emp.name}</span>
                              <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#155EEF] transition" />
                            </div>
                            <span className="text-[10px] text-[#071A3D] block">{emp.designation}</span>
                          </div>
                        </div>
                      </td>

                      {/* 3. Department */}
                      <td className="py-3.5 px-4 font-medium text-[#071A3D]">
                        {emp.department}
                      </td>

                      {/* Document Type */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-[#155EEF]" />
                          <span className="font-semibold text-[#071A3D]">{doc.type}</span>
                        </div>
                      </td>

                      {/* Document Number */}
                      <td className="py-3.5 px-4 text-[#071A3D] text-[11px] font-mono">
                        {doc.documentNumber}
                      </td>

                      {/* Submission Date */}
                      <td className="py-3.5 px-4 text-[#071A3D] text-[11px]">
                        {doc.uploadDate}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <StatusBadge status={doc.status} />
                      </td>

                      {/* Action Buttons: Direct Verify, Reject, Review Proof, & Profile Navigation */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {!isVerified && (
                            <>
                              <button
                                type="button"
                                onClick={(e) => handleDirectAction(emp, doc, 'Verified', e)}
                                className="px-3 py-1.5 rounded-xl bg-[#155EEF] hover:bg-[#071A3D] text-white border border-[#155EEF] text-xs font-semibold transition flex items-center gap-1 cursor-pointer shadow-2xs"
                                title="Accept & Verify KYC immediately"
                              >
                                <Check className="w-3.5 h-3.5 text-white" />
                                <span>Verify</span>
                              </button>

                              <button
                                type="button"
                                onClick={(e) => handleDirectAction(emp, doc, 'Rejected', e)}
                                className="px-2.5 py-1.5 rounded-xl bg-white hover:border-[#155EEF] text-[#071A3D] border border-slate-200 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                                title="Reject Document"
                              >
                                <X className="w-3.5 h-3.5 text-[#071A3D]" />
                                <span>Reject</span>
                              </button>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenReview(emp, doc);
                            }}
                            className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#155EEF] hover:text-white text-[#071A3D] border border-slate-200 hover:border-[#155EEF] text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
                            title="Inspect Document Proof"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Review</span>
                          </button>

                          {onSelectEmployee && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectEmployee(emp);
                              }}
                              className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#071A3D] hover:text-white text-[#155EEF] border border-slate-200 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
                              title="Open Employee KYC Profile"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              <span className="hidden xl:inline">Profile</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Inspector Modal with Prev / Next Navigation */}
      {reviewingEmp && reviewingDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A3D]/80 animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden space-y-5 p-6 shadow-2xl">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 font-black text-sm flex items-center justify-center text-[#155EEF]">
                  {getInitials(reviewingEmp.name)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#071A3D] flex items-center gap-2">
                    <span className="text-xs font-mono text-[#155EEF] bg-white px-2 py-0.5 rounded border border-slate-200">
                      {reviewingEmp.id}
                    </span>
                    <span>{reviewingEmp.name}</span>
                  </h3>
                  <p className="text-xs text-[#071A3D]">{reviewingEmp.designation} • {reviewingEmp.department}</p>
                </div>
              </div>

              {/* Modal Navigation & Close Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentModalIndex <= 0}
                  onClick={() => handleNavigateModal('prev')}
                  className="px-2.5 py-1.5 rounded-xl bg-white hover:border-[#155EEF] disabled:opacity-40 text-[#071A3D] border border-slate-200 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                  title="Previous Document"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#155EEF]" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={currentModalIndex === -1 || currentModalIndex >= filteredRows.length - 1}
                  onClick={() => handleNavigateModal('next')}
                  className="px-2.5 py-1.5 rounded-xl bg-white hover:border-[#155EEF] disabled:opacity-40 text-[#071A3D] border border-slate-200 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                  title="Next Document"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#155EEF]" />
                </button>
                {onSelectEmployee && (
                  <button
                    type="button"
                    onClick={() => {
                      const empToOpen = reviewingEmp;
                      setReviewingEmp(null);
                      setReviewingDoc(null);
                      onSelectEmployee(empToOpen);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#155EEF] hover:text-white text-[#155EEF] border border-slate-200 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                    title="Open Full Employee Profile"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Open Profile</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setReviewingEmp(null);
                    setReviewingDoc(null);
                  }}
                  className="p-1.5 rounded-xl text-[#071A3D] hover:text-[#155EEF] transition cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Document Details & Viewer */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#071A3D] bg-white p-3 rounded-xl border border-slate-200">
                <span>
                  Document: <strong className="text-[#071A3D]">{reviewingDoc.type}</strong> ({reviewingDoc.documentNumber})
                </span>
                <span>Uploaded: {reviewingDoc.uploadDate}</span>
              </div>

              {/* Document Image Preview */}
              <div className="relative h-64 rounded-2xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
                <img
                  src={reviewingDoc.previewUrl}
                  alt={reviewingDoc.type}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[#071A3D] p-3 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">{reviewingDoc.type}</span>
                    <span className="text-[10px] text-white">Statutory Proof on Record</span>
                  </div>
                  <a
                    href={reviewingDoc.previewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-white text-[#071A3D] text-[11px] font-semibold border border-slate-200 flex items-center gap-1 hover:text-[#155EEF] transition"
                  >
                    <ExternalLink className="w-3 h-3 text-[#155EEF]" /> Full Size
                  </a>
                </div>
              </div>
            </div>

            {/* Decision Actions Bar */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#071A3D]">Current Status:</span>
                <StatusBadge status={reviewingDoc.status} />
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setReviewingEmp(null);
                    setReviewingDoc(null);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white hover:border-[#155EEF] text-[#071A3D] border border-slate-200 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
                  title="Return to KYC Table"
                >
                  <ArrowLeft className="w-4 h-4 text-[#155EEF]" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Rejected')}
                  className="px-4 py-2 rounded-xl bg-white hover:border-[#155EEF] text-[#071A3D] border border-slate-200 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#071A3D]" />
                  <span>Reject</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Verified')}
                  className="px-5 py-2 rounded-xl bg-[#155EEF] hover:bg-[#071A3D] text-white text-xs font-semibold border border-[#155EEF] transition flex items-center gap-1.5 cursor-pointer"
                  title="Approve document and decrement pending KYC count"
                >
                  <Check className="w-4 h-4 text-white" />
                  <span>Approve & Verify</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
