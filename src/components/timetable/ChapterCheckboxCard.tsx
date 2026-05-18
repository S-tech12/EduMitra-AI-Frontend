"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { clsx } from "clsx";

interface ChapterCheckboxCardProps {
  label: string;
  isSelected: boolean;
  onToggle: () => void;
}

export function ChapterCheckboxCard({ label, isSelected, onToggle }: ChapterCheckboxCardProps) {
  return (
    <div
      onClick={onToggle}
      className={clsx(
        "p-3 rounded-xl border cursor-pointer transition-all duration-300 flex items-center gap-3",
        isSelected
          ? "bg-indigo-600/20 border-indigo-500 shadow-lg shadow-indigo-500/10"
          : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/80"
      )}
    >
      <div className={clsx(
        "w-5 h-5 rounded-md flex items-center justify-center border transition-colors",
        isSelected ? "bg-indigo-600 border-indigo-500 text-white" : "border-zinc-700 text-transparent"
      )}>
        <Check size={12} />
      </div>
      <span className={clsx("text-xs font-medium transition-colors", isSelected ? "text-white" : "text-zinc-400")}>
        {label}
      </span>
    </div>
  );
}
