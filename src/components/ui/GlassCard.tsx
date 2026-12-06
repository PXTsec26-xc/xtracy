import React from 'react';
import { clsx } from 'clsx';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'subtle' | 'interactive' | 'critical' | 'safe' | 'accent';
  className?: string;
  glow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'default',
  className = '',
  glow = false,
  ...props
}) => {
  const baseStyles =
    'relative rounded-2xl transition-all duration-300 backdrop-blur-xl overflow-hidden';

  const variants = {
    default:
      'bg-[rgba(20,29,40,0.68)] border border-[rgba(232,185,95,0.32)] text-[#F4F5F7] shadow-glass',
    subtle:
      'bg-[rgba(17,25,35,0.58)] border border-[rgba(232,185,95,0.18)] text-[#E2E6EC]',
    interactive:
      'bg-[rgba(20,29,40,0.74)] border border-[rgba(232,185,95,0.35)] hover:border-[rgba(232,185,95,0.7)] hover:shadow-glowBlue cursor-pointer text-[#F4F5F7]',
    critical:
      'bg-[rgba(239,68,68,0.09)] border border-[rgba(239,68,68,0.35)] text-red-100',
    safe:
      'bg-[rgba(16,185,129,0.09)] border border-[rgba(16,185,129,0.35)] text-emerald-100',
    accent:
      'bg-gradient-to-br from-[rgba(232,185,95,0.14)] to-[rgba(201,154,67,0.08)] border border-[rgba(232,185,95,0.45)] text-[#F4F5F7]',
  };

  return (
    <div
      className={clsx(
        baseStyles,
        variants[variant],
        glow && 'shadow-glowGold',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
