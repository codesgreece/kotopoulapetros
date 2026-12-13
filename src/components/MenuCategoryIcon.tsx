import type { MenuCategory } from "@/lib/site-config";

type Props = {
  icon: MenuCategory["icon"];
  className?: string;
};

export default function MenuCategoryIcon({ icon, className = "h-7 w-7" }: Props) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (icon) {
    case "chicken":
      return (
        <svg {...common}>
          <path d="M8 14c0-3 2-6 5-7 1.5-.5 3 0 4 1 2 2 2 5 1 7-1 2-3 3-5 3-3 0-5-1.5-5-4Z" />
          <path d="M12 8c.5-2 2-3.5 4-4" />
          <path d="M9 17c-1.5 1-2.5 2.5-2.5 4" />
        </svg>
      );
    case "portions":
      return (
        <svg {...common}>
          <path d="M4 9h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z" />
          <path d="M8 9V7a4 4 0 0 1 8 0v2" />
          <path d="M9 14h6" />
        </svg>
      );
    case "skewers":
      return (
        <svg {...common}>
          <path d="M5 19 19 5" />
          <path d="M8 16c.8-.2 1.5-.8 1.7-1.6" />
          <path d="M11 13c.8-.2 1.5-.8 1.7-1.6" />
          <path d="M14 10c.8-.2 1.5-.8 1.7-1.6" />
          <path d="M4 20l1-1" />
        </svg>
      );
    case "appetizers":
      return (
        <svg {...common}>
          <path d="M12 21c4 0 7-2.5 7-6V9H5v6c0 3.5 3 6 7 6Z" />
          <path d="M8 9c0-2 1.8-4 4-4s4 2 4 4" />
          <path d="M9 13h6" />
        </svg>
      );
    case "salads":
      return (
        <svg {...common}>
          <path d="M12 20c5 0 8-3 8-7-3 0-5.5 1-8 3-2.5-2-5-3-8-3 0 4 3 7 8 7Z" />
          <path d="M12 16c1-3 3.5-5.5 7-6.5" />
          <path d="M12 16c-1-3-3.5-5.5-7-6.5" />
          <path d="M12 16V9" />
        </svg>
      );
    case "drinks":
      return (
        <svg {...common}>
          <path d="M8 3h8l-1 11a4 4 0 0 1-4 3.5A4 4 0 0 1 7 14L8 3Z" />
          <path d="M9 8h6" />
          <path d="M10 21h4" />
          <path d="M12 17.5V21" />
        </svg>
      );
    case "beer":
      return (
        <svg {...common}>
          <path d="M7 6h8v11a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V6Z" />
          <path d="M15 9h2.5A2.5 2.5 0 0 1 20 11.5v3A2.5 2.5 0 0 1 17.5 17H15" />
          <path d="M8 3c1 .8 2 .8 3 0s2-.8 3 0" />
        </svg>
      );
    default:
      return null;
  }
}
