export function Logo({ className = "size-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="24" className="fill-emblem" />
      <path
        d="M20 20c-3-3 2-5 0-9m5 9c-3-3 2-5 0-9"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="stroke-highlight"
      />
      <path
        d="M14 23h18v2h2.5a3.5 3.5 0 0 1 0 7H31a7 7 0 0 1-5 2h-6a6 6 0 0 1-6-6zm18 4v3h2.5a1.5 1.5 0 0 0 0-3zM12 35.5h23c-1 1.7-3 2-5 2H17c-2 0-4-.3-5-2z"
        className="fill-content"
      />
    </svg>
  );
}
