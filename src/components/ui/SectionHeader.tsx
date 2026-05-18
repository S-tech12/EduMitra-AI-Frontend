import * as React from "react";
import { clsx } from "clsx";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  className?: string;
}

export function SectionHeader({ 
  title, 
  subtitle, 
  badge, 
  className 
}: SectionHeaderProps) {
  return (
    <div className={clsx("space-y-1", className)}>
      {badge && (
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider w-fit block mb-1">
          {badge}
        </span>
      )}
      <h2 className="text-lg font-bold text-white tracking-tight">{title}</h2>
      {subtitle && <p className="text-xs text-zinc-500 font-medium leading-relaxed">{subtitle}</p>}
    </div>
  );
}
