import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  /** Kept for API compatibility; sections no longer animate in. */
  delay?: number;
}

/**
 * Plain section wrapper. The design system allows one authored motion moment
 * (the home masthead rule), so content blocks render without entry fades.
 */
export default function AnimatedSection({ children, className = "" }: AnimatedSectionProps) {
  return <div className={className || undefined}>{children}</div>;
}
