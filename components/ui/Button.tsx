import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  as?: "button" | "a";
  href?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  as: Tag = "button",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-medium transition-all duration-300 cursor-pointer select-none whitespace-nowrap";

  const variants = {
    primary:
      "bg-[var(--color-accent)] text-white hover:bg-[#2e2c7a] active:scale-[0.98]",
    ghost:
      "border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] bg-transparent",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm rounded-[var(--radius-md)] gap-2",
    md: "px-7 py-3.5 text-base rounded-[var(--radius-md)] gap-2",
    lg: "px-9 py-4 text-base rounded-[var(--radius-md)] gap-3",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (Tag === "a" && href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
