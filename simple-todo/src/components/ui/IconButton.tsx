import { ButtonHTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

export default function IconButton({
  children,
  className,
  ...props
}: PropsWithChildren<IconButtonProps>) {
  return (
    <button
      className={cn(
        "p-1.5 rounded-md hover:bg-light-gray/80 transition text-icon-gray hover:text-dark-gray",
        "border-0 bg-transparent appearance-none shadow-none outline-none focus:outline-none focus:ring-0 focus-visible:outline-none",
        className
      )}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
