interface StrataLogoProps {
  showSublabel?: boolean;
  size?: "sm" | "md";
}

export default function StrataLogo({
  showSublabel = true,
  size = "md",
}: StrataLogoProps) {
  const boxSize = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  return (
    <span className="inline-flex items-center gap-3">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`${boxSize} shrink-0`}
      >
        <rect width="64" height="64" fill="#111315" />
        <path d="M13 21.5L39 14L51 18L25 25.5L13 21.5Z" fill="#FFFFFF" />
        <path
          d="M13 33.5L39 26L51 30L25 37.5L13 33.5Z"
          fill="#FFFFFF"
          fillOpacity="0.72"
        />
        <path
          d="M13 45.5L39 38L51 42L25 49.5L13 45.5Z"
          fill="#FFFFFF"
          fillOpacity="0.4"
        />
        <rect x="44" y="11" width="8.5" height="8.5" fill="#D93829" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="inline-flex items-baseline gap-1 font-display text-[17px] font-bold tracking-[0.16em] text-[#111315]">
          <span>STRATA</span>
          <span className="inline-block h-1.5 w-1.5 bg-[#D93829]" />
        </span>
        {showSublabel && (
          <span className="mt-1 hidden font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#565B62] sm:block">
            AERIAL GEOSPATIAL
          </span>
        )}
      </span>
    </span>
  );
}
