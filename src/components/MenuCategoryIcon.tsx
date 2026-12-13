import type { MenuCategory } from "@/lib/site-config";

type Props = {
  icon: MenuCategory["icon"];
  className?: string;
};

export default function MenuCategoryIcon({
  icon,
  className = "h-7 w-7",
}: Props) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (icon) {
    case "chicken":
      return (
        <svg {...common}>
          <path d="M7.5 15.5c.2-3.2 2.4-5.8 5.3-6.6 1.6-.4 3.2.1 4.3 1.2 1.8 1.8 1.9 4.6.8 6.5-1 1.8-3 2.9-5.1 2.9-3.1 0-5.4-1.6-5.3-4Z" />
          <path d="M12.2 8.4c.6-1.9 2.1-3.3 4-3.9" />
          <path d="M9.2 17.8c-1.4 1.1-2.3 2.5-2.4 4" />
          <circle cx="15.2" cy="11.2" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case "portions":
      return (
        <svg {...common}>
          <path d="M4.5 9.5h15v9.2a2.3 2.3 0 0 1-2.3 2.3H6.8a2.3 2.3 0 0 1-2.3-2.3V9.5Z" />
          <path d="M8.2 9.5V7.4a3.8 3.8 0 0 1 7.6 0v2.1" />
          <path d="M9.2 14.2h5.6" />
          <path d="M9.2 16.8h3.8" />
        </svg>
      );
    case "skewers":
      return (
        <svg {...common}>
          <path d="M5 19.5 19.5 5" />
          <path d="M7.8 16.2c1-.3 1.8-1 2.1-2" />
          <path d="M10.8 13.2c1-.3 1.8-1 2.1-2" />
          <path d="M13.8 10.2c1-.3 1.8-1 2.1-2" />
          <path d="M4.2 20.2 5.4 19" />
        </svg>
      );
    case "appetizers":
      return (
        <svg {...common}>
          <path d="M12 20.5c4.2 0 7.2-2.4 7.2-5.8V8.8H4.8v5.9c0 3.4 3 5.8 7.2 5.8Z" />
          <path d="M8.2 8.8c0-2.2 1.7-4 3.8-4s3.8 1.8 3.8 4" />
          <path d="M9 13h6" />
        </svg>
      );
    case "salads":
      return (
        <svg {...common}>
          <path d="M12 20c4.8 0 7.8-2.8 7.8-6.5-2.8 0-5.2 1-7.8 2.8-2.6-1.8-5-2.8-7.8-2.8C4.2 17.2 7.2 20 12 20Z" />
          <path d="M12 16.3c1.1-2.8 3.4-5 6.6-6" />
          <path d="M12 16.3c-1.1-2.8-3.4-5-6.6-6" />
          <path d="M12 16.3V9.2" />
        </svg>
      );
    case "drinks":
      return (
        <svg {...common}>
          <path d="M8.2 3.5h7.6l-1 10.4a3.7 3.7 0 0 1-3.8 3.3 3.7 3.7 0 0 1-3.8-3.3l1-10.4Z" />
          <path d="M9.4 8.2h5.2" />
          <path d="M10.2 20.5h3.6" />
          <path d="M12 17.2v3.3" />
        </svg>
      );
    case "beer":
      return (
        <svg {...common}>
          <path d="M7.2 6.2h7.6v10.4a2.8 2.8 0 0 1-2.8 2.8H10a2.8 2.8 0 0 1-2.8-2.8V6.2Z" />
          <path d="M14.8 9h2.3A2.4 2.4 0 0 1 19.5 11.4v2.8a2.4 2.4 0 0 1-2.4 2.4h-2.3" />
          <path d="M8.2 3.8c1 .7 1.9.7 2.8 0s1.9-.7 2.8 0" />
        </svg>
      );
    default:
      return null;
  }
}
