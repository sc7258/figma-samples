import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {}

export default function SquareCheckbox({ className, ...props }: Props) {
  return (
    <label className="relative inline-flex items-center">
      <input
        type="checkbox"
        className={cn(
          "peer appearance-none w-[var(--checkbox-size)] h-[var(--checkbox-size)] border border-primary rounded-[2px] cursor-pointer",
          "focus:outline-none focus:ring-2 focus:ring-primary/40",
          "checked:bg-primary checked:border-primary",
          className
        )}
        {...props}
      />
      <svg
        className="pointer-events-none absolute left-[4px] top-[5px] w-[18px] h-[18px] opacity-0 peer-checked:opacity-100"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M5 12l4 4L19 6" stroke="#F7F7F7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  );
}
