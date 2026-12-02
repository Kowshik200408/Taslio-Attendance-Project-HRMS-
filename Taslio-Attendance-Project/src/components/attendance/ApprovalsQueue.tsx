import React, { useState } from 'react';
import { 
  CheckSquare, 
  Check, 
  X, 
  Clock, 
  Home, 
  AlertCircle, 
  CheckCircle2, 
  Calendar,
  MessageSquare
} from 'lucide-react';
import { RegularizationRequest } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';

interface ApprovalsQueueProps {
  requests: RegularizationRequest[];
  onAction: (id: string, status: 'Approved' | 'Rejected') => void;
}

export const ApprovalsQueue: React.FC<ApprovalsQueueProps> = ({
  requests,
  onAction
}) => {
  const [toast, setToast] = useState<string | null>(null);

  const handleActionClick = (id: string, name: string, type: string, status: 'Approved' | 'Rejected') => {
    onAction(id, status);
    setToast(`${status} ${type} for ${name}!`);
    setTimeout(() => setToast(null), 3500);
  };

  const pending = requests.filter(r => r.status === 'Pending');
  const completed = requests.filter(r => r.status !== 'Pending');

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-indigo-600" />
            Attendance Regularization & Exceptions Queue
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            {pending.length} Pending
          </span>
        </div>
      </div>

      {toast && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      {/* Pending Action Cards */}
      <div className="space-y-4">
        {/* <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
          Pending Approvals Awaiting Manager / HR Sign-off
        </h2> */}

        {pending.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center text-slate-500 text-xs shadow-sm">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-80" />
            Great job! No pending regularization or WFH requests to approve.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pending.map((req) => (
              <div
                key={req.id}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 transition shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={req.avatar}
                      alt={req.employeeName}
                      className="w-11 h-11 rounded-full object-cover border border-slate-200 ring-1 ring-indigo-200"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-[#155EEF] font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">{req.employeeId}</span>
                        <span className="text-xs font-bold text-slate-900">{req.employeeName}</span>
                        <span className="text-[11px] text-slate-500">• {req.department}</span>
                      </div>
                    </div>
                  </div>

                  <StatusBadge status={req.type} />
                </div>

                {/* Details */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Requested Date: <strong className="text-slate-900">{req.date}</strong></span>
                  </div>
                  <div className="text-slate-600 text-[11px] pl-5">
                    {req.details}
                  </div>
                  <div className="flex items-start gap-2 pt-1 text-slate-700">
                    <MessageSquare className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                    <span className="text-[11px] italic text-slate-700">"{req.reason}"</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-[10px] text-slate-400">Submitted {req.submittedAt}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleActionClick(req.id, req.employeeName, req.type, 'Rejected')}
                      className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                    <button
                      onClick={() => handleActionClick(req.id, req.employeeName, req.type, 'Approved')}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition flex items-center gap-1.5 active:scale-95 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Previously Processed */}
      {completed.length > 0 && (
        <div className="mt-8 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Recently Processed Requests
          </h2>
          <div className="divide-y divide-slate-100 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-sm">
            {completed.map(req => (
              <div key={req.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img src={req.avatar} alt={req.employeeName} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-[#155EEF] font-bold bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200">{req.employeeId}</span>
                      <span className="font-bold text-slate-900 text-xs">{req.employeeName}</span>
                      <span className="text-[11px] text-slate-500">• {req.department}</span>
                    </div>
                    <span className="text-slate-500 text-[11px] block mt-0.5">{req.type} for {req.date}</span>
                  </div>
                </div>
                <StatusBadge status={req.status} />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
