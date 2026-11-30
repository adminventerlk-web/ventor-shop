'use client';

import React from 'react';
import Link from 'next/link';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export default function BrandLogo({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
}: BrandLogoProps) {
  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
  };

  const textColor = variant === 'light' ? 'text-white' : 'text-[#021838]';
  const subColor = variant === 'light' ? 'text-sky-300' : 'text-gray-500';

  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group select-none py-0.5">
      <img
        src="/images/logo.webp"
        alt="VENTERPRISE Logo"
        width={56}
        height={56}
        fetchPriority="high"
        decoding="async"
        className={`${sizeClasses[size]} rounded-full object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm shrink-0`}
      />
      <div className="flex flex-col leading-none">
        <span className={`font-black text-base tracking-wide uppercase ${textColor}`}>
          VENTER<span className="text-[#00B4FF]">PRISE</span>
        </span>
        {showSubtitle && (
          <span className={`text-[9px] font-bold tracking-[0.18em] uppercase mt-0.5 ${subColor}`}>
            VIRTUAL ENTERPRISES
          </span>
        )}
      </div>
    </Link>
  );
}
