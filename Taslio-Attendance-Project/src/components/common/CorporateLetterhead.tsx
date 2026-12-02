import React, { useEffect } from 'react';
import { MapPin, Globe } from 'lucide-react';

/**
 * Preload and decode the high-resolution letterhead image into memory before export or print.
 */
export const preloadLetterhead = async (): Promise<void> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve();
      return;
    }
    const img = new Image();
    img.src = '/taslasoft-new-letterhead.png';
    if (img.complete) {
      if ('decode' in img) {
        img.decode().then(() => resolve()).catch(() => resolve());
      } else {
        resolve();
      }
    } else {
      img.onload = () => {
        if ('decode' in img) {
          img.decode().then(() => resolve()).catch(() => resolve());
        } else {
          resolve();
        }
      };
      img.onerror = () => resolve();
    }
  });
};

interface CorporateLetterheadProps {
  refNumber?: string;
  issueDate?: string;
  children: React.ReactNode;
  className?: string;
  hideFooter?: boolean;
  hideRefDate?: boolean;
}

export const TaslaSoftLogo: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const titleSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl sm:text-[26px]';
  const taglineSize = size === 'sm' ? 'text-[7.5px]' : size === 'lg' ? 'text-[11px]' : 'text-[9px] sm:text-[9.5px]';

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Network Globe Geodesic Sphere Icon */}
      <div className={`${iconSize} relative shrink-0 flex items-center justify-center`}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xs" fill="none">
          <circle cx="50" cy="50" r="42" stroke="#2563EB" strokeWidth="1.5" strokeOpacity="0.35" />
          <ellipse cx="50" cy="50" rx="42" ry="18" stroke="#3B82F6" strokeWidth="1.2" strokeOpacity="0.4" />
          <ellipse cx="50" cy="50" rx="18" ry="42" stroke="#3B82F6" strokeWidth="1.2" strokeOpacity="0.4" />
          <line x1="50" y1="8" x2="80" y2="28" stroke="#1D4ED8" strokeWidth="1.5" strokeOpacity="0.5" />
          <line x1="80" y1="28" x2="88" y2="60" stroke="#2563EB" strokeWidth="1.5" strokeOpacity="0.5" />
          <line x1="88" y1="60" x2="68" y2="88" stroke="#1D4ED8" strokeWidth="1.5" strokeOpacity="0.5" />
          <line x1="68" y1="88" x2="32" y2="88" stroke="#2563EB" strokeWidth="1.5" strokeOpacity="0.5" />
          <line x1="32" y1="88" x2="12" y2="60" stroke="#1D4ED8" strokeWidth="1.5" strokeOpacity="0.5" />
          <line x1="12" y1="60" x2="20" y2="28" stroke="#2563EB" strokeWidth="1.5" strokeOpacity="0.5" />
          <line x1="20" y1="28" x2="50" y2="8" stroke="#1D4ED8" strokeWidth="1.5" strokeOpacity="0.5" />
          <line x1="50" y1="8" x2="50" y2="92" stroke="#60A5FA" strokeWidth="1.2" strokeOpacity="0.4" />
          <line x1="8" y1="50" x2="92" y2="50" stroke="#60A5FA" strokeWidth="1.2" strokeOpacity="0.4" />
          <line x1="20" y1="28" x2="80" y2="72" stroke="#3B82F6" strokeWidth="1" strokeOpacity="0.35" />
          <line x1="20" y1="72" x2="80" y2="28" stroke="#3B82F6" strokeWidth="1" strokeOpacity="0.35" />
          <circle cx="50" cy="8" r="3.2" fill="#2563EB" />
          <circle cx="80" cy="28" r="3" fill="#3B82F6" />
          <circle cx="88" cy="60" r="3.2" fill="#1D4ED8" />
          <circle cx="68" cy="88" r="3" fill="#2563EB" />
          <circle cx="32" cy="88" r="3" fill="#3B82F6" />
          <circle cx="12" cy="60" r="3.2" fill="#1D4ED8" />
          <circle cx="20" cy="28" r="3" fill="#2563EB" />
          <circle cx="50" cy="50" r="4" fill="#1D4ED8" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className={`font-black ${titleSize} tracking-tight leading-none flex items-center`}>
          <span className="relative inline-flex items-center text-[#0B2A59]">
            <span className="text-[#EA580C] font-black mr-[1px]">T</span>
            <span>ASLA</span>
          </span>
          <span className="text-[#1D4ED8] font-black ml-1.5 tracking-tight">SOFT</span>
        </div>
        <div className={`flex items-center gap-1.5 mt-1 text-[#C27A23] font-bold ${taglineSize} tracking-[0.22em] uppercase`}>
          <span className="h-[1px] w-4 bg-[#D97706]/60 inline-block" />
          <span>EMPOWER . IT . SOLUTIONS</span>
          <span className="h-[1px] w-4 bg-[#D97706]/60 inline-block" />
        </div>
      </div>
    </div>
  );
};

export interface CorporatePageProps {
  pageNumber?: number;
  totalPages?: number;
  refNumber?: string;
  issueDate?: string;
  recipientName?: string;
  hideRefDate?: boolean;
  isContinuation?: boolean;
  children: React.ReactNode;
  className?: string;
  footerNote?: string;
}

/**
 * CorporatePage: Represents EXACTLY ONE physical A4 page.
 * Every page independently displays the complete reference letterhead template:
 * Top logo/header, background stationery graphics, borders, and bottom Cyber Towers footer.
 */
export const CorporatePage: React.FC<CorporatePageProps> = ({
  pageNumber,
  totalPages,
  refNumber,
  issueDate,
  recipientName,
  hideRefDate = false,
  isContinuation = false,
  children,
  className = '',
  footerNote
}) => {
  useEffect(() => {
    preloadLetterhead();
  }, []);

  const isMultiPage = totalPages && totalPages > 1;

  return (
    <div 
      className={`corporate-page relative w-full max-w-[820px] mx-auto bg-white text-slate-900 shadow-xl rounded-2xl border border-slate-300 font-sans text-xs overflow-hidden min-h-[1123px] print:shadow-none print:border-none print:rounded-none ${className}`}
      data-page-number={pageNumber}
    >
      {/* 1. Official TASLA SOFT Corporate Letterhead Stationery Background Image (Repeated on EVERY page) */}
      <img 
        src="/taslasoft-letterhead.png" 
        alt="TASLA SOFT Official Letterhead" 
        loading="eager"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0 print:block" 
      />

      {/* 2. Document Content Area: Strictly reserves space for the official header (top 115px/31mm) and footer (bottom 96px/26mm) */}
      <div className="relative z-10 pt-[115px] sm:pt-[120px] pb-[96px] sm:pb-[102px] px-8 sm:px-12 flex flex-col justify-between min-h-[1123px] box-border print:min-h-0 print:h-[297mm] print:max-h-[297mm] print:pt-[31mm] print:pb-[26mm] print:px-[16mm]">
        
        {/* Top Reference / Continuation Sub-Header Bar */}
        <div className="shrink-0 mb-3">
          {isContinuation || (pageNumber && pageNumber > 1) ? (
            /* Continuation Header for Page 2+ */
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-700 pb-2 border-b border-slate-300/80">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-950 tracking-tight">REF: {refNumber || 'TASLA/HR/OFFICIAL'}</span>
                {recipientName && (
                  <span className="text-slate-600 font-sans truncate max-w-[240px]">| {recipientName}</span>
                )}
                <span className="hidden sm:inline-block text-indigo-700 font-semibold bg-indigo-50 px-1.5 py-0.2 rounded border border-indigo-200/60 font-sans text-[9px]">
                  Continuation Sheet
                </span>
              </div>
              {isMultiPage && (
                <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[9.5px]">
                  Page {pageNumber} of {totalPages}
                </span>
              )}
            </div>
          ) : (
            /* Initial Page 1 Header Bar */
            (!hideRefDate && (refNumber || issueDate || isMultiPage)) && (
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-700 pb-2 border-b border-slate-300/70">
                {refNumber ? (
                  <span className="font-bold text-slate-950 tracking-tight">REF: {refNumber}</span>
                ) : <div />}
                <div className="flex items-center gap-3">
                  {issueDate && (
                    <span className="text-slate-700 font-semibold">Date: {issueDate}</span>
                  )}
                  {isMultiPage && (
                    <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[9.5px]">
                      Page {pageNumber || 1} of {totalPages}
                    </span>
                  )}
                </div>
              </div>
            )
          )}
        </div>

        {/* Page Content: Sized to safely fill the writable content area without overflowing footer */}
        <div className="flex-1 flex flex-col justify-between space-y-3">
          {children}
        </div>

        {/* Optional Page Bottom Note (e.g. Continued on Next Page) */}
        {footerNote && (
          <div className="shrink-0 pt-2 text-right text-[9.5px] font-medium text-slate-500 italic print:text-slate-600">
            {footerNote}
          </div>
        )}

      </div>
    </div>
  );
};

/**
 * CorporateLetterhead: Backward-compatible wrapper that renders a single CorporatePage.
 */
export const CorporateLetterhead: React.FC<CorporateLetterheadProps> = ({
  refNumber,
  issueDate,
  children,
  className = '',
  hideRefDate = false
}) => {
  return (
    <CorporatePage
      refNumber={refNumber}
      issueDate={issueDate}
      hideRefDate={hideRefDate}
      className={className}
    >
      {children}
    </CorporatePage>
  );
};
