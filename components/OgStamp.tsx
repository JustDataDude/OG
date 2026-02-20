interface OgStampProps {
  /** Size of the stamp */
  size?: "sm" | "md" | "lg";
  /** Additional classes */
  className?: string;
}

/**
 * Simple "OG Approved" SVG stamp for decorating cards.
 */
const OgStamp = ({ size = "md", className = "" }: OgStampProps) => {
  const sizeClass = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-20 h-20",
  }[size];

  return (
    <svg
      className={`${sizeClass} ${className}`}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer circle */}
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 2"
        className="text-gold/40"
      />
      {/* Inner circle */}
      <circle
        cx="32"
        cy="32"
        r="22"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-gold/30"
      />
      {/* OG text */}
      <text
        x="32"
        y="28"
        textAnchor="middle"
        className="fill-gold font-serif font-bold"
        fontSize="14"
      >
        OG
      </text>
      {/* Approved text */}
      <text
        x="32"
        y="42"
        textAnchor="middle"
        className="fill-gold/70 font-sans"
        fontSize="7"
        fontWeight="500"
        letterSpacing="0.5"
      >
        APPROVED
      </text>
    </svg>
  );
};

export default OgStamp;
