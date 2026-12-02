import React, { useState } from 'react';
import { 
  FileCode2, 
  Search, 
  ShieldCheck, 
  User, 
  Download, 
  Lock,
  Sparkles
} from 'lucide-react';
import { AuditLogEntry } from '../../types/hrms';
import { StatusBadge } from '../common/Badge';

interface AuditLogsViewProps {
  logs: AuditLogEntry[];
}

export const AuditLogsView: React.FC<AuditLogsViewProps> = ({ logs }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = logs.filter(l => 
    l.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.changeSummary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportAuditLogs = () => {
    const headers = ['Log ID', 'Timestamp', 'Actor Name', 'Actor Role', 'Action Type', 'Entity', 'Entity ID', 'Change Summary'];
    const rows = filtered.map(log => [
      `"${log.id}"`,
      `"${log.timestamp}"`,
      `"${log.actor}"`,
      `"${log.role}"`,
      `"${log.action}"`,
      `"${log.entity}"`,
      `"${log.entityId}"`,
      `"${(log.changeSummary || '').replace(/"/g, '""')}"`
    ].join(','));

    const csvContent = [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Taslio_Compliance_Audit_Log_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <FileCode2 className="w-6 h-6 text-indigo-600" />
            System Audit Trails & Governance
          </h1>
        </div>

        <button
          onClick={handleExportAuditLogs}
          className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs font-semibold transition flex items-center gap-2 self-start sm:self-auto shadow-sm active:scale-98 cursor-pointer"
          title="Export immutable audit trail to CSV"
        >
          <Download className="w-4 h-4 text-indigo-600" />
          <span>Export Audit Log (CSV)</span>
        </button>
      </div>

      {/* Security Banner */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center gap-3 text-xs">
        <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <span className="font-bold text-slate-900 block">Audit Immutability Enforced</span>
        </div>
      </div>

      {/* Search Filter */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
        <div className="relative max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by actor, action name, entity..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 shadow-sm"
          />
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Timestamp (UTC+5:30)</th>
                <th className="py-3.5 px-4">Actor & Role</th>
                <th className="py-3.5 px-4">Action Type</th>
                <th className="py-3.5 px-4">Entity</th>
                <th className="py-3.5 px-4">Change Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-3 px-4 font-mono text-slate-500 text-[11px]">
                    {log.timestamp}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{log.actor}</div>
                    <span className="text-[10px] text-indigo-700 font-mono">{log.role}</span>
                  </td>
                  <td className="py-3 px-4 text-[11px]">
                    <span className="font-mono font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    <div>{log.entity}</div>
                    <span className="font-mono text-[10px] text-slate-500">{log.entityId}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    {log.changeSummary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
