import React from 'react';

type MarbleVariant = 'nile' | 'gold' | 'emerald' | 'ruby';

interface GlassMarbleProps {
  variant?: MarbleVariant;
  size?: number;
  className?: string;
}

const MARBLE_PALETTES: Record<
  MarbleVariant,
  { core: string; swirl: string; edge: string; glow: string }
> = {
  nile: {
    core: '#38bdf8',
    swirl: '#0284c7',
    edge: '#082f49',
    glow: 'rgba(56, 189, 248, 0.35)',
  },
  gold: {
    core: '#fde047',
    swirl: '#f59e0b',
    edge: '#78350f',
    glow: 'rgba(245, 184, 46, 0.38)',
  },
  emerald: {
    core: '#4ade80',
    swirl: '#16a34a',
    edge: '#052e16',
    glow: 'rgba(34, 197, 94, 0.34)',
  },
  ruby: {
    core: '#f87171',
    swirl: '#dc2626',
    edge: '#450a0a',
    glow: 'rgba(239, 68, 68, 0.34)',
  },
};

export const GlassMarble: React.FC<GlassMarbleProps> = ({
  variant = 'nile',
  size = 48,
  className = '',
}) => {
  const palette = MARBLE_PALETTES[variant];
  const gradId = `marble-grad-${variant}-${size}`;
  const swirlId = `marble-swirl-${variant}-${size}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ filter: `drop-shadow(0 8px 16px ${palette.glow})` }}
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="28%" stopColor={palette.core} />
          <stop offset="72%" stopColor={palette.swirl} />
          <stop offset="100%" stopColor={palette.edge} />
        </radialGradient>
        <linearGradient id={swirlId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="50%" stopColor={palette.core} stopOpacity="0.4" />
          <stop offset="100%" stopColor={palette.edge} stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* جسم البلّية الزجاجية */}
      <circle cx="32" cy="32" r="29" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

      {/* التموجات الداخلية */}
      <path
        d="M14 28C22 18 39 22 49 34C42 46 25 46 14 28Z"
        fill={`url(#${swirlId})`}
      />
      <path
        d="M19 42C27 33 41 37 48 25"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* لمعة الزجاج العلوية */}
      <ellipse
        cx="22"
        cy="19"
        rx="7.5"
        ry="4.2"
        transform="rotate(-28 22 19)"
        fill="rgba(255,255,255,0.85)"
      />
      <circle cx="17" cy="27" r="2.2" fill="rgba(255,255,255,0.65)" />
    </svg>
  );
};

export const SudaneseGeometricDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full overflow-hidden py-2 select-none ${className}`} aria-hidden="true">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-l from-amber-400/35 via-amber-400/10 to-transparent" />
        <svg
          width="116"
          height="18"
          viewBox="0 0 116 18"
          fill="none"
          className="shrink-0 opacity-80"
        >
          {/* نقوش هندسية سودانية متوازنة */}
          <path d="M4 9L11 3L18 9L11 15L4 9Z" stroke="#16a34a" strokeWidth="1.4" />
          <path d="M26 9L34 2L42 9L34 16L26 9Z" fill="rgba(245, 184, 46, 0.16)" stroke="#f5b82e" strokeWidth="1.4" />
          <path d="M50 15L58 2L66 15H50Z" fill="rgba(245, 184, 46, 0.25)" stroke="#f5b82e" strokeWidth="1.4" />
          <path d="M74 9L82 2L90 9L82 16L74 9Z" fill="rgba(245, 184, 46, 0.16)" stroke="#f5b82e" strokeWidth="1.4" />
          <path d="M98 9L105 3L112 9L105 15L98 9Z" stroke="#dc2626" strokeWidth="1.4" />
        </svg>
        <div className="h-px flex-1 bg-gradient-to-r from-amber-400/35 via-amber-400/10 to-transparent" />
      </div>
    </div>
  );
};

export const MeroiticPyramidBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 1200 420"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="pyramid-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5b82e" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#050a14" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pyramid-emerald" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#050a14" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* أهرامات مروية هندسية في الأفق */}
      <polygon points="180,420 340,145 500,420" fill="url(#pyramid-emerald)" stroke="rgba(245,184,46,0.12)" strokeWidth="1" />
      <polygon points="430,420 620,95 810,420" fill="url(#pyramid-gold)" stroke="rgba(245,184,46,0.18)" strokeWidth="1.2" />
      <line x1="620" y1="95" x2="620" y2="420" stroke="rgba(245,184,46,0.12)" strokeWidth="1" />
      <polygon points="750,420 910,180 1070,420" fill="url(#pyramid-emerald)" stroke="rgba(245,184,46,0.12)" strokeWidth="1" />

      {/* دوائر رملية متحدة المركز ترمز لحلقة البِلّي */}
      <circle cx="620" cy="245" r="145" stroke="rgba(245,184,46,0.09)" strokeWidth="1" strokeDasharray="6 8" />
      <circle cx="620" cy="245" r="215" stroke="rgba(14,165,233,0.08)" strokeWidth="1" />
    </svg>
  );
};
