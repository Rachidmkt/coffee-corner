import type { ReactNode } from "react";

type OffsetFrameProps = {
  variant?: "outline" | "filled";
  className?: string;
  children: ReactNode;
};

export function OffsetFrame({
  variant = "outline",
  className = "",
  children,
}: OffsetFrameProps) {
  const filled = variant === "filled";

  return (
    <div className={`relative ${className}`}>
      <div
        className={
          filled ? "bg-surface-panel" : "border-2 border-content bg-surface"
        }
      >
        {children}
      </div>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -translate-x-frame border ${
          filled
            ? "translate-y-frame border-content"
            : "-translate-y-frame border-line-strong"
        }`}
      />
    </div>
  );
}
