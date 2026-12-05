import type { HTMLAttributes, ReactNode } from "react";
import { useReveal } from "../../hooks/useReveal";

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Reveal({ children, className = "", ...props }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`reveal ${className}`} {...props}>
      {children}
    </div>
  );
}
