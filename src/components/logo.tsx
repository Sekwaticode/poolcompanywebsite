import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-10", className)} fill="currentColor" aria-hidden>
      <path d="M2 4h10l14 16-14 16H2l14-16z" />
      <path d="M18 12h8l8 8-8 8h-8l8-8z" opacity=".85" />
    </svg>
  );
}
