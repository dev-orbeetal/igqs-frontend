import type { ReactNode } from "react";

const EMPTY =
  "rounded-2xl border border-dashed border-igqs-gold/40 px-5 py-10 text-center text-igqs-muted";

export function EmptyState({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={className ? `${EMPTY} ${className}` : EMPTY}>{children}</p>;
}
