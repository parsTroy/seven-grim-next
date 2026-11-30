import React from 'react';
import Image from 'next/image';

interface LogoProps {
  variant?: 'full' | 'compact' | 'mark';
  height?: number;
  className?: string;
}

const Logo = ({ variant = 'full', height = 44, className = '' }: LogoProps) => {
  const compact = variant === 'compact' || variant === 'mark';

  return (
    <Image
      src={compact ? '/7grim-compact.png' : '/7grim-wordmark.png'}
      width={compact ? height : Math.round(height * 1672 / 941)}
      height={height}
      className={className}
      alt={compact ? '7Grim reaper 7G mark' : '7Grim'}
      draggable={false}
      unoptimized
    />
  );
};

export default Logo;
