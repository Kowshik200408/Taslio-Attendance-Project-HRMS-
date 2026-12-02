import React from 'react';
import { LucideIcon, ArrowRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  colorTheme?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'purple' | 'cyan';
  badge?: string;
  variant?: 'card' | 'strip';
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  badge,
  variant = 'strip',
  onClick
}) => {
  // Render metric value cleanly - preventing multi-line wrap for ratio values like "53 / 62"
  const renderValue = () => {
    if (typeof value === 'string' && value.includes('/')) {
      const parts = value.split('/').map(s => s.trim());
      if (parts.length === 2) {
        return (
          <span className="inline-flex items-baseline whitespace-nowrap">
            <span className="text-2xl font-black tracking-tight text-[#071A3D]">{parts[0]}</span>
            <span className="text-sm font-semibold text-[#071A3D] ml-1">/ {parts[1]}</span>
          </span>
        );
      }
    }
    return (
      <span className="text-2xl font-black tracking-tight text-[#071A3D] whitespace-nowrap">
        {value}
      </span>
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  const isStrip = variant === 'strip';

  return (
    <div 
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`relative overflow-hidden bg-white p-4 transition-all duration-200 group flex flex-col justify-between min-h-[120px] ${
        isStrip
          ? 'hover:bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#155EEF]'
          : 'rounded-xl border border-slate-200 shadow-xs hover:border-slate-300'
      } ${onClick ? 'cursor-pointer' : ''}`}
    >
      {/* 1. Header: Title on Left, Icon on Right */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-xs font-semibold text-[#071A3D] truncate flex items-center gap-1">
          {title}
          {onClick && (
            <ArrowRight className="w-3 h-3 text-[#155EEF] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
          )}
        </span>

        <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 text-[#155EEF] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
          <Icon className="w-4 h-4" />
        </div>
      </div>

      {/* 2. Middle Metric Row: Full Width for Number and Badge */}
      <div className="flex items-center flex-wrap gap-2 mb-2">
        {renderValue()}
        {badge && (
          <span className="text-[10px] px-2 py-0.5 rounded-md font-semibold border border-slate-200 bg-slate-50 text-[#071A3D] whitespace-nowrap">
            {badge}
          </span>
        )}
      </div>

      {/* 3. Footer Row: Subtitle and Trend */}
      {(subtitle || trend) && (
        <div className="mt-auto pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
          {subtitle && (
            <span className="text-[11px] text-[#071A3D] font-medium truncate" title={subtitle}>
              {subtitle}
            </span>
          )}
          {trend && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ml-auto flex items-center gap-0.5 bg-slate-50 text-[#071A3D] border border-slate-200">
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
