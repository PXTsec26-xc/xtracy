import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PxtCrest } from '@/components/common/PxtCrest';

interface XtracyLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'hq' | 'full' | 'symbol' | 'auto';
  showSubtitle?: boolean;
  className?: string;
  priority?: boolean;
}

export const XtracyLogo: React.FC<XtracyLogoProps> = ({
  size = 'md',
  variant = 'hq',
  showSubtitle = true,
  className = '',
  priority = false,
}) => {
  const fullDimensions = {
    xs: { width: 108, height: 36 },
    sm: { width: 126, height: 42 },
    md: { width: 156, height: 52 },
    lg: { width: 216, height: 72 },
    xl: { width: 288, height: 96 },
  };

  const symbolDimensions = {
    xs: { width: 28, height: 28 },
    sm: { width: 34, height: 34 },
    md: { width: 44, height: 44 },
    lg: { width: 60, height: 60 },
    xl: { width: 80, height: 80 },
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group transition-transform duration-300 hover:scale-[1.01] focus-visible:outline-none rounded-lg ${className}`}
      aria-label="PXT SEC26 — PHANTOMXTRACE / XTRACY 2.0 Home"
    >
      {variant === 'hq' && (
        <div className="flex items-center gap-2.5">
          <PxtCrest
            className={
              size === 'xs'
                ? 'w-7 h-5 shrink-0'
                : size === 'sm'
                ? 'w-10 h-7 shrink-0'
                : 'w-12 h-8 shrink-0'
            }
            decorative={true}
          />
          <div className="flex flex-col leading-none">
            <span className="font-display italic font-extrabold tracking-wide text-sm sm:text-base bg-gradient-to-r from-[#F4F5F7] via-[#F3D184] to-[#E8B95F] bg-clip-text text-transparent">
              PXT SEC26
            </span>
            {showSubtitle && (
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.26em] text-[#C5CBD2] uppercase mt-0.5">
                PHANTOMXTRACE
              </span>
            )}
          </div>
        </div>
      )}

      {variant === 'symbol' && (
        <div className="relative shrink-0 overflow-hidden rounded-xl border border-[#E8B95F]/30">
          <Image
            src="/brand/xtracy-symbol.png"
            alt="XTRACY Shield Symbol"
            width={symbolDimensions[size].width}
            height={symbolDimensions[size].height}
            className="object-contain"
            priority={priority}
          />
        </div>
      )}

      {variant === 'full' && (
        <div className="relative shrink-0">
          <Image
            src="/brand/xtracy-logo.png"
            alt="XTRACY Cybersecurity Intelligence Platform"
            width={fullDimensions[size].width}
            height={fullDimensions[size].height}
            className="object-contain drop-shadow-[0_0_15px_rgba(232,185,95,0.22)]"
            priority={priority}
          />
        </div>
      )}

      {variant === 'auto' && (
        <>
          <div className="block sm:hidden relative shrink-0">
            <Image
              src="/brand/xtracy-symbol.png"
              alt="XTRACY Symbol"
              width={symbolDimensions[size].width}
              height={symbolDimensions[size].height}
              className="object-contain"
              priority={priority}
            />
          </div>
          <div className="hidden sm:block relative shrink-0">
            <Image
              src="/brand/xtracy-logo.png"
              alt="XTRACY Cybersecurity Intelligence Platform"
              width={fullDimensions[size].width}
              height={fullDimensions[size].height}
              className="object-contain drop-shadow-[0_0_15px_rgba(232,185,95,0.22)]"
              priority={priority}
            />
          </div>
        </>
      )}
    </Link>
  );
};
