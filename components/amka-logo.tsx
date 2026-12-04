type AmkaLogoProps = {
  compact?: boolean;
  className?: string;
};

export function AmkaLogo({ compact = false, className = "" }: AmkaLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${
        compact ? "h-6 w-10" : "h-[22px] w-[60px]"
      } ${className}`}
    >
      <svg
        viewBox="0 0 60 22"
        className="h-full w-full overflow-visible"
        role="img"
        aria-label="Amka"
        xmlns="http://www.w3.org/2000/svg"
      >
        <text
          x="30"
          y="16"
          textAnchor="middle"
          fill="var(--amka-mark-color, #9fc0ff)"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="18"
          fontWeight="700"
          letterSpacing="-1.1"
        >
          amka
        </text>
      </svg>
    </span>
  );
}
