import * as React from "react";
import { motion } from "framer-motion";
import { clsx } from "clsx";

interface ProgressBarProps {
  value: number; // 0 to 100
  color?: string; // Tailwind bg color or gradient classes
  height?: string; // height utility, default "h-2"
  className?: string;
}

export function ProgressBar({ 
  value, 
  color = "from-indigo-500 to-purple-500", 
  height = "h-2", 
  className 
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={clsx("w-full bg-zinc-800/60 rounded-full overflow-hidden", height, className)}>
      <motion.div
        className={clsx("h-full rounded-full bg-gradient-to-r", color)}
        initial={{ width: 0 }}
        animate={{ width: `${clampedValue}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}
