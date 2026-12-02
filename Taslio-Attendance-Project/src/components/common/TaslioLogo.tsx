import React from 'react';
import { UserRole } from '../../types/hrms';

interface TaslioLogoProps {
  isCollapsed?: boolean;
  currentRole?: UserRole;
  className?: string;
  alt?: string;
  variant?: 'default' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  iconOnly?: boolean;
}

export const TaslioLogo: React.FC<TaslioLogoProps> = ({
  isCollapsed = false,
  className = '',
  alt = 'Taslio Logo',
  variant = 'default',
  size,
  iconOnly = false
}) => {
  const iconSrc = variant === 'white' ? '/logo-icon-white.png' : '/logo-icon.png';
  const logoSrc = variant === 'white' ? '/logo-white.png' : '/logo.png';

  const sizeClasses = {
    sm: 'h-7 sm:h-8',
    md: 'h-8 sm:h-9',
    lg: 'h-12 sm:h-14',
    xl: 'h-14 sm:h-16 md:h-20'
  };

  const imageClass = size 
    ? sizeClasses[size] 
    : className.includes('h-') 
      ? 'h-full w-auto max-h-full' 
      : 'h-8 sm:h-9 w-auto';

  return (
    <div className={`flex items-center select-none ${isCollapsed ? 'justify-center w-full' : ''} ${className}`}>
      {isCollapsed || iconOnly ? (
        <img 
          src={iconSrc} 
          alt={alt} 
          className={`${imageClass} object-contain transition-all duration-200`}
        />
      ) : (
        <img 
          src={logoSrc} 
          alt={alt} 
          className={`${imageClass} object-contain transition-all duration-200`}
        />
      )}
    </div>
  );
};
