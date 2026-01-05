
import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', theme = 'light' }) => {
  const sizes = {
    sm: 'h-6',
    md: 'h-10',
    lg: 'h-16'
  };

  const textColor = theme === 'dark' ? 'text-white' : 'text-[#0a192f]';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`${sizes[size]} aspect-square relative flex items-center`}>
        <svg viewBox="0 0 100 100" className="w-full h-full fill-[#ff5f00]">
          {/* O ícone D estilizado com traços de agilidade */}
          <path d="M40 20 C 65 20, 85 35, 85 50 C 85 65, 65 80, 40 80 L 30 80 L 30 20 Z" />
          <rect x="0" y="35" width="25" height="6" rx="3" className="animate-dash" style={{animationDelay: '0s'}} />
          <rect x="-10" y="47" width="35" height="6" rx="3" className="animate-dash" style={{animationDelay: '0.2s'}} />
          <rect x="0" y="59" width="25" height="6" rx="3" className="animate-dash" style={{animationDelay: '0.4s'}} />
          {/* Furo do D */}
          <path d="M42 35 C 55 35, 68 42, 68 50 C 68 58, 55 65, 42 65 L 42 35 Z" fill={theme === 'dark' ? '#0a192f' : '#f8fafc'} />
        </svg>
      </div>
      <span className={`${textColor} font-logo ${size === 'sm' ? 'text-xl' : size === 'md' ? 'text-3xl' : 'text-5xl'} tracking-tighter leading-none italic`}>
        Dish<span className="opacity-100">Dash</span>
      </span>
    </div>
  );
};

export default Logo;
