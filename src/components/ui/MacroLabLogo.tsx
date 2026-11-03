import React from 'react';

interface MacroLabLogoProps {
  variant?: 'header' | 'icon' | 'full' | 'hero';
  className?: string;
  iconSize?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

export const MacroLabLogo: React.FC<MacroLabLogoProps> = ({
  variant = 'header',
  className = '',
  iconSize = 'md',
  showTagline = false,
}) => {
  const iconSrc = '/assets/aistudio/MacroLab_Logo__Icon-removebg-preview_2d2ff4b4.png';
  const fullLogoSrc = '/assets/aistudio/MacroLab_Logo-removebg-preview_e267a8b4.png';

  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  if (variant === 'icon') {
    return (
      <img
        src={iconSrc}
        alt="MacroLab Logo Icon"
        className={`object-contain select-none shrink-0 ${sizeClasses[iconSize]} ${className}`}
        loading="eager"
      />
    );
  }

  if (variant === 'full') {
    return (
      <div className={`inline-flex flex-col items-start ${className}`}>
        {/* On dark backgrounds, full logo is rendered with clean contrast filter or badge */}
        <div className="p-2.5 rounded-xl bg-white/95 backdrop-blur-md shadow-sm border border-white/20 inline-flex items-center justify-center">
          <img
            src={fullLogoSrc}
            alt="MacroLab - Technology • Education • Innovation"
            className="h-9 sm:h-11 w-auto object-contain select-none"
            loading="eager"
          />
        </div>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        <img
          src={iconSrc}
          alt="MacroLab Logo"
          className="w-12 h-12 sm:w-14 sm:h-14 object-contain select-none drop-shadow-[0_4px_16px_rgba(121,102,239,0.35)] shrink-0"
          loading="eager"
        />
        <div className="flex flex-col text-left">
          <div className="font-heading font-bold text-2xl sm:text-3xl tracking-tight text-white flex items-baseline">
            <span>Macro</span>
            <span className="text-[#7966EF]">Lab</span>
          </div>
          {showTagline && (
            <span className="text-[10px] sm:text-xs font-mono tracking-widest uppercase text-[#34B8D4]">
              Technology · Education · Innovation
            </span>
          )}
        </div>
      </div>
    );
  }

  // Default 'header' variant: Perfect contrast for dark navbar
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={iconSrc}
        alt="MacroLab Icon"
        className={`object-contain select-none shrink-0 ${sizeClasses[iconSize]} drop-shadow-[0_2px_10px_rgba(121,102,239,0.3)]`}
        loading="eager"
      />
      <div className="font-heading font-bold text-xl sm:text-2xl tracking-tight text-white flex items-baseline">
        <span>Macro</span>
        <span className="text-[#7966EF]">Lab</span>
      </div>
    </div>
  );
};
