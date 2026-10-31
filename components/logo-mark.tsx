/** The H monogram on an ink tile; same drawing as app/icon.svg. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="16" fill="var(--ink)" />
      <g fill="var(--canvas)">
        <rect x="21" y="29" width="22" height="6" />
        <rect x="16" y="16" width="7" height="32" />
        <rect x="41" y="16" width="7" height="32" />
      </g>
    </svg>
  );
}
