import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-bg-card backdrop-blur-md rounded-2xl border border-border-default p-6 ${className}`}
    >
      {children}
    </div>
  );
}
