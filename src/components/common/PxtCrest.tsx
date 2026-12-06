import React, { useId } from 'react';

interface PxtCrestProps {
  className?: string;
  decorative?: boolean;
  title?: string;
}

/**
 * Custom geometric metallic vector emblem for PXT SEC26 / PhantomXTrace.
 * Renders winged champagne-gold & platinum shield geometry matching corporate identity.
 */
export const PxtCrest: React.FC<PxtCrestProps> = ({
  className = 'w-10 h-10',
  decorative = true,
  title = 'PXT SEC26 Emblem',
}) => {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `pxt-gold-${uid}`;
  const platGradId = `pxt-plat-${uid}`;

  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative ? 'true' : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : title}
    >
      {!decorative && <title>{title}</title>}
      <defs>
        <linearGradient id={goldGradId} x1="0" y1="0" x2="120" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5D799" />
          <stop offset="50%" stopColor="#E8B95F" />
          <stop offset="100%" stopColor="#B8862D" />
        </linearGradient>
        <linearGradient id={platGradId} x1="60" y1="8" x2="60" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#D7DCE2" />
          <stop offset="100%" stopColor="#8E99A7" />
        </linearGradient>
      </defs>

      {/* Left Wing Blades */}
      <path d="M6 12 L42 26 L44 35 L16 25 Z" fill={`url(#${platGradId})`} />
      <path d="M14 29 L44 38 L46 46 L24 39 Z" fill={`url(#${goldGradId})`} opacity="0.92" />
      <path d="M24 43 L46 49 L48 56 L34 52 Z" fill={`url(#${platGradId})`} opacity="0.88" />

      {/* Right Wing Blades */}
      <path d="M114 12 L78 26 L76 35 L104 25 Z" fill={`url(#${platGradId})`} />
      <path d="M106 29 L76 38 L74 46 L96 39 Z" fill={`url(#${goldGradId})`} opacity="0.92" />
      <path d="M96 43 L74 49 L72 56 L86 52 Z" fill={`url(#${platGradId})`} opacity="0.88" />

      {/* Outer Metallic Shield Frame */}
      <path
        d="M60 8 L84 18 V44 C84 60 72 72 60 79 C48 72 36 60 36 44 V18 L60 8 Z"
        fill="#0A131E"
        stroke={`url(#${goldGradId})`}
        strokeWidth="3.2"
      />

      {/* Inner Champagne Gold Core & Geometric Crosshair */}
      <path
        d="M60 15 L77 22 V43 C77 55 68 64 60 70 C52 64 43 55 43 43 V22 L60 15 Z"
        fill={`url(#${goldGradId})`}
        fillOpacity="0.16"
        stroke={`url(#${platGradId})`}
        strokeWidth="1.2"
      />

      {/* Central V / Pillar Mark */}
      <path
        d="M50 28 L60 56 L70 28 H64 L60 41 L56 28 H50 Z"
        fill={`url(#${goldGradId})`}
      />
      <path d="M60 18 V32 M54 24 H66" stroke={`url(#${platGradId})`} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
};
