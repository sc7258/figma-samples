import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export default function Chip({ selected, className, ...props }: ChipProps) {
  return (
    <button
      className={cn(
        "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
        selected ? "bg-primary text-white" : "text-dark-gray hover:bg-light-gray",
        className
      )}
      {...props}
    />
  );
}

