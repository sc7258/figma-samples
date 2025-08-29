import { HTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export default function Card({ children, className, ...props }: PropsWithChildren<CardProps>) {
  return (
    <div
      className={cn(
        "bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

