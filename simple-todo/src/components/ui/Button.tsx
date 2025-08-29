import { cn } from "@/lib/cn";
import { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Variant = "contained" | "outlined" | "text";
type Color = "primary" | "default" | "danger";
type Size = "sm" | "md";

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  variant?: Variant;
  color?: Color;
  size?: Size;
}

export default function Button({
  children,
  className,
  variant = "contained",
  color = "primary",
  size = "md",
  disabled,
  ...props
}: PropsWithChildren<ButtonProps>) {
  const base = "inline-flex items-center justify-center rounded-xl font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-5 text-base",
  } as const;

  const colorSet = {
    primary: {
      contained:
        "bg-primary text-white hover:bg-primary-dark focus:ring-primary",
      outlined:
        "border border-primary text-primary hover:bg-primary/10 focus:ring-primary",
      text: "text-primary hover:bg-primary/10 focus:ring-primary",
    },
    default: {
      contained: "bg-dark-gray text-white hover:bg-black/80 focus:ring-gray-400",
      outlined:
        "border border-gray-300 text-dark-gray hover:bg-gray-100 focus:ring-gray-400",
      text: "text-dark-gray hover:bg-gray-100 focus:ring-gray-400",
    },
    danger: {
      contained: "bg-danger text-white hover:bg-red-700 focus:ring-red-500",
      outlined:
        "border border-danger text-danger hover:bg-red-50 focus:ring-red-500",
      text: "text-danger hover:bg-red-50 focus:ring-red-500",
    },
  } as const;

  const styles = cn(base, sizes[size], colorSet[color][variant], className);

  return (
    <button className={styles} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

