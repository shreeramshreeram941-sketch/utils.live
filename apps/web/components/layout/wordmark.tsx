
export function Wordmark(): React.ReactElement {
  return (
    <span
      className="inline-flex items-center gap-2 text-[1.32rem] font-[800] tracking-[-0.055em] sm:text-[1.45rem]"
      dir="ltr"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="size-7 shrink-0 sm:size-8"
      >
        <rect width="36" height="36" rx="10" fill="#2563eb" />
        <path
          d="M9 12h18M18 12v13"
          fill="none"
          stroke="#fff"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="18" cy="26" r="2" fill="#fbbf24" />
      </svg>

      <span>
        Tool<span className="text-primary">Tara</span>
      </span>
    </span>
  );
}
