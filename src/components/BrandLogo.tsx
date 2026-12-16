import { useId } from "react";

interface BrandLogoProps {
  variant?: "full" | "icon";
  className?: string;
  decorative?: boolean;
}

export function BrandLogo({
  variant = "full",
  className = "",
  decorative = false,
}: BrandLogoProps) {
  const gradId = useId().replace(/:/g, "");

  const accessibilityProps = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": "E. Shanmugam Logo" };

  if (variant === "icon") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 2 44 44"
        width="36"
        height="36"
        fill="none"
        className={className}
        {...accessibilityProps}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <rect x="2" y="4" width="40" height="40" rx="10" fill={`url(#${gradId})`} />
        <path
          d="M12 16H21M12 24H19M12 32H21M12 16V32"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31 18.5C31 17 29.6 16 27.5 16C25.4 16 24 17 24 18.5C24 22.2 31 21.8 31 25.5C31 27 29.6 28 27.5 28C25.4 28 24 27 24 25.5"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="31" cy="32" r="2.2" fill="#10B981" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 48"
      width="180"
      height="48"
      fill="none"
      className={className}
      {...accessibilityProps}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>

      {/* Rounded Square Icon Container */}
      <rect x="2" y="4" width="40" height="40" rx="10" fill={`url(#${gradId})`} />

      {/* Geometric 'E' + 'S' Monogram */}
      <path
        d="M12 16H21M12 24H19M12 32H21M12 16V32"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 18.5C31 17 29.6 16 27.5 16C25.4 16 24 17 24 18.5C24 22.2 31 21.8 31 25.5C31 27 29.6 28 27.5 28C25.4 28 24 27 24 25.5"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Live Status Dot */}
      <circle cx="31" cy="32" r="2.2" fill="#10B981" />

      {/* Brand Wordmark */}
      <text
        x="52"
        y="25"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontSize="16"
        fontWeight="700"
        fill="currentColor"
        letterSpacing="-0.02em"
      >
        Shanmugam
      </text>
      <text
        x="52"
        y="39"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="10.5"
        fontWeight="600"
        fill="var(--accent-primary)"
        letterSpacing="0.06em"
      >
        .NET • REACT • AI
      </text>
    </svg>
  );
}
