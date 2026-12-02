import React from 'react';

interface SummaryStripProps {
  children: React.ReactNode;
  cols?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export const SummaryStrip: React.FC<SummaryStripProps> = ({
  children,
  cols = 6,
  className = ''
}) => {
  let gridCols = 'grid-cols-2 md:grid-cols-3 xl:grid-cols-6';
  let dividers = 'divide-y md:divide-y-0 divide-slate-200 md:divide-x';

  if (cols === 4) {
    gridCols = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
    dividers = 'divide-y sm:divide-y-0 divide-slate-200 sm:divide-x';
  } else if (cols === 3) {
    gridCols = 'grid-cols-1 sm:grid-cols-3';
    dividers = 'divide-y sm:divide-y-0 divide-slate-200 sm:divide-x';
  } else if (cols === 5) {
    gridCols = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5';
    dividers = 'divide-y sm:divide-y-0 divide-slate-200 sm:divide-x';
  } else if (cols === 2) {
    gridCols = 'grid-cols-1 sm:grid-cols-2';
    dividers = 'divide-y sm:divide-y-0 divide-slate-200 sm:divide-x';
  }

  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-xs grid ${gridCols} ${dividers} overflow-hidden ${className}`}>
      {children}
    </div>
  );
};
