import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface DashboardMetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  iconColor?: string;
  valueColor?: string;
  onClick?: () => void;
  className?: string;
}

export const DashboardMetricCard: React.FC<DashboardMetricCardProps> = ({
  label,
  value,
  icon: Icon,
  iconColor = '#1683FF',
  valueColor = 'text-slate-900',
  onClick,
  className = ''
}) => {
  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`bg-white rounded-xl border border-[#E5E7EB] px-2 py-3 sm:px-3 sm:py-4 text-center flex flex-col items-center justify-between min-h-[112px] sm:min-h-[120px] transition-all duration-200 shadow-xs hover:shadow-sm ${
        onClick ? 'cursor-pointer hover:border-slate-300 active:scale-[0.98]' : ''
      } ${className}`}
    >
      {/* Icon: Centered horizontally at top, pleasant outline color, size 22-26px, NO dark background */}
      <div className="mb-1.5 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" style={{ color: iconColor }} strokeWidth={1.8} />
      </div>

      {/* Label: Centered, medium, fully readable without truncation */}
      <div className="text-[11px] sm:text-xs font-medium text-slate-500 mb-1 text-center leading-tight px-0.5 flex-1 flex items-center justify-center">
        <span>{label}</span>
      </div>

      {/* Value: Centered, bold, 18-24px, completely visible */}
      <div className={`text-lg sm:text-xl lg:text-2xl font-bold tracking-tight ${valueColor} whitespace-nowrap shrink-0`}>
        {value}
      </div>
    </div>
  );
};
