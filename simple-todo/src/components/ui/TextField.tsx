import { cn } from "@/lib/cn";
import { InputHTMLAttributes, PropsWithChildren, ReactNode } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  startAdornment?: ReactNode;
}

export default function TextField({
  className,
  startAdornment,
  ...props
}: PropsWithChildren<TextFieldProps>) {
  return (
    <div className="relative">
      {startAdornment && (
        <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-current/70">
          {startAdornment}
        </div>
      )}
      <input
        className={cn(
          "w-full h-11 rounded-xl bg-white text-dark-gray placeholder-gray-400 outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-primary pl-10 pr-4",
          !startAdornment && "pl-4",
          className
        )}
        {...props}
      />
    </div>
  );
}

