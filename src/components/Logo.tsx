import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'admin';
  variant?: 'light' | 'dark';
  showText?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  variant = 'dark',
  showText = true,
  className = '',
}) => {
  // Dimensions for scales icon
  const iconDimensions = {
    sm: { width: 36, height: 36 },
    md: { width: 52, height: 52 },
    lg: { width: 72, height: 72 },
    xl: { width: 96, height: 96 },
    admin: { width: 44, height: 44 },
  }[size];

  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B1F3A]';
  const subtextColor = variant === 'light' ? 'text-amber-300' : 'text-[#0B1F3A]';
  const taglineColor = variant === 'light' ? 'text-gray-300' : 'text-gray-600';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Precision Vector Emblem matching official Huluagerie logo */}
      <svg
        width={iconDimensions.width}
        height={iconDimensions.height}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:scale-105"
        aria-label="Huluagerie Scales of Justice Emblem"
      >
        {/* Top Sun & Crescent Arc (Yellow) */}
        <circle cx="100" cy="22" r="9" fill="#F59E0B" />
        <path
          d="M 78 30 C 90 40 110 40 122 30 C 118 48 82 48 78 30 Z"
          fill="#F59E0B"
        />

        {/* Pillar & Balance Arms (Navy/Black) */}
        <path
          d="M 62 42 C 85 45 115 45 138 42 C 138 46 130 52 108 52 L 108 80 L 118 80 L 118 116 L 100 116 L 82 116 L 82 80 L 92 80 L 92 52 C 70 52 62 46 62 42 Z"
          fill="#0B1F3A"
        />

        {/* Central Diamond Motif (Ethiopian Tricolor: Green / Yellow / Red) */}
        {/* Left Green Section */}
        <path
          d="M 92 80 L 100 68 L 100 116 L 82 116 L 92 80 Z"
          fill="#10B981"
        />
        {/* Right Red Section */}
        <path
          d="M 108 80 L 100 68 L 100 116 L 118 116 L 108 80 Z"
          fill="#EF4444"
        />
        {/* Center Yellow Diamond */}
        <polygon
          points="100,74 108,92 100,110 92,92"
          fill="#F59E0B"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <polygon
          points="100,82 104,92 100,102 96,92"
          fill="#FFFFFF"
        />

        {/* Left Scale Strings & Pan (Green Pan) */}
        <line x1="68" y1="52" x2="55" y2="80" stroke="#0B1F3A" strokeWidth="2.5" />
        <line x1="68" y1="52" x2="81" y2="80" stroke="#0B1F3A" strokeWidth="2.5" />
        <line x1="55" y1="80" x2="81" y2="80" stroke="#10B981" strokeWidth="2" />
        <path
          d="M 50 80 C 50 92 86 92 86 80 Z"
          fill="#10B981"
        />

        {/* Right Scale Strings & Pan (Red Pan) */}
        <line x1="132" y1="52" x2="119" y2="80" stroke="#0B1F3A" strokeWidth="2.5" />
        <line x1="132" y1="52" x2="145" y2="80" stroke="#0B1F3A" strokeWidth="2.5" />
        <line x1="119" y1="80" x2="145" y2="80" stroke="#EF4444" strokeWidth="2" />
        <path
          d="M 114 80 C 114 92 150 92 150 80 Z"
          fill="#EF4444"
        />

        {/* Tiered Base Steps (Navy/Black) */}
        <rect x="80" y="116" width="40" height="4" fill="#0B1F3A" />
        <rect x="76" y="120" width="48" height="4" fill="#0B1F3A" stroke="#FFFFFF" strokeWidth="0.5" />
        <rect x="72" y="124" width="56" height="5" fill="#0B1F3A" />
      </svg>

      {/* Typography Block */}
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif tracking-wider font-extrabold ${textColor} ${
              size === 'sm'
                ? 'text-base'
                : size === 'md'
                ? 'text-xl'
                : size === 'lg'
                ? 'text-2xl'
                : size === 'xl'
                ? 'text-3xl'
                : 'text-lg'
            }`}
          >
            HULUAGERIE
          </span>

          <div className="flex items-center gap-1.5 my-0.5">
            <span className="w-3 h-0.5 bg-[#10B981] rounded-full shrink-0" />
            <span
              className={`font-sans font-bold uppercase tracking-widest ${subtextColor} ${
                size === 'sm' ? 'text-[9px]' : size === 'md' ? 'text-[11px]' : 'text-[13px]'
              }`}
            >
              Law & Translation Center
            </span>
            <span className="w-3 h-0.5 bg-[#EF4444] rounded-full shrink-0" />
          </div>

          <span
            className={`font-sans tracking-tight text-gray-500 font-medium ${taglineColor} ${
              size === 'sm' ? 'text-[8px] hidden sm:block' : 'text-[9px]'
            }`}
          >
            TRUSTED LEGAL SOLUTIONS. PROFESSIONAL TRANSLATION.
          </span>
        </div>
      )}
    </div>
  );
};
