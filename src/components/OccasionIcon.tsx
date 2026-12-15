type OccasionIconName = "family" | "friends" | "office" | "neighborhood";

type Props = {
  name: OccasionIconName;
  className?: string;
};

export default function OccasionIcon({
  name,
  className = "h-10 w-10",
}: Props) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "family":
      return (
        <svg {...common}>
          {/* Table */}
          <path d="M10 30h28" />
          <path d="M14 30v8" />
          <path d="M34 30v8" />
          {/* Plates */}
          <ellipse cx="18" cy="27" rx="4" ry="1.6" />
          <ellipse cx="30" cy="27" rx="4" ry="1.6" />
          {/* People around table */}
          <circle cx="18" cy="16" r="3.2" />
          <path d="M13 24c1.2-3 3-4.5 5-4.5s3.8 1.5 5 4.5" />
          <circle cx="30" cy="16" r="3.2" />
          <path d="M25 24c1.2-3 3-4.5 5-4.5s3.8 1.5 5 4.5" />
        </svg>
      );
    case "friends":
      return (
        <svg {...common}>
          <circle cx="16" cy="15" r="3.4" />
          <circle cx="24" cy="13" r="3.6" />
          <circle cx="32" cy="15" r="3.4" />
          <path d="M10 28c1.4-4.2 3.6-6.2 6-6.2s4.4 1.8 5.6 4.4" />
          <path d="M17.5 26.5c1.6-4.4 4-6.8 6.5-6.8s4.9 2.4 6.5 6.8" />
          <path d="M26.4 26.2c1.2-2.6 3.4-4.4 5.6-4.4s4.6 2 6 6.2" />
          <path d="M14 34h20" />
          <path d="M18 34v5" />
          <path d="M30 34v5" />
        </svg>
      );
    case "office":
      return (
        <svg {...common}>
          {/* Building */}
          <path d="M12 40V14h24v26" />
          <path d="M10 40h28" />
          {/* Windows */}
          <path d="M17 20h4v4h-4z" />
          <path d="M27 20h4v4h-4z" />
          <path d="M17 28h4v4h-4z" />
          <path d="M27 28h4v4h-4z" />
          {/* Door */}
          <path d="M22 40v-6h4v6" />
          {/* Phone hint */}
          <circle cx="36" cy="12" r="5.5" />
          <path d="M34.2 10.8c.6-.6 1.6-.6 2 0l.6.6c.4.4.4 1 0 1.4l-.8.8c.8 1.4 1.8 2.4 3.2 3.2l.8-.8c.4-.4 1-.4 1.4 0l.6.6c.6.4.6 1.4 0 2" />
        </svg>
      );
    case "neighborhood":
      return (
        <svg {...common}>
          {/* Acropolis-like / local landmark simplified */}
          <path d="M8 36h32" />
          <path d="M12 36V22l12-10 12 10v14" />
          <path d="M18 36v-8h4v8" />
          <path d="M26 36v-8h4v8" />
          <path d="M16 22h16" />
          <path d="M20 18h8" />
          {/* Sun / Sunday */}
          <circle cx="36" cy="12" r="3.2" />
          <path d="M36 6.5v1.4M36 16.1v1.4M30.5 12h1.4M40.1 12h1.4M31.8 7.8l1 1M39.2 15.2l1 1M39.2 7.8l-1 1M31.8 15.2l-1 1" />
        </svg>
      );
    default:
      return null;
  }
}
