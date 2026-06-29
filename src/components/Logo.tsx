import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light';
}

const Logo: React.FC<LogoProps> = ({ className = '', variant = 'default' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-950';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Minimal Premium Icon - Just Bankly */}
      <div className="relative flex items-center justify-center">
        <svg 
          width="36" 
          height="36" 
          viewBox="0 0 36 36" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M18 4 L30 10 V21 C30 28 18 33 18 33 C18 33 6 28 6 21 V10 L18 4Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinejoin="round"
            fill="none"
          />
          <path 
            d="M12 17 L16 22 L25 13" 
            stroke="currentColor" 
            strokeWidth="2.25" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </svg>
      </div>

      {/* Only Bankly - Clean */}
      <span className={`font-semibold text-[27px] tracking-[-1.8px] ${textColor}`}>
        Bankly
      </span>
    </div>
  );
};

export default Logo;
