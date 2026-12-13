export default function LaurelBadge({
  year = 1975,
  className = "",
}: {
  year?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-36 w-36 items-center justify-center md:h-44 md:w-44 ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="laurelGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE08A" />
            <stop offset="50%" stopColor="#FFC400" />
            <stop offset="100%" stopColor="#C99600" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="78"
          fill="none"
          stroke="url(#laurelGold)"
          strokeWidth="2"
          opacity="0.55"
        />
        {/* Left laurel */}
        <g fill="none" stroke="url(#laurelGold)" strokeWidth="2.2" strokeLinecap="round">
          <path d="M88 155 C55 140 42 110 48 78" />
          <path d="M72 145 C58 136 52 120 54 104" />
          <path d="M66 132 C54 124 50 112 52 98" />
          <path d="M62 118 C52 112 50 100 54 88" />
          <path d="M60 104 C52 98 52 88 58 78" />
          <path d="M62 90 C56 86 56 78 62 70" />
        </g>
        {/* Right laurel */}
        <g fill="none" stroke="url(#laurelGold)" strokeWidth="2.2" strokeLinecap="round">
          <path d="M112 155 C145 140 158 110 152 78" />
          <path d="M128 145 C142 136 148 120 146 104" />
          <path d="M134 132 C146 124 150 112 148 98" />
          <path d="M138 118 C148 112 150 100 146 88" />
          <path d="M140 104 C148 98 148 88 142 78" />
          <path d="M138 90 C144 86 144 78 138 70" />
        </g>
        <g fill="url(#laurelGold)">
          <ellipse cx="58" cy="82" rx="7" ry="3.5" transform="rotate(-35 58 82)" />
          <ellipse cx="54" cy="98" rx="7" ry="3.5" transform="rotate(-25 54 98)" />
          <ellipse cx="54" cy="114" rx="7" ry="3.5" transform="rotate(-15 54 114)" />
          <ellipse cx="60" cy="130" rx="7" ry="3.5" transform="rotate(-8 60 130)" />
          <ellipse cx="142" cy="82" rx="7" ry="3.5" transform="rotate(35 142 82)" />
          <ellipse cx="146" cy="98" rx="7" ry="3.5" transform="rotate(25 146 98)" />
          <ellipse cx="146" cy="114" rx="7" ry="3.5" transform="rotate(15 146 114)" />
          <ellipse cx="140" cy="130" rx="7" ry="3.5" transform="rotate(8 140 130)" />
        </g>
      </svg>
      <div className="relative z-10 px-3 text-center">
        <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-bright-yellow">
          Από το
        </p>
        <p className="mt-1 font-display text-3xl text-bright-yellow md:text-4xl">
          {year}
        </p>
      </div>
    </div>
  );
}
