import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type AquaButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  size?: "md" | "sm";
  children: ReactNode;
};

export function AquaButton({ size = "md", className, children, ...props }: AquaButtonProps) {
  return (
    <a className={cn("aqua", size === "sm" && "aqua-sm", className)} {...props}>
      {children}
    </a>
  );
}
