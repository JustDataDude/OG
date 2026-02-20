import { ReactNode } from "react";
import { classNames } from "@/lib/og92";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  /** Optional background variant */
  variant?: "default" | "parchment" | "gradient";
}

/**
 * Simple section wrapper with consistent padding and styling.
 */
const Section = ({
  id,
  className,
  children,
  variant = "default",
}: SectionProps) => {
  const bgClass = {
    default: "bg-cream",
    parchment: "bg-parchment",
    gradient: "bg-gradient-warm",
  }[variant];

  return (
    <section
      id={id}
      className={classNames("section-wrapper", bgClass, className)}
    >
      <div className="container-main">{children}</div>
    </section>
  );
};

export default Section;
