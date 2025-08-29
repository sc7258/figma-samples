"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface DropdownProps<T extends string> {
  value: T;
  options: { label: string; value: T }[];
  onChange: (val: T) => void;
  className?: string;
}

export default function Dropdown<T extends string>({
  value,
  options,
  onChange,
  className,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const current = options.find((o) => o.value === value)?.label ?? "";

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        className="inline-flex items-center h-[var(--dropdown-height)] min-w-[var(--dropdown-minw)] bg-primary text-white rounded-[5px] uppercase text-[14px] font-medium leading-none px-3 pr-8 relative"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="truncate">{current}</span>
        {/* Chevron */}
        <svg
          className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rotate-180"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6 9l6 6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="absolute z-10 mt-2 w-auto min-w-full bg-white rounded-md shadow-lg border border-gray-200 py-1">
          {options.map((opt) => (
            <button
              key={opt.value}
              className={cn(
                "w-full text-left px-3 py-2 text-sm hover:bg-light-gray",
                opt.value === value && "text-primary font-semibold"
              )}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
