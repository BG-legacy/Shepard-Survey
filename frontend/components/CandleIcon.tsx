type Props = {
  size?: number;
  className?: string;
  animate?: boolean;
};

export function CandleIcon({ size = 40, className = "", animate = true }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="flameGradient" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FFE7A8" />
          <stop offset="55%" stopColor="#DCB969" />
          <stop offset="100%" stopColor="#8C6832" />
        </radialGradient>
        <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(220,185,105,0.55)" />
          <stop offset="100%" stopColor="rgba(220,185,105,0)" />
        </radialGradient>
      </defs>

      {/* Halo glow around the flame */}
      <circle cx="24" cy="14" r="14" fill="url(#glowGradient)" />

      {/* Flame */}
      <g className={animate ? "origin-bottom animate-flicker" : ""} style={{ transformOrigin: "24px 22px" }}>
        <path
          d="M24 4 C 28 10, 31 14, 31 18 C 31 23, 27.5 26, 24 26 C 20.5 26, 17 23, 17 18 C 17 14, 20 10, 24 4 Z"
          fill="url(#flameGradient)"
        />
        {/* inner flame */}
        <path
          d="M24 10 C 26 14, 27.5 16, 27.5 19 C 27.5 22, 25.8 24, 24 24 C 22.2 24, 20.5 22, 20.5 19 C 20.5 16, 22 14, 24 10 Z"
          fill="#FFF1C2"
          opacity="0.85"
        />
      </g>

      {/* Wick */}
      <rect x="23.25" y="25" width="1.5" height="4" fill="#3D2410" />

      {/* Candle body */}
      <rect x="16" y="29" width="16" height="28" rx="2" fill="#C4A050" />
      <rect x="16" y="29" width="16" height="3" rx="1.5" fill="#DCB969" />
      <rect x="16" y="29" width="3" height="28" rx="1.5" fill="#DCB969" opacity="0.55" />

      {/* Base plate */}
      <ellipse cx="24" cy="58" rx="14" ry="3" fill="#8C6832" />
      <ellipse cx="24" cy="57" rx="14" ry="2" fill="#C4A050" />
    </svg>
  );
}
