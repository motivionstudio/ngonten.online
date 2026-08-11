import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', showTagline = false }) => {
  const textSizes = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl sm:text-3xl'
  };

  return (
    <div className="flex flex-col group">
      <div className={`font-black tracking-tight text-white flex items-center gap-1.5 font-display leading-none ${textSizes[size]}`}>
        <span>NGONTEN</span>
        <span className="text-red-600 font-black">ONLINE</span>
      </div>
      {showTagline && (
        <span className="text-[9px] sm:text-[10px] font-extrabold tracking-widest text-red-500 uppercase mt-1">
          SEMUA BISA NGONTEN
        </span>
      )}
    </div>
  );
};

