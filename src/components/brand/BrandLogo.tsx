import React from 'react';
import { useTheme } from '../../context/ThemeContext';

interface BrandLogoProps {
  variant?: 'auto' | 'white' | 'dark' | 'gold';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  layout?: 'horizontal' | 'vertical' | 'full' | 'icon';
  className?: string;
  showSublabel?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'auto',
  size = 'md',
  layout = 'horizontal',
  className = '',
  showSublabel = true,
}) => {
  const { isDark } = useTheme();

  const effectiveVariant = variant === 'auto' ? (isDark ? 'white' : 'dark') : variant;

  const emblemSrc = {
    white: '/images/brand/shoekicks-emblem-white.svg',
    dark: '/images/brand/shoekicks-emblem-dark.svg',
    gold: '/images/brand/shoekicks-emblem-gold.svg',
  }[effectiveVariant];

  const fullLogoSrc = {
    white: '/images/brand/shoekicks-logo-white.svg',
    dark: '/images/brand/shoekicks-logo-dark.svg',
    gold: '/images/brand/shoekicks-logo-gold.svg',
  }[effectiveVariant];

  const emblemHeight = {
    xs: 'h-6 sm:h-7',
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-11',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24',
  }[size];

  const fullHeight = {
    xs: 'h-10 sm:h-12',
    sm: 'h-14 sm:h-16',
    md: 'h-20 sm:h-24',
    lg: 'h-28 sm:h-32',
    xl: 'h-36 sm:h-44',
  }[size];

  // 1. Icon only (Winged sneaker emblem)
  if (layout === 'icon') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <img
          src={emblemSrc}
          alt="ShoeKicks Emblem"
          width={104}
          height={98}
          fetchPriority="high"
          className={`${emblemHeight} w-auto object-contain select-none`}
          loading="eager"
          decoding="async"
        />
      </div>
    );
  }

  // 2. Full Lockup (Winged sneaker above SHOEKICKS wordmark)
  if (layout === 'full' || layout === 'vertical') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <img
          src={fullLogoSrc}
          alt="ShoeKicks — Camp, Pune"
          width={423}
          height={144}
          fetchPriority="high"
          className={`${fullHeight} w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
          loading="eager"
          decoding="async"
        />
        {showSublabel && (
          <span className={`text-[9px] font-mono tracking-[0.3em] uppercase block mt-1 transition-colors ${
            effectiveVariant === 'white'
              ? 'text-[#d4af37]'
              : isDark ? 'text-[#d4af37]' : 'text-red-600 font-semibold'
          }`}>
            Camp, Pune
          </span>
        )}
      </div>
    );
  }

  // 3. Horizontal Lockup (Winged sneaker emblem + clean tracked SHOEKICKS wordmark)
  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <img
        src={emblemSrc}
        alt="ShoeKicks Emblem"
        width={104}
        height={98}
        fetchPriority="high"
        className={`${emblemHeight} w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
        loading="eager"
        decoding="async"
      />
      <div className="text-left flex flex-col justify-center">
        <span className={`font-sans font-semibold tracking-[0.28em] uppercase transition-all block leading-tight ${
          size === 'xs' ? 'text-xs' :
          size === 'sm' ? 'text-sm sm:text-base' :
          size === 'md' ? 'text-base sm:text-lg' :
          size === 'lg' ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
        } ${
          effectiveVariant === 'white'
            ? 'text-white'
            : effectiveVariant === 'gold'
            ? 'text-gold-gradient'
            : isDark
            ? 'text-white group-hover:text-gold-gradient'
            : 'text-zinc-950 group-hover:text-red-600'
        }`}>
          SHOEKICKS
        </span>
        {showSublabel && (
          <span className={`text-[8px] sm:text-[9px] font-mono tracking-[0.3em] uppercase block transition-colors ${
            effectiveVariant === 'white' || isDark ? 'text-[#d4af37]' : 'text-red-600 font-bold'
          }`}>
            Camp, Pune
          </span>
        )}
      </div>
    </div>
  );
};
