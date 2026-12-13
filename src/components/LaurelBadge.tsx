export default function LaurelBadge({
  year = 1975,
  className = "",
}: {
  year?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-40 w-40 items-center justify-center md:h-52 md:w-52 ${className}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 240 240"
        className="absolute inset-0 h-full w-full drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <linearGradient id="laurelGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0B3" />
            <stop offset="35%" stopColor="#FFC400" />
            <stop offset="70%" stopColor="#E5A900" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
          <radialGradient id="laurelGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFC400" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFC400" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="120" cy="120" r="110" fill="url(#laurelGlow)" />
        <circle
          cx="120"
          cy="120"
          r="72"
          fill="none"
          stroke="url(#laurelGold)"
          strokeWidth="1.5"
          opacity="0.65"
        />
        <circle
          cx="120"
          cy="120"
          r="66"
          fill="none"
          stroke="url(#laurelGold)"
          strokeWidth="0.75"
          opacity="0.4"
          strokeDasharray="2 4"
        />

        {/* Left branch */}
        <g fill="url(#laurelGold)" stroke="url(#laurelGold)" strokeWidth="1.2">
          <path
            d="M108 178 C70 160 48 128 52 86"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {[
            [78, 168, -48],
            [68, 152, -40],
            [60, 136, -32],
            [55, 120, -24],
            [54, 104, -16],
            [56, 90, -8],
            [62, 78, 4],
          ].map(([cx, cy, rot], i) => (
            <ellipse
              key={`l-${i}`}
              cx={cx}
              cy={cy}
              rx="11"
              ry="5"
              transform={`rotate(${rot} ${cx} ${cy})`}
            />
          ))}
        </g>

        {/* Right branch */}
        <g fill="url(#laurelGold)" stroke="url(#laurelGold)" strokeWidth="1.2">
          <path
            d="M132 178 C170 160 192 128 188 86"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {[
            [162, 168, 48],
            [172, 152, 40],
            [180, 136, 32],
            [185, 120, 24],
            [186, 104, 16],
            [184, 90, 8],
            [178, 78, -4],
          ].map(([cx, cy, rot], i) => (
            <ellipse
              key={`r-${i}`}
              cx={cx}
              cy={cy}
              rx="11"
              ry="5"
              transform={`rotate(${rot} ${cx} ${cy})`}
            />
          ))}
        </g>

        {/* Ribbon bow at bottom */}
        <path
          d="M104 182 C112 174 128 174 136 182 C128 188 112 188 104 182Z"
          fill="url(#laurelGold)"
        />
        <path
          d="M100 184 L88 196 M140 184 L152 196"
          fill="none"
          stroke="url(#laurelGold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 px-4 text-center">
        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-bright-yellow">
          Από το
        </p>
        <p className="mt-1 font-display text-4xl leading-none text-bright-yellow md:text-5xl">
          {year}
        </p>
      </div>
    </div>
  );
}
